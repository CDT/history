"""
Helper for adding event cards in bulk: finds hero pictures on Wikimedia Commons, crops them,
and merges a batch of events into src/data.ts and scripts/narrate.py.

A batch is a Python file that defines E, a list of dicts, one per event:

    id, age, when, title, place, lon, lat, text=[...]   a new event (age is the age id in data.ts)
    id only (no title)                                  an event already in data.ts, to be given a card
    q, by            the quote as shown, and its attribution
    say, sayby       the same as spoken (say defaults to q)
    img              a Commons search, a list of searches, or an exact 'File:...' title
    pick             which candidate to use (0 = first), fx, fy = where to centre the crop (0..1),
                     fit=True to show a tall picture whole over a blurred copy of itself
    alt, credit      written after looking at the picture
    also             other countries, as in data.ts

Commands (work = a scratch folder for downloads and contact sheets):

    python scripts/cards.py find  <batch.py> <work> [id ...]   list candidates, contact sheet of the picks
    python scripts/cards.py make  <batch.py> <work>            write public/heroes/<id>.webp
    python scripts/cards.py lines <batch.py>                   spoken text into narrate.py only
    python scripts/cards.py merge <batch.py>                   into data.ts and narrate.py

Only public-domain and CC0 files are offered. Commons throttles hard: the script waits between
downloads, fetches one picture per event, and keeps everything it has fetched in the work folder.
Wikimedia's policy asks for a contact in the User-Agent and refuses anonymous scripts after a few
dozen downloads: put an email address or URL in the environment variable CARDS_CONTACT, or in the
file ~/.turning-world-contact, before fetching.
"""
import html
import importlib.util
import json
import os
import pathlib
import re
import sys
import time
import urllib.parse

import requests
from PIL import Image, ImageDraw, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parent.parent
HEROES = ROOT / 'public' / 'heroes'
DATA = ROOT / 'src' / 'data.ts'
NARRATE = ROOT / 'scripts' / 'narrate.py'
API = 'https://commons.wikimedia.org/w/api.php'
# Wikimedia asks scripts to say who runs them. The contact (an email address or a URL) is read from
# the environment variable CARDS_CONTACT, or from the file ~/.turning-world-contact; it is never kept here.
CONTACT_FILE = pathlib.Path.home() / '.turning-world-contact'
CONTACT = os.environ.get('CARDS_CONTACT') or (CONTACT_FILE.read_text('utf-8').strip() if CONTACT_FILE.exists() else '')
AGENT = {'User-Agent': f"TurningWorldAtlas/1.0 ({CONTACT or 'history globe; hero picture script'}) python-requests/{requests.__version__}"}
W, H = 1200, 675
PER_EVENT = 3
OFFLINE = '--offline' in sys.argv  # work only from what is already in the work folder
NOFETCH = '--nofetch' in sys.argv  # search for candidates but download no pictures
PAUSE = 10  # seconds between picture downloads; Commons throttles anything much faster
Image.MAX_IMAGE_PIXELS = None


def load(batch: str) -> list[dict]:
    spec = importlib.util.spec_from_file_location('batch', batch)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    # pick, fx, fy, alt and credit may live beside the batch, in <batch>_art.py, as A = {id: {...}}
    art = pathlib.Path(batch).with_name(pathlib.Path(batch).stem + '_art.py')
    if art.exists():
        spec = importlib.util.spec_from_file_location('art', art)
        extra = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(extra)
        for event in module.E:
            event.update(extra.A.get(event['id'], {}))
    return module.E


def get(url: str, **params):
    """One polite request. Commons answers 429 with a Retry-After when pressed; wait as long as it asks."""
    for attempt in range(8):
        try:
            r = requests.get(url, params=params or None, headers=AGENT, timeout=90)
        except requests.exceptions.RequestException:
            time.sleep(15)
            continue
        if r.status_code in (429, 503):
            wait = int(r.headers.get('retry-after', 60)) + 5
            print(f'   asked to wait {wait}s', flush=True)
            time.sleep(wait)
            continue
        r.raise_for_status()
        time.sleep(0.6 if 'api.php' in url else PAUSE)
        return r
    raise RuntimeError(f'gave up on {url}')


