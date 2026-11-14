import '@fontsource/im-fell-english/400.css';
import '@fontsource/im-fell-english/400-italic.css';
import '@fontsource/alegreya-sans/400.css';
import '@fontsource/alegreya-sans/500.css';
import '@fontsource/alegreya-sans/700.css';
import './style.css';
import { ages, type HistoryEvent } from './data';
import { CITIES } from './cities';
import { Globe, type City } from './globe';
import { Music, VIBES } from './music';

const agesEl = document.getElementById('ages')!;
const sheetEl = document.getElementById('sheet')!;
const hintEl = document.getElementById('hint')!;

/** Every event in order of time. */
const timeline = ages.flatMap((age, ageIndex) => age.events.map((event) => ({ event, ageIndex })));

/** The list being browsed: one age, or one country across all ages. */
type View = { kind: 'age'; index: number } | { kind: 'country'; name: string };
let view: View = { kind: 'age', index: 0 };
let eventId: string | null = null;

/** Present-day countries each event belongs to; filled in once country shapes have loaded. */
const eventCountries = new Map<string, string[]>();

/** Capital first, then up to two other large cities, for each country that has any. */
const countryCities = new Map<string, City[]>();

const globe = new Globe(
  document.getElementById('globe') as HTMLCanvasElement,
  (ids) => openFromGlobe(ids),
  () => hintEl.classList.add('is-gone'),
  (name) => openCountry(name),
);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function countryEvents(name: string): HistoryEvent[] {
  return timeline.filter((t) => eventCountries.get(t.event.id)?.includes(name)).map((t) => t.event);
}

/** Events of the list in view. */
function listEvents(): HistoryEvent[] {
  return view.kind === 'age' ? ages[view.index].events : countryEvents(view.name);
}

/** Events that "earlier" and "later" step through: from an age, all of history; from a country, its own. */
function walkEvents(): HistoryEvent[] {
  return view.kind === 'age' ? timeline.map((t) => t.event) : countryEvents(view.name);
}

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
    const on = view.kind === 'age' && i === view.index;
    if (on) btn.setAttribute('aria-current', 'true');
    else btn.removeAttribute('aria-current');
    if (on && scroll) btn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  });
}

const CREDIT = `<p class="credit">Music: excerpts from “Meditation Impromptu 01”, “Ancient Rite”, “Tea Roots” and “Dreams Become Real” by Kevin MacLeod (incompetech.com), licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">Creative Commons Attribution</a>. Earth imagery: NASA Blue Marble. Borders: Natural Earth.</p>`;

function eventRows(events: HistoryEvent[]) {
  return `
    <ol class="events">
      ${events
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
    </ol>`;
}

function citiesLine(country: string) {
  const cities = countryCities.get(country) ?? [];
  if (!cities.length) return '';
  const capital = cities.find((c) => c.capital);
  const others = cities.filter((c) => !c.capital).map((c) => esc(c.name));
  const parts: string[] = [];
  if (capital) parts.push(`<span class="cities-label">Capital</span> ${esc(capital.name)}`);
  if (others.length) parts.push(`<span class="cities-label">${capital ? 'Also' : 'Cities'}</span> ${others.join(', ')}`);
  return `<p class="cities">${parts.join('<span class="cities-gap"></span>')}</p>`;
}

