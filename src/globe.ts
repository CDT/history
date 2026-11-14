import * as THREE from 'three';
import { feature, mesh } from 'topojson-client';

export interface City {
  name: string;
  lon: number;
  lat: number;
  capital: boolean;
}

interface Cluster {
  x: number;
  y: number;
  /** events at this spot, in the order they were given */
  ids: string[];
  selected: boolean;
}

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
  lon: number;
  lat: number;
  /** width or height of the largest landmass in degrees, whichever is greater */
  span: number;
  width?: number;
}

interface Ring {
  /** unit-sphere positions, x y z per vertex */
  v: Float32Array;
  ll: number[][];
  poly: number;
  hole: boolean;
}

interface Country {
  name: string;
  rings: Ring[];
  bbox: [number, number, number, number];
  label: Label;
}

function makeCountry(f: any): Country | null {
  const label = makeLabel(f);
  if (!label) return null;
  const geom = f.geometry;
  const polys: number[][][][] = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  const rings: Ring[] = [];
  const bbox: [number, number, number, number] = [180, 90, -180, -90];
  polys.forEach((poly, pi) =>
    poly.forEach((ll, ri) => {
      const v = new Float32Array(ll.length * 3);
      ll.forEach(([lon, lat], i) => {
        const p = toVector(lon, lat);
        v.set([p.x, p.y, p.z], i * 3);
        if (ri === 0) {
          bbox[0] = Math.min(bbox[0], lon);
          bbox[1] = Math.min(bbox[1], lat);
          bbox[2] = Math.max(bbox[2], lon);
          bbox[3] = Math.max(bbox[3], lat);
        }
      });
      rings.push({ v, ll, poly: pi, hole: ri > 0 });
    }),
  );
  return { name: label.name, rings, bbox, label };
}