def free(licence: str) -> bool:
    l = licence.lower()
    return l.startswith(('public domain', 'cc0', 'pd', 'no restrictions')) or 'cc0' in l


def plain(markup: str) -> str:
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', markup or ''))).strip()


def candidates(query: str) -> list[dict]:
    params = dict(action='query', format='json', prop='imageinfo', iiprop='url|size|extmetadata|mime',
                  iiurlwidth=1920, iiextmetadatafilter='LicenseShortName|Artist|DateTimeOriginal')
    if query.startswith('File:'):
        params['titles'] = query
    else:
        params.update(generator='search', gsrnamespace=6, gsrlimit=40, gsrsearch=query)
    pages = get(API, **params).json().get('query', {}).get('pages', {})
    found = []
    for page in sorted(pages.values(), key=lambda p: p.get('index', 0)):
        if 'imageinfo' not in page:
            continue
        info = page['imageinfo'][0]
        meta = info.get('extmetadata', {})
        licence = meta.get('LicenseShortName', {}).get('value', '')
        if info['mime'] not in ('image/jpeg', 'image/png', 'image/tiff') or info['width'] < 1000:
            continue
        if not free(licence) and not query.startswith('File:'):
            continue
        found.append(dict(title=page['title'], url=info.get('thumburl') or info['url'], w=info['width'],
                          h=info['height'], licence=licence, artist=plain(meta.get('Artist', {}).get('value', ''))[:70],
                          date=plain(meta.get('DateTimeOriginal', {}).get('value', ''))[:30]))
    # pictures much taller than wide lose most of themselves to a 16:9 crop: offer them last
    found.sort(key=lambda c: c['h'] / c['w'] > 1.35)
    return found


def crop(picture: Image.Image, fx: float, fy: float, fit: bool = False) -> Image.Image:
    picture = picture.convert('RGB')
    w, h = picture.size
    if fit:
        # a tall picture shown whole, over a blurred and darkened copy of itself
        back = crop(picture, 0.5, 0.5).filter(ImageFilter.GaussianBlur(28)).point(lambda v: v * 0.45)
        whole = picture.resize((round(w * H / h), H), Image.LANCZOS)
        back.paste(whole, (round((W - whole.width) * fx), 0))
        return back
    if w / h > W / H:
        cw = round(h * W / H)
        left = round((w - cw) * fx)
        box = (left, 0, left + cw, h)
    else:
        ch = round(w * H / W)
        top = round((h - ch) * fy)
        box = (0, top, w, top + ch)
    return picture.crop(box).resize((W, H), Image.LANCZOS)


def chosen(work: pathlib.Path, event: dict) -> list[dict]:
    """Candidates for an event, searched once and then remembered in the work folder."""
    memo = work / f"{event['id']}.json"
    queries = event['img'] if isinstance(event['img'], list) else [event['img']]
    if memo.exists():
        saved = json.loads(memo.read_text('utf-8'))
        if saved['queries'] == queries or OFFLINE:
            return saved['found']
    if OFFLINE:
        return []
    found, seen = [], set()
    for query in queries:
        for c in candidates(query):
            if c['title'] not in seen:
                seen.add(c['title'])
                found.append(c)
        if len(found) >= PER_EVENT:
            break
    memo.write_text(json.dumps(dict(queries=queries, found=found)), 'utf-8')
    return found