function renderSheet() {
  if (eventId !== null) {
    const walk = walkEvents();
    const pos = walk.findIndex((e) => e.id === eventId);
    const ev = walk[pos] ?? timeline.find((t) => t.event.id === eventId)!.event;
    const prev = pos >= 0 ? walk[pos - 1] : undefined;
    const next = pos >= 0 ? walk[pos + 1] : undefined;
    const backTo = view.kind === 'age' ? ages[view.index].name : view.name;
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
          ${esc(backTo)}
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
  } else if (view.kind === 'age') {
    const age = ages[view.index];
    sheetEl.innerHTML = `
      <header class="age-head">
        <p class="span">${esc(age.span)}</p>
        <h2>${esc(age.name)}</h2>
        <p class="summary">${esc(age.summary)}</p>
      </header>
      ${eventRows(age.events)}
      ${CREDIT}`;
  } else {
    const events = countryEvents(view.name);
    const count = events.length === 1 ? '1 story' : `${events.length} stories`;
    const range =
      events.length > 1 ? `${count}, ${esc(events[0].when)} to ${esc(events[events.length - 1].when)}` : count;
    sheetEl.innerHTML = `
      <header class="age-head">
        <p class="span">${events.length ? range : 'No stories yet'}</p>
        <h2>${esc(view.name)}</h2>
        ${citiesLine(view.name)}
        <p class="summary">${
          events.length
            ? 'Everything in this atlas that happened here or reached here, in order of time.'
            : 'Nothing has been written for this country yet. Countries outlined in gold have stories, or pick an age below the globe.'
        }</p>
      </header>
      ${events.length ? eventRows(events) : ''}
      ${CREDIT}`;
  }
  sheetEl.scrollTop = 0;
}

function syncGlobe() {
  globe.setPins(listEvents().map(({ id, lon, lat }) => ({ id, lon, lat })));
  globe.setSelected(eventId);
  if (view.kind === 'country') globe.setCountry(view.name, countryCities.get(view.name));
  else globe.setCountry(null);
}

function openAge(index: number, fly = true) {
  view = { kind: 'age', index };
  eventId = null;
  markAge(true);
  renderSheet();
  syncGlobe();
  if (fly) {
    const first = ages[index].events[0];
    globe.flyTo(first.lon, first.lat, 1);
  }
}

function openCountry(name: string) {
  view = { kind: 'country', name };
  eventId = null;
  markAge(false);
  renderSheet();
  syncGlobe();
  globe.flyToCountry(name);
  hintEl.classList.add('is-gone');
}

/** A tap on a pin. A merged pin steps through its events, one per tap. */
function openFromGlobe(ids: string[]) {
  const at = eventId ? ids.indexOf(eventId) : -1;
  openEvent(ids[(at + 1) % ids.length]);
}

function openEvent(id: string) {
  const hit = timeline.find((t) => t.event.id === id);
  if (!hit) return;
  // inside a country's list the country stays; otherwise follow the event into its age
  const staysInCountry = view.kind === 'country' && eventCountries.get(id)?.includes(view.name);
  let ageChanged = false;
  if (!staysInCountry) {
    ageChanged = view.kind !== 'age' || view.index !== hit.ageIndex;
    view = { kind: 'age', index: hit.ageIndex };
  }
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

// Once country shapes are in, work out which present-day countries each event belongs to.
const unknownCountries: string[] = [];
void globe.ready.then(() => {
  const withStories = new Set<string>();
  for (const { event } of timeline) {
    const names: string[] = [];
    for (const n of [globe.countryAt(event.lon, event.lat), ...(event.also ?? [])]) {
      if (!n || names.includes(n)) continue;
      if (globe.hasCountry(n)) names.push(n);
      else unknownCountries.push(`${event.id}: ${n}`);
    }
    eventCountries.set(event.id, names);
    names.forEach((n) => withStories.add(n));
  }
  globe.setStoryCountries([...withStories]);

  for (const [name, lon, lat, cap] of CITIES) {
    const country = globe.countryAt(lon, lat);
    if (!country) continue;
    const list = countryCities.get(country) ?? [];
    const capital = list.find((c) => c.capital);
    // one capital per country, and skip a city that is really the capital under another name
    if (cap && capital) continue;
    if (!cap && capital && Math.hypot(capital.lon - lon, capital.lat - lat) < 0.4) continue;
    if (!cap && list.filter((c) => !c.capital).length >= 2) continue;
    if (cap) list.unshift({ name, lon, lat, capital: true });
    else list.push({ name, lon, lat, capital: false });
    countryCities.set(country, list);
  }
  if (unknownCountries.length) console.warn('Country names not found on the map:', unknownCountries);

  // a link can open straight on a country, e.g. ?country=Egypt
  const start = new URLSearchParams(location.search).get('country');
  if (start && globe.hasCountry(start)) openCountry(start);
  else if (view.kind === 'country') renderSheet();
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