function inRing(ring: number[][], lon: number, lat: number) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Name, anchor point and size for one country; the name sits on its largest landmass. */
function makeLabel(f: any): Label | null {
  const name: string | undefined = f.properties?.name;
  const geom = f.geometry;
  if (!name || !geom) return null;
  const polys: number[][][][] = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  let total = 0;
  let best: { area: number; lon: number; lat: number; span: number } | null = null;
  for (const poly of polys) {
    const ring = poly[0];
    let a = 0;
    let cx = 0;
    let cy = 0;
    let minX = 180;
    let maxX = -180;
    let minY = 90;
    let maxY = -90;
    for (let i = 0; i < ring.length - 1; i++) {
      const [x0, y0] = ring[i];
      minX = Math.min(minX, x0);
      maxX = Math.max(maxX, x0);
      minY = Math.min(minY, y0);
      maxY = Math.max(maxY, y0);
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
    const span = Math.max((maxX - minX) * Math.cos(lat * RAD), maxY - minY);
    if (!best || area > best.area) best = { area, lon, lat, span };
  }
  if (!best) return null;
  return { name, v: toVector(best.lon, best.lat), area: total, lon: best.lon, lat: best.lat, span: best.span };
}

export class Globe {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  private tilt = new THREE.Group();
  private spin = new THREE.Group();
  /** pins as last drawn, close ones merged; used for hit-testing taps */
  private clusters: Cluster[] = [];

  /** Longitude and latitude at the centre of the view. */
  private centre: [number, number] = [45, 22];
  private w = 0;
  private h = 0;
  private rPx = 100;
  private sky = new THREE.Group();
  private starMat!: THREE.ShaderMaterial;
  private nebulaMat!: THREE.ShaderMaterial;
  /** The nebula is soft cloud, so it is drawn small into this target and stretched over the view. */
  private nebulaScene = new THREE.Scene();
  private nebulaTarget = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });
  /** Drawing-buffer pixels per CSS pixel; lowered when the device cannot keep up. */
  private ratio = Math.min(window.devicePixelRatio || 1, 2);
  private frameMs = 16;
  private frameCount = 0;
  /** The overlay is only redrawn when the view or what it shows has changed. */
  private overlayKey = '';
  private overlayStale = true;
  private meteor!: THREE.Mesh;
  private meteorT = -1;
  private meteorNext = 4;
  private meteorFrom = new THREE.Vector3();
  private meteorDir = new THREE.Vector3();
  private time = 0;
  private labels: Label[] = [];
  private labelCanvas = document.createElement('canvas');
  private labelCtx = this.labelCanvas.getContext('2d')!;
  private tmp = new THREE.Vector3();
  private mat = new THREE.Matrix4();
  private countries: Country[] = [];
  private country: Country | null = null;
  private cities: { name: string; v: THREE.Vector3; capital: boolean }[] = [];
  private storyLines: THREE.LineSegments | null = null;
  private resolveReady!: () => void;
  /** Resolves once country shapes have loaded and countries can be looked up. */
  readonly ready = new Promise<void>((r) => (this.resolveReady = r));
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
  private fly: { from: [number, number]; to: [number, number]; t: number; dur: number; z0: number; z1: number } | null = null;
  private drag: { x: number; y: number; moved: number; t: number } | null = null;

  constructor(
    private canvas: HTMLCanvasElement,
    private onPick: (ids: string[]) => void,
    private onTouch: () => void,
    private onCountry: (name: string) => void,
  ) {
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.spinning = !this.reduced;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setClearColor(0x000000, 0);
    // names drawn before the web font arrived are redrawn once it has
    void document.fonts?.ready.then(() => {
      for (const l of this.labels) l.width = undefined;
      this.overlayStale = true;
      this.invalidate();
    });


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
        this.fly = null;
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
      if (color) {
        t.colorSpace = THREE.SRGBColorSpace;
        // only the picture needs sharpening toward the limb, and 4 taps is plenty for it
        t.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
      }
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
      this.countries = ((feature(topo, topo.objects.countries) as any).features as any[])
        .map(makeCountry)
        .filter((c): c is Country => c !== null);
      this.labels = this.countries.map((c) => c.label).sort((a, b) => b.area - a.area);
      this.overlayStale = true;
      this.resolveReady();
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
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false,
    });
    const nebula = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.nebulaMat);
    nebula.frustumCulled = false;
    this.nebulaScene.add(nebula);

    // the small nebula picture, stretched over the whole view behind everything else
    const backdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: { uMap: { value: this.nebulaTarget.texture } },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 1.0, 1.0);
          }`,
        fragmentShader: `
          varying vec2 vUv;
          uniform sampler2D uMap;
          void main() {
            gl_FragColor = texture2D(uMap, vUv);
          }`,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      }),
    );
    backdrop.frustumCulled = false;
    backdrop.renderOrder = -2;
    this.scene.add(backdrop);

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

  hasCountry(name: string) {
    return this.countries.some((c) => c.name === name);
  }

  /** The country containing a point, or the nearest one when the point is just offshore. */
  countryAt(lon: number, lat: number): string | null {
    for (const c of this.countries) {
      const b = c.bbox;
      if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) continue;
      const hit = c.rings.some(
        (r) =>
          !r.hole &&
          inRing(r.ll, lon, lat) &&
          !c.rings.some((h) => h.hole && h.poly === r.poly && inRing(h.ll, lon, lat)),
      );
      if (hit) return c.name;
    }
    const reach = 1.2;
    const k = Math.cos(lat * RAD);
    let best: string | null = null;
    let bestD = reach * reach;
    for (const c of this.countries) {
      const b = c.bbox;
      if (lon < b[0] - reach || lon > b[2] + reach || lat < b[1] - reach || lat > b[3] + reach) continue;
      for (const r of c.rings) {
        if (r.hole) continue;
        for (const [x, y] of r.ll) {
          const d = ((x - lon) * k) ** 2 + (y - lat) ** 2;
          if (d < bestD) {
            bestD = d;
            best = c.name;
          }
        }
      }
    }
    return best;
  }

  /** Outline in gold the countries that have something to read. */
  setStoryCountries(names: string[]) {
    if (this.storyLines) this.spin.remove(this.storyLines);
    const wanted = new Set(names);
    const pts: number[] = [];
    for (const c of this.countries) {
      if (!wanted.has(c.name)) continue;
      for (const { v } of c.rings) {
        for (let i = 0; i + 5 < v.length; i += 3) pts.push(v[i], v[i + 1], v[i + 2], v[i + 3], v[i + 4], v[i + 5]);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.storyLines = new THREE.LineSegments(
      geo,
      new THREE.LineBasicMaterial({ color: 0xf2b84b, transparent: true, opacity: 0.85 }),
    );
    this.storyLines.scale.setScalar(1.0025);
    this.spin.add(this.storyLines);
    this.invalidate();
  }

  /** Highlight one country, or none, and mark its capital and main cities. */
  setCountry(name: string | null, cities: City[] = []) {
    this.country = name ? (this.countries.find((c) => c.name === name) ?? null) : null;
    this.cities = this.country
      ? cities.map((c) => ({ name: c.name, v: toVector(c.lon, c.lat), capital: c.capital }))
      : [];
    this.overlayStale = true;
    this.invalidate();
  }

  /** Turn to a country and zoom so that it fills a good part of the view. */
  flyToCountry(name: string) {
    const c = this.countries.find((x) => x.name === name);
    if (!c) return;
    // only choose a zoom from the full-globe view; once the visitor has zoomed, their level stays
    const fit = Math.max(1, Math.min(3, 0.42 / Math.sin(Math.min(90, c.label.span / 2) * RAD)));
    this.flyTo(c.label.lon, c.label.lat, this.zoom > 1.05 ? this.zoom : fit);
  }

  setPins(pins: Pin[]) {
    this.pins = pins;
    this.overlayStale = true;
    this.invalidate();
  }

  setSelected(id: string | null) {
    this.selected = id;
    this.overlayStale = true;
    this.invalidate();
  }

  flyTo(lon: number, lat: number, zoom?: number) {
    this.spinning = false;
    this.vel = [0, 0];
    const to: [number, number] = [lon, this.clampTilt(lat)];
    if (this.reduced) {
      this.centre = to;
      this.fly = null;
      if (zoom) {
        this.zoom = zoom;
        this.applyZoom();
      }
    } else {
      // take the short way round
      const from: [number, number] = [this.centre[0], this.centre[1]];
      let d = (to[0] - from[0]) % 360;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      to[0] = from[0] + d;
      this.fly = { from, to, t: 0, dur: 500 + Math.min(700, Math.abs(d) * 5), z0: this.zoom, z1: zoom ?? this.zoom };
    }
    this.invalidate();
  }

  private resize() {
    this.w = this.canvas.clientWidth;
    this.h = this.canvas.clientHeight;
    if (!this.w || !this.h) return;
    this.renderer.setSize(this.w, this.h, false);
    this.nebulaTarget.setSize(Math.ceil(this.w / 3), Math.ceil(this.h / 3));
    this.overlayStale = true;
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

    // if frames keep arriving late, draw the globe at a lower resolution; it never goes back up
    this.frameMs += (dt - this.frameMs) * 0.05;
    if (++this.frameCount > 60 && this.frameMs > 19.5 && this.ratio > 1) {
      this.ratio = Math.max(1, this.ratio - 0.25);
      this.renderer.setPixelRatio(this.ratio);
      this.starMat.uniforms.uPx.value = this.ratio;
      this.frameCount = 0;
      this.frameMs = 16;
    }

    if (this.fly) {
      const f = this.fly;
      f.t = Math.min(1, f.t + dt / f.dur);
      const e = f.t < 0.5 ? 4 * f.t ** 3 : 1 - (-2 * f.t + 2) ** 3 / 2;
      this.centre = [f.from[0] + (f.to[0] - f.from[0]) * e, f.from[1] + (f.to[1] - f.from[1]) * e];
      if (f.z1 !== f.z0) {
        this.zoom = f.z0 + (f.z1 - f.z0) * e;
        this.applyZoom();
      }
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
    this.renderer.setRenderTarget(this.nebulaTarget);
    this.renderer.render(this.nebulaScene, this.camera);
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.scene, this.camera);
    const key = `${this.centre[0]},${this.centre[1]},${this.camera.position.z}`;
    if (this.overlayStale || key !== this.overlayKey) {
      this.overlayKey = key;
      this.overlayStale = false;
      this.drawLabels();
    }
  }

  /** Everything drawn over the globe: the chosen country, cities, event pins, country names. */
  private drawLabels() {
    const g = this.labelCtx;
    g.clearRect(0, 0, this.w, this.h);
    if (this.country) this.drawCountry(g, this.country);
    const clusters = (this.clusters = this.clusterPins());
    const taken = this.drawCities(g, clusters);
    this.drawPins(g, clusters);

    // country names appear once zoomed in; bigger countries first, never overlapping
    const fade = Math.min(1, (this.zoom - LABEL_ZOOM) / 0.3);
    if (fade <= 0 || !this.labels.length) return;
    const horizon = 1 / this.camera.position.z + 0.14;
    const z2 = this.zoom * this.zoom;
    for (const c of clusters) taken.push([c.x - 13, c.y - 13, c.x + 13, c.y + 13]);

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

  /** Merge event pins that would sit within a fingertip of each other on screen. */
  private clusterPins(): Cluster[] {
    const out: Cluster[] = [];
    const order = new Map(this.pins.map((p, i) => [p.id, i]));
    // the selected pin goes first so that it anchors its own cluster
    const pins = [...this.pins].sort((a, b) => Number(b.id === this.selected) - Number(a.id === this.selected));
    for (const pin of pins) {
      const p = this.project(pin);
      if (!p) continue;
      const near = out.find((c) => Math.hypot(c.x - p[0], c.y - p[1]) < 24);
      if (near) near.ids.push(pin.id);
      else out.push({ x: p[0], y: p[1], ids: [pin.id], selected: pin.id === this.selected });
    }
    for (const c of out) c.ids.sort((a, b) => order.get(a)! - order.get(b)!);
    return out;
  }

  private drawPins(g: CanvasRenderingContext2D, clusters: Cluster[]) {
    const dot = (x: number, y: number, r: number, fill: string) => {
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fillStyle = fill;
      g.fill();
    };
    g.globalAlpha = 1;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    // the selected one last, so it is never covered
    for (const c of [...clusters].sort((a, b) => Number(a.selected) - Number(b.selected))) {
      const many = c.ids.length > 1;
      const r = many ? 10 : 6.5;
      if (c.selected) {
        g.beginPath();
        g.arc(c.x, c.y, r + 7, 0, Math.PI * 2);
        g.strokeStyle = '#ff8266';
        g.lineWidth = 1.6;
        g.stroke();
      }
      dot(c.x, c.y, r + 2, 'rgba(8, 12, 36, 0.92)');
      dot(c.x, c.y, r, c.selected ? '#e0553a' : '#f2b84b');
      if (many) {
        g.font = '700 12px "Alegreya Sans", system-ui, sans-serif';
        g.fillStyle = c.selected ? '#fff4dc' : '#0f1738';
        g.fillText(String(c.ids.length), c.x, c.y + 0.5);
      } else {
        dot(c.x, c.y, 2.4, '#fff4dc');
      }
    }
  }

  /**
   * Capital (a star) and main cities (dots) of the chosen country, each with its name.
   * A city that would sit on an event pin gives up its marker and keeps only its name;
   * one that would sit on another city waits until the view is zoomed in.
   * Returns the screen boxes used, so that country names can keep clear.
   */
  private drawCities(g: CanvasRenderingContext2D, clusters: Cluster[]): number[][] {
    const boxes: number[][] = [];
    const placed: number[][] = [];
    const horizon = 1 / this.camera.position.z + 0.05;
    const hits = (b: number[]) => boxes.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
    g.globalAlpha = 1;
    g.lineJoin = 'round';
    g.textBaseline = 'middle';
    for (const city of this.cities) {
      const v = this.tmp.copy(city.v).applyMatrix4(this.spin.matrixWorld);
      if (v.z < horizon) continue;
      v.project(this.camera);
      const x = ((v.x + 1) / 2) * this.w;
      const y = ((1 - v.y) / 2) * this.h;
      if (x < 0 || x > this.w || y < 0 || y > this.h) continue;
      if (placed.some((q) => Math.hypot(q[0] - x, q[1] - y) < 18)) continue;
      placed.push([x, y]);

      const pin = clusters.find((c) => Math.hypot(c.x - x, c.y - y) < (c.ids.length > 1 ? 22 : 18));
      g.strokeStyle = 'rgba(8, 12, 36, 0.9)';
      if (!pin) {
        g.beginPath();
        if (city.capital) {
          for (let i = 0; i < 10; i++) {
            const r = i % 2 ? 3 : 7;
            const a = -Math.PI / 2 + (i * Math.PI) / 5;
            g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
          }
          g.closePath();
          g.fillStyle = '#ffd27a';
        } else {
          g.arc(x, y, 3.2, 0, Math.PI * 2);
          g.fillStyle = '#fff4dc';
        }
        g.lineWidth = 2.5;
        g.stroke();
        g.fill();
        boxes.push([x - 9, y - 9, x + 9, y + 9]);
      }

      // the name goes beside the marker, or beside the pin that replaced it
      const text = pin && city.capital ? `\u2605 ${city.name}` : city.name;
      const ax = pin ? pin.x : x;
      const ay = pin ? pin.y : y;
      const gap = pin ? (pin.ids.length > 1 ? 16 : 13) + (pin.selected ? 6 : 0) : 10;
      g.font = `${city.capital ? 700 : 500} 13px "Alegreya Sans", system-ui, sans-serif`;
      const width = g.measureText(text).width;
      const right = [ax + gap - 2, ay - 9, ax + gap + width + 4, ay + 9];
      const leftBox = [ax - gap - width - 4, ay - 9, ax - gap + 2, ay + 9];
      const fitsRight = right[2] <= this.w && !hits(right);
      const fitsLeft = leftBox[0] >= 0 && !hits(leftBox);
      if (!fitsRight && !fitsLeft) continue;
      g.textAlign = fitsRight ? 'left' : 'right';
      const tx = fitsRight ? ax + gap : ax - gap;
      g.lineWidth = 3.5;
      g.strokeText(text, tx, ay);
      g.fillStyle = '#fff4dc';
      g.fillText(text, tx, ay);
      boxes.push(fitsRight ? right : leftBox);
    }
    return boxes;
  }

  /** Fill and outline the chosen country on the overlay, following the globe as it turns. */
  private drawCountry(g: CanvasRenderingContext2D, c: Country) {
    const m = this.spin.matrixWorld.elements;
    const e = this.mat.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse).elements;
    const hz = 1 / this.camera.position.z;
    const hr = Math.sqrt(1 - hz * hz);
    let front = false;
    let px = 0;
    let py = 0;
    g.beginPath();
    for (const { v } of c.rings) {
      for (let i = 0; i < v.length; i += 3) {
        let x = m[0] * v[i] + m[4] * v[i + 1] + m[8] * v[i + 2];
        let y = m[1] * v[i] + m[5] * v[i + 1] + m[9] * v[i + 2];
        let z = m[2] * v[i] + m[6] * v[i + 1] + m[10] * v[i + 2];
        if (z < hz) {
          // past the edge of the visible disc: hold the point on the edge
          const l = Math.hypot(x, y) || 1;
          x = (x / l) * hr;
          y = (y / l) * hr;
          z = hz;
        } else front = true;
        const cw = e[3] * x + e[7] * y + e[11] * z + e[15];
        const sx = (((e[0] * x + e[4] * y + e[8] * z + e[12]) / cw + 1) / 2) * this.w;
        const sy = ((1 - (e[1] * x + e[5] * y + e[9] * z + e[13]) / cw) / 2) * this.h;
        if (i === 0) g.moveTo(sx, sy);
        // coastlines carry far more points than pixels; skip those that would not show
        else if (Math.abs(sx - px) + Math.abs(sy - py) < 0.75) continue;
        else g.lineTo(sx, sy);
        px = sx;
        py = sy;
      }
      g.closePath();
    }
    if (!front) return;
    g.globalAlpha = 1;
    g.fillStyle = 'rgba(242, 184, 75, 0.22)';
    g.fill('evenodd');
    g.strokeStyle = '#ffd27a';
    g.lineWidth = 1.8;
    g.lineJoin = 'round';
    g.stroke();
  }

  /** Longitude and latitude under a point on screen, or null when it misses the globe. */
  private unproject(x: number, y: number): [number, number] | null {
    const origin = this.camera.position;
    const dir = this.tmp
      .set((x / this.w) * 2 - 1, 1 - (y / this.h) * 2, 0.5)
      .unproject(this.camera)
      .sub(origin)
      .normalize();
    const b = origin.dot(dir);
    const disc = b * b - (origin.lengthSq() - 1);
    if (disc < 0) return null;
    const t = -b - Math.sqrt(disc);
    const p = dir.multiplyScalar(t).add(origin);
    p.applyMatrix4(this.mat.copy(this.spin.matrixWorld).invert());
    return [Math.atan2(-p.z, p.x) / RAD, Math.asin(Math.max(-1, Math.min(1, p.y))) / RAD];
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
      let best: Cluster | null = null;
      let bestDist = 26;
      for (const c of this.clusters) {
        const dist = Math.hypot(c.x - x, c.y - y);
        if (dist < bestDist) {
          bestDist = dist;
          best = c;
        }
      }
      if (best) this.onPick(best.ids);
      else {
        const at = this.unproject(x, y);
        const name = at && this.countryAt(at[0], at[1]);
        if (name) this.onCountry(name);
      }
    } else {
      if (performance.now() - d.t > 80 || this.reduced) this.vel = [0, 0];
      this.invalidate();
    }
  };
}
