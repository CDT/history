/**
 * Background music: a choice of short loops, each a 34-second excerpt faded at both
 * ends and replayed so that its tail overlaps its own beginning. A loop is only
 * downloaded when it is chosen.
 *
 * All excerpts are from music by Kevin MacLeod (incompetech.com), licensed under
 * Creative Commons Attribution (CC BY 3.0 / 4.0).
 */

export interface Vibe {
  id: string;
  /** the track's own title, which also serves as its credit */
  title: string;
  note: string;
  file: string;
}

export const VIBES: Vibe[] = [
  { id: 'meditation', title: 'Meditation Impromptu', note: 'Solo piano', file: 'meditation.webm' },
  { id: 'ancient-rite', title: 'Ancient Rite', note: 'Dark and ceremonial', file: 'ancient-rite.webm' },
  { id: 'tea-roots', title: 'Tea Roots', note: 'East Asian strings', file: 'tea-roots.webm' },
  { id: 'dreams', title: 'Dreams Become Real', note: 'Slow and airy', file: 'dreams.webm' },
];

const OVERLAP = 2.6; // seconds the fade-out shares with the next fade-in
const VOLUME = 0.9;
const DUCKED = 0.22; // share of the volume left while a quote is being read

export class Music {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private cache = new Map<string, Promise<AudioBuffer>>();
  private live = new Set<AudioBufferSourceNode>();
  private timer = 0;
  private nextAt = 0;
  private currentId: string | null = null;
  private level = 1;

  /** id of the loop that is playing, or null when silent */
  get current() {
    return this.currentId;
  }

  /** Play one loop, replacing whatever is playing. Resolves false if it cannot be played. */
  async play(id: string): Promise<boolean> {
    const vibe = VIBES.find((v) => v.id === id);
    if (!vibe) return false;
    if (this.currentId === id) return true;

    if (!this.ctx) {
      const Ctx: typeof AudioContext = window.AudioContext ?? (window as any).webkitAudioContext;
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      this.master.connect(this.ctx.destination);
    }
    const ctx = this.ctx;
    void ctx.resume();
    this.silence(0.5);
    this.currentId = id;

    let loading = this.cache.get(id);
    if (!loading) {
      loading = fetch(`${import.meta.env.BASE_URL}music/${vibe.file}`)
        .then((res) => {
          if (!res.ok) throw new Error(String(res.status));
          return res.arrayBuffer();
        })
        .then((data) => ctx.decodeAudioData(data));
      this.cache.set(id, loading);
    }

    try {
      const buffer = await loading;
      if (this.currentId !== id) return true; // the visitor has already moved on
      // a fresh gain per loop, so the previous one can finish fading on its own
      this.master = ctx.createGain();
      this.master.gain.value = VOLUME * this.level;
      this.master.connect(ctx.destination);
      this.nextAt = ctx.currentTime + 0.15;
      this.queue(buffer, id);
      return true;
    } catch {
      this.cache.delete(id);
      if (this.currentId === id) this.currentId = null;
      return false;
    }
  }

  /** Drop the music under a voice, or bring it back. */
  duck(on: boolean) {
    this.level = on ? DUCKED : 1;
    if (!this.ctx || this.currentId === null) return;
    const gain = this.master.gain;
    const t = this.ctx.currentTime;
    gain.cancelScheduledValues(t);
    gain.setValueAtTime(gain.value, t);
    gain.linearRampToValueAtTime(VOLUME * this.level, t + (on ? 0.4 : 1.4));
  }

  stop() {
    if (!this.ctx) return;
    this.currentId = null;
    this.silence(0.6);
    const ctx = this.ctx;
    setTimeout(() => {
      if (this.currentId === null) void ctx.suspend();
    }, 800);
  }

  /** Fade out and release everything that is sounding now. */
  private silence(seconds: number) {
    const ctx = this.ctx!;
    clearTimeout(this.timer);
    const gain = this.master;
    const sources = [...this.live];
    this.live.clear();
    const t = ctx.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setValueAtTime(gain.gain.value, t);
    gain.gain.linearRampToValueAtTime(0, t + seconds);
    sources.forEach((s) => s.stop(t + seconds + 0.05));
  }

  private queue(buffer: AudioBuffer, id: string) {
    if (this.currentId !== id) return;
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(this.master);
    src.start(this.nextAt);
    this.live.add(src);
    src.onended = () => this.live.delete(src);

    this.nextAt += buffer.duration - OVERLAP;
    const wait = Math.max(0, (this.nextAt - ctx.currentTime - 1) * 1000);
    this.timer = window.setTimeout(() => this.queue(buffer, id), wait);
  }
}
