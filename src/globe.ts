import * as THREE from 'three';
import { feature, mesh } from 'topojson-client';

export interface Pin {
  id: string;
  lon: number;
  lat: number;
}

const MAX_TILT = 70;
const MAX_ZOOM = 3.5;
const LABEL_ZOOM = 1.35;
const FOV = 30;
const RAD = Math.PI / 180;

/** Position on the unit sphere, matching the equirectangular texture on a three.js sphere. */
function toVector(lon: number, lat: number, radius = 1) {
  const la = lat * RAD;
  const lo = lon * RAD;
  return new THREE.Vector3(
    radius * Math.cos(la) * Math.cos(lo),
    radius * Math.sin(la),
    -radius * Math.cos(la) * Math.sin(lo),
  );
}

interface Label {
  name: string;
  v: THREE.Vector3;
  /** rough land area in square degrees, used to decide which names appear first */
  area: number;
  width?: number;
}

/** Name, anchor point and size for one country; the name sits on its largest landmass. */
function makeLabel(f: any): Label | null {
  const name: string | undefined = f.properties?.name;
  const geom = f.geometry;
  if (!name || !geom) return null;
  const polys: number[][][][] = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  let total = 0;
  let best: { area: number; lon: number; lat: number } | null = null;
  for (const poly of polys) {
    const ring = poly[0];
    let a = 0;
    let cx = 0;
    let cy = 0;
    for (let i = 0; i < ring.length - 1; i++) {
      const [x0, y0] = ring[i];
      const [x1, y1] = ring[i + 1];
      const k = x0 * y1 - x1 * y0;
      a += k;
      cx += (x0 + x1) * k;
      cy += (y0 + y1) * k;
    }
    if (!a) continue;
    const lon = cx / (3 * a);
    const lat = cy / (3 * a);
    const area = Math.abs(a / 2) * Math.cos(lat * RAD);
    total += area;
    if (!best || area > best.area) best = { area, lon, lat };
  }
  if (!best) return null;
  return { name, v: toVector(best.lon, best.lat), area: total };
}

