import '@fontsource/im-fell-english/400.css';
import '@fontsource/im-fell-english/400-italic.css';
import '@fontsource/alegreya-sans/400.css';
import '@fontsource/alegreya-sans/500.css';
import '@fontsource/alegreya-sans/700.css';
import './style.css';
import { ages, type HistoryEvent } from './data';
import { Globe } from './globe';
import { Music, VIBES } from './music';

const agesEl = document.getElementById('ages')!;
const sheetEl = document.getElementById('sheet')!;
const hintEl = document.getElementById('hint')!;

/** Every event in order, so "earlier" and "later" can cross from one age to the next. */
const timeline = ages.flatMap((age, ageIndex) => age.events.map((event) => ({ event, ageIndex })));

let ageIndex = 0;
let eventId: string | null = null;

const globe = new Globe(
  document.getElementById('globe') as HTMLCanvasElement,
  (id) => openEvent(id),
  () => hintEl.classList.add('is-gone'),
);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function renderAges() {
  agesEl.innerHTML = ages
    .map(
      (age, i) => `
      <button class="age" data-age="${i}">
        <span class="age-span">${esc(age.span)}</span>
        <span class="age-name">${esc(age.name)}</span>
      </button>`,
    )
    .join('');
}

function markAge(scroll: boolean) {
  agesEl.querySelectorAll<HTMLButtonElement>('.age').forEach((btn, i) => {
    const on = i === ageIndex;
    if (on) btn.setAttribute('aria-current', 'true');
    else btn.removeAttribute('aria-current');
    if (on && scroll) btn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  });
}

function renderSheet() {
  const age = ages[ageIndex];
  if (eventId === null) {
    sheetEl.innerHTML = `
      <header class="age-head">
        <p class="span">${esc(age.span)}</p>
        <h2>${esc(age.name)}</h2>
        <p class="summary">${esc(age.summary)}</p>
      </header>
      <ol class="events">
        ${age.events
          .map(
            (ev) => `
          <li>
            <button class="event-row" data-event="${ev.id}">
              <span class="when">${esc(ev.when)}</span>
              <span class="what">
                <span class="title">${esc(ev.title)}</span>
                <span class="place">${esc(ev.place)}</span>
              </span>
            </button>
          </li>`,
          )
          .join('')}
      </ol>
      <p class="credit">Music: excerpts from “Meditation Impromptu 01”, “Ancient Rite”, “Tea Roots” and “Dreams Become Real” by Kevin MacLeod (incompetech.com), licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">Creative Commons Attribution</a>. Earth imagery: NASA Blue Marble.</p>`;
  } else {
    const pos = timeline.findIndex((t) => t.event.id === eventId);
    const ev = timeline[pos].event;
    const prev = timeline[pos - 1]?.event;
    const next = timeline[pos + 1]?.event;
    const step = (label: string, target: HistoryEvent | undefined) =>
      target
        ? `<button class="step" data-event="${target.id}">
             <span class="step-label">${label}</span>
             <span class="step-title">${esc(target.title)}</span>
             <span class="step-when">${esc(target.when)}</span>
           </button>`
        : '<span></span>';
    sheetEl.innerHTML = `
      <article class="detail">
        <button class="back" data-back>
          <svg viewBox="0 0 10 16" width="8" height="13" aria-hidden="true"><path d="M8 2 2 8l6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          ${esc(age.name)}
        </button>
        <p class="detail-when">${esc(ev.when)}</p>
        <h2>${esc(ev.title)}</h2>
        <p class="detail-place">${esc(ev.place)}</p>
        ${ev.text.map((p) => `<p class="body">${esc(p)}</p>`).join('')}
        <nav class="steps" aria-label="Neighbouring events">
          ${step('Earlier', prev)}
          ${step('Later', next)}
        </nav>
      </article>`;
  }
  sheetEl.scrollTop = 0;
}

function syncGlobe() {
  globe.setPins(ages[ageIndex].events.map(({ id, lon, lat }) => ({ id, lon, lat })));
  globe.setSelected(eventId);
}

function openAge(index: number, fly = true) {
  ageIndex = index;
  eventId = null;
  markAge(true);
  renderSheet();
  syncGlobe();
  if (fly) {
    const first = ages[index].events[0];
    globe.flyTo(first.lon, first.lat);
  }
}

