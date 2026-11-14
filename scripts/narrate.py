"""
Render the spoken quotes for event cards into public/narration/<event id>.mp3.

Uses Kokoro (open-source, Apache 2.0, runs locally) and ffmpeg:

    pip install kokoro-onnx soundfile
    # model files kokoro-v1.0.onnx and voices-v1.0.bin from
    # https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
    python scripts/narrate.py <folder holding the model files>          # only the missing files
    python scripts/narrate.py <folder holding the model files> --all    # render everything again
    python scripts/narrate.py <folder> --voice bm_lewis --out <folder>  # try another voice elsewhere

The text here is what is *spoken*: the quote, a pause, then who said it. It may be
spelled differently from the quote shown on the card (src/data.ts) where that helps
the voice pronounce a name.
"""
import pathlib
import subprocess
import sys
import tempfile

import soundfile
from kokoro_onnx import Kokoro

VOICE = 'bm_george'  # British, mature, unhurried
PACE = 0.84  # below 1 is slower
# a little fuller in the chest, a touch of room, even loudness
WARMTH = (
    'highpass=f=60,bass=g=3:f=130,equalizer=f=3200:t=q:w=1.2:g=-1.5,'
    'aecho=0.85:0.45:45|95:0.10|0.06,'
    'loudnorm=I=-17:TP=-1.5:LRA=11'
)

OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'narration'

LINES = {
    'anyang': (
        "Crack-making on the day jia-shen, the diviner Chweh asked: "
        "Lady Hao's childbearing, will it be good?",
        'An oracle bone, from the reign of King Wu Ding.',
    ),
    'qin': (
        'Weights and measures were made uniform. Carts ran on axles of one width. '
        'Writing was set down in one script.',
        'Sima Qian. Records of the Grand Historian.',
    ),
    'changan': (
        'A hundred, a thousand houses, laid out like a chessboard. '
        'Twelve avenues, straight as the rows of a vegetable plot.',
        'Bai Juyi.',
    ),
    'bi-sheng': (
        'To print only two or three copies, this method is neither simple nor easy. '
        'But to print hundreds or thousands, it is marvellously fast.',
        'Shen Kuo. Dream Pool Essays.',
    ),
    'zheng-he': (
        'We have traversed more than one hundred thousand lee of immense water spaces, '
        'and have beheld in the ocean huge waves, like mountains, rising sky-high.',
        'Zheng He. Inscription at Changle.',
    ),
    'opium-war': (
        'Suppose there were people from another country who carried opium for sale to England, '
        'and seduced your people into buying and smoking it. '
        'Certainly your honourable ruler would deeply hate it.',
        'Lin Zexu. Letter to Queen Victoria.',
    ),
    'beijing-1949': (
        'Ours will no longer be a nation subject to insult and humiliation. We have stood up.',
        'Mao Zedong.',
    ),
}


def option(name: str, default: str) -> str:
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def main() -> None:
    if len(sys.argv) < 2 or sys.argv[1].startswith('--'):
        raise SystemExit(__doc__)
    models = pathlib.Path(sys.argv[1])
    voice = option('--voice', VOICE)
    out = pathlib.Path(option('--out', str(OUT)))
    out.mkdir(parents=True, exist_ok=True)
    kokoro = Kokoro(str(models / 'kokoro-v1.0.onnx'), str(models / 'voices-v1.0.bin'))

    def speak(text: str, wav: pathlib.Path) -> None:
        samples, rate = kokoro.create(text, voice=voice, speed=PACE, lang='en-gb')
        soundfile.write(str(wav), samples, rate)

    with tempfile.TemporaryDirectory() as tmp:
        quote_wav, by_wav = pathlib.Path(tmp) / 'quote.wav', pathlib.Path(tmp) / 'by.wav'
        for event_id, (quote, by) in LINES.items():
            path = out / f'{event_id}.mp3'
            if path.exists() and '--all' not in sys.argv:
                continue
            speak(quote, quote_wav)
            speak(by, by_wav)
            # a short lead-in, the quote, a breath, then its author
            subprocess.run(
                ['ffmpeg', '-v', 'error', '-y', '-i', str(quote_wav), '-i', str(by_wav),
                 '-filter_complex',
                 f'[0]adelay=250,apad=pad_dur=0.9[q];[q][1]concat=n=2:v=0:a=1,apad=pad_dur=0.5,{WARMTH}',
                 '-ar', '44100', '-ac', '1', '-b:a', '80k', str(path)],
                check=True,
            )
            print('wrote', path.name)


main()