def thumb(c: dict) -> str:
    """A resized copy's address. Commons gives the original for files narrower than asked for,
    and serves originals far more grudgingly than thumbnails, so ask for one a little narrower."""
    url = c['url'].split('?')[0]
    if '/thumb/' in url:
        return url
    head, tail = url.split('/wikipedia/commons/', 1)
    name = tail.rsplit('/', 1)[1]
    # Commons only renders a set of standard widths
    width = next((s for s in (1920, 1280, 960, 500) if s < c['w']), 500)
    if name.lower().endswith(('.tif', '.tiff')):
        return f'{head}/wikipedia/commons/thumb/{tail}/lossy-page1-{width}px-{name}.jpg'
    return f'{head}/wikipedia/commons/thumb/{tail}/{width}px-{name}'


def fetch(work: pathlib.Path, event: dict, n: int, found: list[dict]) -> pathlib.Path | None:
    """Download candidate n once; later calls reuse the copy in the work folder."""
    if n >= len(found):
        return None
    name = re.sub(r'[^A-Za-z0-9]+', '_', found[n]['title'])[-60:]
    path = work / f"{event['id']}__{name}.img"
    if not path.exists():
        if OFFLINE or NOFETCH:
            return None
        try:
            path.write_bytes(get(thumb(found[n])).content)
        except Exception as error:  # a broken thumbnail should not stop the batch
            print('   could not fetch', found[n]['title'], error)
            return None
    return path