function openEvent(id: string) {
  const hit = timeline.find((t) => t.event.id === id);
  if (!hit) return;
  const ageChanged = hit.ageIndex !== ageIndex;
  ageIndex = hit.ageIndex;
  eventId = id;
  markAge(ageChanged);
  renderSheet();
  syncGlobe();
  globe.flyTo(hit.event.lon, hit.event.lat);
  hintEl.classList.add('is-gone');
}

agesEl.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-age]');
  if (btn) openAge(Number(btn.dataset.age));
});

sheetEl.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  const ev = target.closest<HTMLElement>('[data-event]');
  if (ev) {
    openEvent(ev.dataset.event!);
    sheetEl.focus({ preventScroll: true });
    return;
  }
  if (target.closest('[data-back]')) {
    eventId = null;
    renderSheet();
    syncGlobe();
    sheetEl.focus({ preventScroll: true });
  }
});

/* ---------- music ---------- */

const music = new Music();
const soundBtn = document.getElementById('sound')!;
const vibesEl = document.getElementById('vibes')!;
const MUSIC_KEY = 'turning-world-music';

function readPref() {
  try {
    return localStorage.getItem(MUSIC_KEY);
  } catch {
    return null;
  }
}

function savePref(value: string) {
  try {
    localStorage.setItem(MUSIC_KEY, value);
  } catch {
    /* private mode: the choice just won't be remembered */
  }
}

function renderVibes(loadingId: string | null = null) {
  const row = (id: string, title: string, note: string) => `
    <button class="vibe${id === loadingId ? ' is-loading' : ''}" role="radio"
      aria-checked="${id === (music.current ?? 'off')}" data-vibe="${id}">
      <span class="vibe-title">${esc(title)}</span>
      <span class="vibe-note">${esc(note)}</span>
    </button>`;
  vibesEl.innerHTML =
    VIBES.map((v) => row(v.id, v.title, v.note)).join('') + row('off', 'No music', 'Silence');
  soundBtn.setAttribute('aria-pressed', String(music.current !== null));
}

function toggleVibes(open: boolean) {
  vibesEl.hidden = !open;
  soundBtn.setAttribute('aria-expanded', String(open));
}

/** Only the chosen loop is downloaded; the others stay on the server until picked. */
async function chooseVibe(id: string, remember: boolean) {
  if (remember) savePref(id);
  if (id === 'off') {
    music.stop();
    renderVibes();
    return;
  }
  const playing = music.play(id);
  renderVibes(id);
  const ok = await playing;
  if (!ok) {
    const note = vibesEl.querySelector(`[data-vibe="${id}"] .vibe-note`);
    renderVibes();
    if (note) vibesEl.querySelector(`[data-vibe="${id}"] .vibe-note`)!.textContent = 'Could not be played on this device';
    return;
  }
  renderVibes();
}

soundBtn.addEventListener('click', () => toggleVibes(vibesEl.hidden));

vibesEl.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-vibe]');
  if (!btn) return;
  void chooseVibe(btn.dataset.vibe!, true);
});

document.addEventListener('pointerdown', (e) => {
  const t = e.target as Node;
  if (!vibesEl.hidden && !vibesEl.contains(t) && !soundBtn.contains(t)) toggleVibes(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !vibesEl.hidden) {
    toggleVibes(false);
    soundBtn.focus();
  }
});

// Browsers only allow sound after a touch or key press, so begin on the first one,
// with the loop chosen last time, unless the visitor chose silence.
function firstGesture(e: Event) {
  const t = e.target as Node;
  if (soundBtn.contains(t) || vibesEl.contains(t)) return;
  window.removeEventListener('pointerup', firstGesture);
  window.removeEventListener('keydown', firstGesture);
  if (music.current !== null) return;
  const pref = readPref();
  if (pref === 'off') return;
  void chooseVibe(VIBES.some((v) => v.id === pref) ? pref! : VIBES[0].id, false);
}
window.addEventListener('pointerup', firstGesture);
window.addEventListener('keydown', firstGesture);

renderVibes();
renderAges();
openAge(0, false);