function pinTexture(selected: boolean) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const dot = (r: number, fill: string) => {
    g.beginPath();
    g.arc(64, 64, r, 0, Math.PI * 2);
    g.fillStyle = fill;
    g.fill();
  };
  if (selected) {
    g.beginPath();
    g.arc(64, 64, 58, 0, Math.PI * 2);
    g.strokeStyle = '#ff8266';
    g.lineWidth = 6;
    g.stroke();
    dot(36, '#0f1738');
    dot(30, '#e0553a');
    dot(12, '#fff4dc');
  } else {
    dot(60, 'rgba(8, 12, 36, 0.9)');
    dot(46, '#f2b84b');
    dot(18, '#fff4dc');
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class Globe {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  private tilt = new THREE.Group();
  private spin = new THREE.Group();
  private pinGroup = new THREE.Group();
  private sprites = new Map<string, THREE.Sprite>();
  private pinMat: THREE.SpriteMaterial;
  private selMat: THREE.SpriteMaterial;

  /** Longitude and latitude at the centre of the view. */
  private centre: [number, number] = [45, 22];
  private w = 0;
  private h = 0;
  private rPx = 100;
  private sky = new THREE.Group();
  private starMat!: THREE.ShaderMaterial;
  private nebulaMat!: THREE.ShaderMaterial;
  private meteor!: THREE.Mesh;
  private meteorT = -1;
  private meteorNext = 4;
  private meteorFrom = new THREE.Vector3();
  private meteorDir = new THREE.Vector3();
  private time = 0;
  private labels: Label[] = [];
  private labelCanvas = document.createElement('canvas');
  private labelCtx = this.labelCanvas.getContext('2d')!;
  private labelsShown = false;
  private tmp = new THREE.Vector3();
  private baseDist = 4;
  private zoom = 1;
  private pointers = new Map<number, { x: number; y: number }>();
  private pinch: { dist: number; zoom: number } | null = null;
  private pins: Pin[] = [];
  private selected: string | null = null;

  private frame = 0;
  private last = 0;
  private spinning: boolean;
  private reduced: boolean;
  private vel: [number, number] = [0, 0];
  private fly: { from: [number, number]; to: [number, number]; t: number; dur: number } | null = null;
  private drag: { x: number; y: number; moved: number; t: number } | null = null;

  constructor(
    private canvas: HTMLCanvasElement,
    private onPick: (id: string) => void,
    private onTouch: () => void,
  ) {
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.spinning = !this.reduced;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0x000000, 0);

    this.pinMat = new THREE.SpriteMaterial({ map: pinTexture(false), transparent: true });
    this.selMat = new THREE.SpriteMaterial({ map: pinTexture(true), transparent: true });

    this.labelCanvas.className = 'globe-labels';
    this.labelCanvas.setAttribute('aria-hidden', 'true');
    canvas.after(this.labelCanvas);

    // a link can open the globe already zoomed in, e.g. ?zoom=2.5
    const startZoom = Number(new URLSearchParams(location.search).get('zoom'));
    if (startZoom > 1) {
      this.zoom = startZoom;
      this.spinning = false;
    }

    this.build();
    this.updateSky(0);

    new ResizeObserver(() => this.resize()).observe(canvas);
    this.resize();

    canvas.addEventListener('pointerdown', this.down);
    canvas.addEventListener('pointermove', this.move);
    canvas.addEventListener('pointerup', this.up);
    canvas.addEventListener('pointercancel', (e) => {
      this.pointers.delete(e.pointerId);
      this.pinch = null;
      this.drag = null;
    });
    canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        this.spinning = false;
        this.onTouch();
        this.zoom *= Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015));
        this.applyZoom();
      },
      { passive: false },
    );
  }

  private pinchDist() {
    const [a, b] = [...this.pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  private build() {
    const { scene } = this;
    scene.add(this.tilt);
    this.tilt.add(this.spin);

    // Earth
    const loader = new THREE.TextureLoader();
    const load = (file: string, color: boolean) => {
      const t = loader.load(`${import.meta.env.BASE_URL}textures/${file}`, () => this.invalidate());
      if (color) t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
      return t;
    };
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1, 96, 64),
      new THREE.MeshPhongMaterial({
        map: load('earth-blue-marble.jpg', true),
        bumpMap: load('earth-topology.png', false),
        bumpScale: 2.5,
        specularMap: load('earth-water.png', false),
        specular: new THREE.Color(0x3a4a5c),
        shininess: 22,
      }),
    );
    this.spin.add(earth);
    this.spin.add(this.pinGroup);

    // Sunlight from the upper left, with enough fill that no region is lost in shadow
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const sun = new THREE.DirectionalLight(0xfff2dd, 2.4);
    sun.position.set(-2, 1.6, 2.6);
    scene.add(sun);

    // Atmosphere: a soft blue halo past the limb, and a thin haze over the edge of the disc
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(1, 64, 48),
      new THREE.ShaderMaterial({
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: `
          varying vec3 vNormal;
          void main() {
            float i = pow(max(0.0, 0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0))), 4.5);
            gl_FragColor = vec4(0.36, 0.62, 1.0, 1.0) * i * 1.6;
          }`,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    );
    halo.scale.setScalar(1.12);
    scene.add(halo);

    const haze = new THREE.Mesh(
      new THREE.SphereGeometry(1.004, 64, 48),
      new THREE.ShaderMaterial({
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            float rim = pow(1.0 - max(0.0, dot(vNormal, vView)), 3.0);
            gl_FragColor = vec4(0.45, 0.7, 1.0, 1.0) * rim * 0.75;
          }`,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    );
    scene.add(haze);

    this.buildSky();

    // Country borders arrive after first paint
    import('world-atlas/countries-50m.json').then((mod) => {
      const topo = (mod.default ?? mod) as any;
      this.labels = ((feature(topo, topo.objects.countries) as any).features as any[])
        .map(makeLabel)
        .filter((l): l is Label => l !== null)
        .sort((a, b) => b.area - a.area);
      const lines = mesh(topo, topo.objects.countries, (a: unknown, b: unknown) => a !== b);
      const pts: number[] = [];
      for (const line of lines.coordinates) {
        for (let i = 0; i < line.length - 1; i++) {
          const a = toVector(line[i][0], line[i][1], 1.0015);
          const b = toVector(line[i + 1][0], line[i + 1][1], 1.0015);
          pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      this.spin.add(
        new THREE.LineSegments(
          geo,
          new THREE.LineBasicMaterial({ color: 0xfff1d0, transparent: true, opacity: 0.5 }),
        ),
      );
      this.invalidate();
    });
  }

  /** Deep-space backdrop: drifting nebula, twinkling stars with a Milky Way band, shooting stars. */
  private buildSky() {
    // Nebula: a full-screen layer of slowly churning cloud, drawn behind everything
    this.nebulaMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uShift: { value: new THREE.Vector2() }, uAspect: { value: 1 } },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 1.0, 1.0);
        }`,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uShift;
        uniform float uAspect;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                     mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0, a = 0.5;
          for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
          return v;
        }
        void main() {
          vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0) * 2.2 + uShift;
          float t = uTime * 0.02;
          vec2 q = vec2(fbm(p + vec2(t, -t * 0.6)), fbm(p + vec2(5.2, 1.3) - vec2(t * 0.7, t)));
          float n = fbm(p + 1.8 * q);
          float cloud = smoothstep(0.42, 0.85, n);
          vec3 col = mix(vec3(0.16, 0.22, 0.62), vec3(0.50, 0.24, 0.62), smoothstep(0.3, 0.8, q.x));
          col = mix(col, vec3(0.12, 0.50, 0.60), smoothstep(0.5, 0.9, q.y) * 0.6);
          gl_FragColor = vec4(col, cloud * 0.45);
        }`,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const nebula = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.nebulaMat);
    nebula.frustumCulled = false;
    nebula.renderOrder = -2;
    this.scene.add(nebula);

    // Stars: scattered over the whole sky, with extra density along one band
    const COUNT = 9000;
    const pos = new Float32Array(COUNT * 3);
    const size = new Float32Array(COUNT);
    const phase = new Float32Array(COUNT);
    const tint = new Float32Array(COUNT * 3);
    const v = new THREE.Vector3();
    const band = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.9, 0.3, 0.5));
    const warm = new THREE.Color(0xffe2b8);
    const cool = new THREE.Color(0xbcd0ff);
    const c = new THREE.Color();
    for (let i = 0; i < COUNT; i++) {
      if (i < COUNT * 0.45) {
        const a = Math.random() * Math.PI * 2;
        const spread = (Math.random() + Math.random() + Math.random() - 1.5) * 0.28;
        v.set(Math.cos(a) * Math.cos(spread), Math.sin(spread), Math.sin(a) * Math.cos(spread)).applyQuaternion(band);
      } else {
        v.randomDirection();
      }
      v.multiplyScalar(40);
      pos.set([v.x, v.y, v.z], i * 3);
      const r = Math.random();
      size[i] = r > 0.985 ? 4.2 : r > 0.9 ? 2.8 : 1.2 + Math.random() * 1.1;
      phase[i] = Math.random() * 10;
      c.copy(cool).lerp(warm, Math.random() ** 2);
      tint.set([c.r, c.g, c.b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
    geo.setAttribute('aTint', new THREE.BufferAttribute(tint, 3));
    this.starMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPx: { value: this.renderer.getPixelRatio() } },
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        attribute vec3 aTint;
        uniform float uTime;
        uniform float uPx;
        varying float vAlpha;
        varying vec3 vTint;
        void main() {
          float tw = 0.7 + 0.3 * sin(uTime * (0.5 + fract(aPhase) * 2.2) + aPhase * 6.2832);
          vAlpha = tw;
          vTint = aTint;
          gl_PointSize = aSize * uPx * (0.85 + 0.15 * tw);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying float vAlpha;
        varying vec3 vTint;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.05, d) * vAlpha;
          gl_FragColor = vec4(vTint, a * 0.9);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(geo, this.starMat);
    stars.frustumCulled = false;
    stars.renderOrder = -1;
    this.sky.add(stars);
    this.scene.add(this.sky);

    // Shooting star: a short bright streak that crosses behind the globe now and then
    const sc = document.createElement('canvas');
    sc.width = 128;
    sc.height = 8;
    const sg = sc.getContext('2d')!;
    const grad = sg.createLinearGradient(0, 0, 128, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.85, 'rgba(210,225,255,0.7)');
    grad.addColorStop(1, 'rgba(255,255,255,1)');
    sg.fillStyle = grad;
    sg.fillRect(0, 2, 128, 4);
    this.meteor = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 0.03),
      new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(sc),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    this.meteor.visible = false;
    this.scene.add(this.meteor);
  }

  private updateSky(dt: number) {
    this.time += dt / 1000;
    const t = this.time;
    this.starMat.uniforms.uTime.value = t;
    this.nebulaMat.uniforms.uTime.value = t;
    this.nebulaMat.uniforms.uAspect.value = this.w / Math.max(1, this.h);
    // the sky turns very slowly on its own, and shifts a little as the globe is turned
    const lon = this.centre[0] * RAD;
    const lat = this.centre[1] * RAD;
    this.sky.rotation.set(0.3 + lat * 0.15, t * 0.006 - lon * 0.15, 0);
    (this.nebulaMat.uniforms.uShift.value as THREE.Vector2).set(lon * 0.2, -lat * 0.2);

    // shooting stars
    const m = this.meteor;
    const mat = m.material as THREE.MeshBasicMaterial;
    if (this.meteorT >= 0) {
      this.meteorT += dt / 900;
      if (this.meteorT >= 1) {
        this.meteorT = -1;
        m.visible = false;
        this.meteorNext = t + 5 + Math.random() * 9;
      } else {
        m.position.copy(this.meteorFrom).addScaledVector(this.meteorDir, this.meteorT * 4.5);
        mat.opacity = Math.sin(Math.PI * this.meteorT) * 0.9;
      }
    } else if (t > this.meteorNext) {
      const depth = -8;
      const halfH = Math.tan((FOV / 2) * RAD) * (this.camera.position.z - depth);
      const halfW = halfH * (this.w / Math.max(1, this.h));
      const angle = -(0.25 + Math.random() * 0.6) * (Math.random() < 0.5 ? 1 : -1) + (Math.random() < 0.5 ? 0 : Math.PI);
      this.meteorDir.set(Math.cos(angle), -Math.abs(Math.sin(angle)), 0).normalize();
      this.meteorFrom.set((Math.random() * 2 - 1) * halfW, (0.2 + Math.random() * 0.8) * halfH, depth);
      m.rotation.z = Math.atan2(this.meteorDir.y, this.meteorDir.x);
      m.position.copy(this.meteorFrom);
      m.visible = true;
      this.meteorT = 0;
    }
  }

  setPins(pins: Pin[]) {
    this.pins = pins;
    this.pinGroup.clear();
    this.sprites.clear();
    for (const pin of pins) {
      const s = new THREE.Sprite(this.pinMat);
      s.position.copy(toVector(pin.lon, pin.lat, 1.02));
      this.pinGroup.add(s);
      this.sprites.set(pin.id, s);
    }
    this.stylePins();
    this.invalidate();
  }

  setSelected(id: string | null) {
    this.selected = id;
    this.stylePins();
    this.invalidate();
  }

  private stylePins() {
    for (const [id, s] of this.sprites) {
      const on = id === this.selected;
      s.material = on ? this.selMat : this.pinMat;
      s.scale.setScalar((on ? 34 : 15) / this.rPx);
      s.renderOrder = on ? 2 : 1;
    }
  }

  flyTo(lon: number, lat: number) {
    this.spinning = false;
    this.vel = [0, 0];
    const to: [number, number] = [lon, this.clampTilt(lat)];
    if (this.reduced) {
      this.centre = to;
      this.fly = null;
    } else {
      // take the short way round
      const from: [number, number] = [this.centre[0], this.centre[1]];
      let d = (to[0] - from[0]) % 360;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      to[0] = from[0] + d;
      this.fly = { from, to, t: 0, dur: 500 + Math.min(700, Math.abs(d) * 5) };
    }
    this.invalidate();
  }

  private resize() {
    this.w = this.canvas.clientWidth;
    this.h = this.canvas.clientHeight;
    if (!this.w || !this.h) return;
    this.renderer.setSize(this.w, this.h, false);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.labelCanvas.width = Math.round(this.w * dpr);
    this.labelCanvas.height = Math.round(this.h * dpr);
    this.labelCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const aspect = this.w / this.h;
    const half = (FOV / 2) * RAD;
    const halfMin = Math.atan(Math.tan(half) * Math.min(1, aspect));
    this.baseDist = 1.12 / Math.sin(halfMin);
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.applyZoom();
  }

  /** Move the camera toward the surface; zoom 1 shows the whole globe. */
  private applyZoom() {
    this.zoom = Math.max(1, Math.min(MAX_ZOOM, this.zoom));
    const dist = 1 + (this.baseDist - 1) / this.zoom;
    this.camera.position.set(0, 0, dist);
    this.rPx = this.h / 2 / Math.tan((FOV / 2) * RAD) / Math.sqrt(dist * dist - 1);
    this.stylePins();
    this.invalidate();
  }

  private invalidate() {
    if (!this.frame) this.frame = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    this.frame = 0;
    const dt = this.last ? Math.min(50, now - this.last) : 16;
    this.last = now;
    let active = false;

    if (this.fly) {
      const f = this.fly;
      f.t = Math.min(1, f.t + dt / f.dur);
      const e = f.t < 0.5 ? 4 * f.t ** 3 : 1 - (-2 * f.t + 2) ** 3 / 2;
      this.centre = [f.from[0] + (f.to[0] - f.from[0]) * e, f.from[1] + (f.to[1] - f.from[1]) * e];
      if (f.t >= 1) this.fly = null;
      else active = true;
    } else if (this.spinning && !this.drag) {
      this.centre[0] -= dt * 0.004;
      active = true;
    } else if (!this.drag && (Math.abs(this.vel[0]) > 0.002 || Math.abs(this.vel[1]) > 0.002)) {
      this.centre[0] += this.vel[0] * dt;
      this.centre[1] = this.clampTilt(this.centre[1] + this.vel[1] * dt);
      const decay = Math.pow(0.94, dt / 16);
      this.vel = [this.vel[0] * decay, this.vel[1] * decay];
      active = true;
    }

    // the sky keeps moving, so keep drawing unless the visitor asked for reduced motion
    if (!this.reduced) this.updateSky(dt);
    this.draw();
    if (active || !this.reduced) this.invalidate();
    else this.last = 0;
  };

  private clampTilt(v: number) {
    return Math.max(-MAX_TILT, Math.min(MAX_TILT, v));
  }

  private pose() {
    this.spin.rotation.y = -(this.centre[0] + 90) * RAD;
    this.tilt.rotation.x = this.centre[1] * RAD;
    this.scene.updateMatrixWorld();
  }

  private draw() {
    this.pose();
    this.renderer.render(this.scene, this.camera);
    this.drawLabels();
  }

  /** Country names, shown once zoomed in; bigger countries first, never overlapping. */
  private drawLabels() {
    const g = this.labelCtx;
    const fade = Math.min(1, (this.zoom - LABEL_ZOOM) / 0.3);
    if (fade <= 0 || !this.labels.length) {
      if (this.labelsShown) g.clearRect(0, 0, this.w, this.h);
      this.labelsShown = false;
      return;
    }
    g.clearRect(0, 0, this.w, this.h);
    this.labelsShown = true;

    const horizon = 1 / this.camera.position.z + 0.14;
    const z2 = this.zoom * this.zoom;
    // keep names off the pins
    const taken: number[][] = [];
    for (const pin of this.pins) {
      const p = this.project(pin);
      if (p) taken.push([p[0] - 11, p[1] - 11, p[0] + 11, p[1] + 11]);
    }

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    g.lineWidth = 3.5;
    g.strokeStyle = 'rgba(8, 12, 36, 0.85)';
    g.fillStyle = '#fff4dc';
    for (const label of this.labels) {
      if (label.area * z2 < 28) break; // the rest are smaller still
      const v = this.tmp.copy(label.v).applyMatrix4(this.spin.matrixWorld);
      const facing = v.z - horizon;
      if (facing <= 0) continue;
      v.project(this.camera);
      const x = ((v.x + 1) / 2) * this.w;
      const y = ((1 - v.y) / 2) * this.h;
      if (x < 0 || x > this.w || y < 0 || y > this.h) continue;
      const size = label.area > 300 ? 15 : label.area > 60 ? 13 : 12;
      g.font = `500 ${size}px "Alegreya Sans", system-ui, sans-serif`;
      label.width ??= g.measureText(label.name).width;
      const hw = label.width / 2 + 5;
      const hh = size / 2 + 3;
      const box = [x - hw, y - hh, x + hw, y + hh];
      if (taken.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) continue;
      taken.push(box);
      g.globalAlpha = fade * Math.min(1, facing / 0.15);
      g.strokeText(label.name, x, y);
      g.fillText(label.name, x, y);
    }
    g.globalAlpha = 1;
  }

  /** Screen position of a pin, or null when it is on the far side. */
  private project(pin: Pin): [number, number] | null {
    const v = toVector(pin.lon, pin.lat).applyMatrix4(this.spin.matrixWorld);
    if (v.z < 1 / this.camera.position.z + 0.03) return null;
    v.project(this.camera);
    return [((v.x + 1) / 2) * this.w, ((1 - v.y) / 2) * this.h];
  }

  private down = (e: PointerEvent) => {
    this.canvas.setPointerCapture(e.pointerId);
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.vel = [0, 0];
    this.fly = null;
    this.spinning = false;
    this.onTouch();
    if (this.pointers.size === 2) {
      // second finger: stop turning, start pinching
      this.drag = null;
      this.pinch = { dist: Math.max(1, this.pinchDist()), zoom: this.zoom };
    } else if (this.pointers.size === 1) {
      this.drag = { x: e.clientX, y: e.clientY, moved: 0, t: performance.now() };
    }
  };

  private move = (e: PointerEvent) => {
    const p = this.pointers.get(e.pointerId);
    if (!p) return;
    p.x = e.clientX;
    p.y = e.clientY;
    if (this.pinch && this.pointers.size === 2) {
      this.zoom = (this.pinch.zoom * this.pinchDist()) / this.pinch.dist;
      this.applyZoom();
      return;
    }
    const d = this.drag;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    const now = performance.now();
    const dt = Math.max(1, now - d.t);
    const k = 180 / (Math.PI * this.rPx);
    this.centre[0] -= dx * k;
    this.centre[1] = this.clampTilt(this.centre[1] + dy * k);
    this.vel = [(-dx * k) / dt, (dy * k) / dt];
    d.moved += Math.abs(dx) + Math.abs(dy);
    d.x = e.clientX;
    d.y = e.clientY;
    d.t = now;
    this.invalidate();
  };

  private up = (e: PointerEvent) => {
    this.pointers.delete(e.pointerId);
    if (this.pinch) {
      this.pinch = null;
      // carry on turning with the finger that is still down, without counting it as a tap
      const rest = [...this.pointers.values()][0];
      this.drag = rest ? { x: rest.x, y: rest.y, moved: 99, t: performance.now() } : null;
      return;
    }
    const d = this.drag;
    if (!d) return;
    this.drag = null;
    if (d.moved < 8) {
      this.vel = [0, 0];
      const b = this.canvas.getBoundingClientRect();
      const x = e.clientX - b.left;
      const y = e.clientY - b.top;
      let best: Pin | null = null;
      let bestDist = 26;
      this.pose();
      for (const pin of this.pins) {
        const p = this.project(pin);
        if (!p) continue;
        const dist = Math.hypot(p[0] - x, p[1] - y);
        if (dist < bestDist) {
          bestDist = dist;
          best = pin;
        }
      }
      if (best) this.onPick(best.id);
    } else {
      if (performance.now() - d.t > 80 || this.reduced) this.vel = [0, 0];
      this.invalidate();
    }
  };
}
