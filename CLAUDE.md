# The Turning World

World history on a globe you can turn: eight ages, each with a handful of events pinned to the place they happened. Vite + TypeScript + three.js, no framework. Designed phone-first (globe on top, reading sheet below); from 900px wide the sheet sits beside the globe.

## Commands

- `npm run dev` — dev server (port 5173, exposed on the network)
- `npm run build` — typecheck (`tsc --noEmit`) then build; run this to verify a change

## Layout

- `src/data.ts` — all content: `ages[]`, each with `events[]` (`HistoryEvent`). This is where most work happens.
- `src/main.ts` — the reading sheet (age list, country list, event card), navigation, quote narration, music menu. Renders with template strings into `#sheet`.
- `src/globe.ts` — the three.js globe, pins, country shapes and picking.
- `src/music.ts` — background loops; `duck()` lowers the music while a quote is read.
- `src/cities.ts` — capitals and large cities shown on a selected country.
- `src/style.css` — all styles. Colours and fonts are tokens on `:root` (night blue, bone, gold, cinnabar; IM Fell English for display, Alegreya Sans for text).
- `public/heroes/` — card pictures. `public/narration/` — quote readings. `public/music/` — loops.
- `scripts/narrate.py` — renders the quote readings.

An event belongs to the country its pin falls in, plus any named in `also`. `?country=China` opens straight on a country's list.

## Event cards (Civilization VI style)

The owner wants every event to open as a card in the manner of Civilization VI: a hero picture with the date, title and place laid over its foot, then a quote from the period read aloud by a warm, wise voice, then the description. An event gets this layout when it has `hero` and `quote` in `data.ts`; events without them fall back to the plain text layout.

**Done so far:** every event has a quote and a reading. China has 107 events (`liangzhu` to `wuhan-2020`); the rest of the world has 307: the 54 original events plus 253 added in November 2026, weighted roughly 16–20 each for India, Italy, Britain, France, the United States, Japan, Egypt and Iran, 5–10 for Greece, Turkey, Iraq, Russia, Germany, Spain, Mexico, Peru, Indonesia and Korea, and one to three for some fifty other countries. All but four have a hero picture: `hattusa`, `dna`, `arpanet` and `gwangju` found nothing suitable in the public domain on Commons and show their quote without the picture layout.

The quotes on the later cards are translations made from memory of well-known sources; check one against its original before relying on it. Where no period picture in the public domain could be found, the hero is the nearest honest thing (a later painting, the place today, a replica) and its credit says so.

### Adding cards in bulk

`scripts/cards.py` does the mechanical part. A batch is a Python file listing events (new ones with their text, or existing ids to give a card) with a quote, its spoken form and Commons search terms; a sibling `<batch>_art.py` holds the chosen picture, crop, alt text and credit once each has been looked at. `find` searches Commons and makes contact sheets, `make` writes the webp heroes, `merge` puts everything into `data.ts` and `narrate.py`. Read the docstring at the top for the fields.

Commons throttles image downloads hard and refused this machine for hours after a burst of anonymous ones. The script fetches one picture per event, pauses between downloads, and sends a contact in its User-Agent, read from `CARDS_CONTACT` or `~/.turning-world-contact` (kept out of the repo). The search API is not throttled the same way.

To convert an event, add three things:

1. **Hero picture** — `public/heroes/<event id>.webp`, 1200×675 (16:9), webp quality 80. Use public-domain or CC0 images (Wikimedia Commons has been the source; check the licence in the file's metadata, and go gently on its API, which rate-limits). Prefer art or objects from the period over modern photos. Keep the subject in the upper two thirds: the heading covers the foot of the picture. Fill in `hero.alt` and `hero.credit` (the credit is shown under the card).
2. **Quote** — real words from the period or a near-contemporary source, with an attribution in `quote.by`. Never invent a quote or use a doubtful attribution; leave the year out of the attribution unless sure of it. About 15–35 words reads well.
3. **Reading** — add the spoken text to `LINES` in `scripts/narrate.py` (quote, then who said it), run the script, and set `quote.voice` to `<event id>.mp3`. The spoken text may respell names so the voice says them properly (e.g. “lee” for *li*).

### The voice

The owner approved this voice; keep it for all further readings so the cards sound alike.

- Model: Kokoro v1.0 through `kokoro-onnx` (open source, runs locally, no key).
- Voice `bm_george`, speed 0.84, British English, then a light ffmpeg pass (a little bass, a touch of room, loudness to −17 LUFS). All of this is set at the top of `scripts/narrate.py`.
- An earlier attempt with Piper's “Alan” voice was rejected as not good enough. Do not clone a real actor's voice (Civ VI's narrator is Sean Bean); the aim is the same register, not a copy.

Setup, once per machine (the model files are ~350 MB and are not in the repo):

```
python -m venv <somewhere>/tts
<somewhere>/tts/Scripts/python -m pip install kokoro-onnx soundfile
# download kokoro-v1.0.onnx and voices-v1.0.bin from
# https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
<somewhere>/tts/Scripts/python scripts/narrate.py <folder with the model files>
```

The script only renders readings that are missing; `--all` renders everything again. ffmpeg must be on the PATH.

### How the card behaves

- The reading starts when a card is opened by a tap or key press, and the music dips under it.
- The speaker button beside the attribution stops or replays it. Stopping also turns off reading-on-open (remembered in `localStorage` under `turning-world-voice`) until the button is pressed again.

## Conventions

- Prose is plain and in the present tense; British spelling; typographic quotes and apostrophes (’ “ ”) in content strings.
- Check visual changes at phone width (about 400px) as well as wide.