def find(batch: str, work: pathlib.Path, only: list[str]) -> None:
    """List the free candidates for each event and put the chosen one (pick) on a contact sheet."""
    work.mkdir(parents=True, exist_ok=True)
    events = [e for e in load(batch) if 'img' in e and (not only or e['id'] in only)]
    cw, ch, across, per_sheet = 400, 225, 3, 18
    stem = pathlib.Path(batch).stem + ('_' + '_'.join(only)[:40] if only else '')
    for start in range(0, len(events), per_sheet):
        group = events[start:start + per_sheet]
        sheet = Image.new('RGB', (cw * across, (ch + 18) * -(-len(group) // across)), 'black')
        draw = ImageDraw.Draw(sheet)
        for i, event in enumerate(group):
            found = chosen(work, event)
            n = event.get('pick', 0)
            print(f"\n{event['id']}  ({len(found)} free candidates, showing {n})", flush=True)
            for k, c in enumerate(found[:8]):
                print(f"  [{k}] {c['title']} | {c['w']}x{c['h']} | {c['licence']} | {c['artist']} | {c['date']}")
            path = fetch(work, event, n, found)
            if not path:
                continue
            try:
                tile = crop(Image.open(path), event.get('fx', 0.5), event.get('fy', 0.3), event.get('fit', False)).resize((cw, ch))
            except Exception as error:
                print('   unreadable', error)
                continue
            x, y = (i % across) * cw, (i // across) * (ch + 18)
            sheet.paste(tile, (x, y + 18))
            draw.text((x + 4, y + 3), f"{event['id']} [{n}]", fill='white')
        out = work / f'sheet_{stem}_{start // per_sheet + 1}.jpg'
        sheet.save(out, quality=80)
        print('\nsheet', out, flush=True)


def make(batch: str, work: pathlib.Path) -> None:
    for event in load(batch):
        if 'img' not in event:
            continue
        found = chosen(work, event)
        path = fetch(work, event, event.get('pick', 0), found)
        if not path:
            print('NO PICTURE', event['id'])
            continue
        crop(Image.open(path), event.get('fx', 0.5), event.get('fy', 0.3), event.get('fit', False)).save(
            HEROES / f"{event['id']}.webp", quality=80, method=6)
    print('heroes written')


def ts(text: str) -> str:
    """A single-quoted TypeScript string, with typographic apostrophes."""
    text = text.replace("'", '’')
    if '"' in text:
        raise SystemExit(f'straight double quote in: {text}')
    return "'" + text.replace('\\', '\\\\') + "'"


def ready(event: dict) -> bool:
    """A hero goes into data.ts only once its picture is written and described."""
    return 'alt' in event and 'credit' in event and (HEROES / f"{event['id']}.webp").exists()


def hero_lines(event: dict) -> list[str]:
    return [
        '        hero: {',
        f"          file: '{event['id']}.webp',",
        f"          alt: {ts(event['alt'])},",
        '          credit:',
        f"            {ts(event['credit'])},",
        '        },',
    ]


def quote_lines(event: dict) -> list[str]:
    return [
        '        quote: {',
        f"          text: {ts(event['q'])},",
        f"          by: {ts(event['by'])},",
        f"          voice: '{event['id']}.mp3',",
        '        },',
    ]


def event_lines(event: dict) -> list[str]:
    lines = ['      {', f"        id: '{event['id']}',", *(hero_lines(event) if ready(event) else []), *quote_lines(event),
             f"        when: {ts(event['when'])},", f"        title: {ts(event['title'])},",
             f"        place: {ts(event['place'])},", f"        lon: {event['lon']},", f"        lat: {event['lat']},"]
    if event.get('also'):
        lines.append('        also: [' + ', '.join(ts(c) for c in event['also']) + '],')
    lines += ['        text: [', *[f'          {ts(p)},' for p in event['text']], '        ],', '      },']
    return lines


def year(when: str) -> float:
    number = re.search(r'\d[\d,]*', when)
    value = float(number.group().replace(',', '')) if number else 0.0
    if 'century' in when:
        value = value * 100 - 50
    return -value if 'BCE' in when else value


def merge(batch: str) -> None:
    events = load(batch)
    lines = DATA.read_text('utf-8').split('\n')
    known = {m.group(1) for line in lines if (m := re.match(r"        id: '([^']+)',", line))}

    for event in events:
        if event['id'] in known:
            # already there: add whichever of the picture and the quote it still lacks
            at = lines.index(f"        id: '{event['id']}',")
            block = lines[at:lines.index('      },', at)]
            if ready(event) and not any(l.startswith('        hero:') for l in block):
                lines[at + 1:at + 1] = hero_lines(event)
                block = lines[at:lines.index('      },', at)]
            if not any(l.startswith('        quote:') for l in block):
                after = at + 1 + (block.index('        },') if block[1].startswith('        hero:') else 0)
                lines[after:after] = quote_lines(event)
        elif 'title' in event:
            age = next(i for i, line in enumerate(lines) if line == f"    id: '{event['age']}',")
            end = next(i for i in range(age, len(lines)) if lines[i] == '    ],')
            at = end
            for i in range(age, end):
                if lines[i] == '      {':
                    when = next(l for l in lines[i:end] if l.startswith('        when: '))
                    if year(when) > year(event['when']):
                        at = i
                        break
            lines[at:at] = event_lines(event)
            known.add(event['id'])
        else:
            raise SystemExit(f"{event['id']} is not in data.ts and the batch gives it no title")
    DATA.write_text('\n'.join(lines), 'utf-8')

    spoken(events)
    print(f'merged {len(events)} events')


def spoken(events: list[dict]) -> None:
    """Add the spoken text of each event to LINES in narrate.py, unless it is there already."""
    script = NARRATE.read_text('utf-8')
    close = script.index('\n}\n\n\ndef option')
    added = ''.join(
        f"\n    {event['id']!r}: (\n        {event.get('say', event['q'])!r},\n        {event['sayby']!r},\n    ),"
        for event in events if f"\n    {event['id']!r}: (" not in script)
    NARRATE.write_text(script[:close] + added + script[close:], 'utf-8')


def main() -> None:
    sys.stdout.reconfigure(encoding='utf-8')
    if len(sys.argv) < 3:
        raise SystemExit(__doc__)
    command, batch = sys.argv[1], sys.argv[2]
    if command == 'find':
        find(batch, pathlib.Path(sys.argv[3]), [a for a in sys.argv[4:] if not a.startswith('--')])
    elif command == 'make':
        make(batch, pathlib.Path(sys.argv[3]))
    elif command == 'merge':
        merge(batch)
    elif command == 'lines':
        spoken(load(batch))
    else:
        raise SystemExit(__doc__)


main()
