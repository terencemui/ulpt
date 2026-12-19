#!/usr/bin/env python3
"""Episode 01 cue times: reads audio/vo.words.json (from the kit's words.py) and rewrites the TIMING block in scene.js.

    python3 timing.py            # after words.py on a new audio/vo.wav (draft or final take)

Each cue names a word by its spelling and which occurrence it is (lowercase, punctuation dropped: "She'll" -> "shell"),
then takes its start ('s') or end ('e'), plus an offset in seconds. If the script's words change, fix the cues here.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
CUES = {
    'that': ('that', 1), 'twenty': ('twenty', 1),
    'rule1': ('rule', 1), 'callEnded': ('call', 1), 'yourAunt': ('your', 1), 'fMinutes': ('fucking', 2),
    'rule2': ('rule', 2), 'tap': ('tap', 1), 'her': ('her', 1), 'callFailed': ('call', 2),
    'failedMeans': ('failed', 2), 'theWeather': ('the', 1), 'yell': ('yell', 1, 's', -.3),
    'nobody': ('nobody', 2), 'noOne': ('no', 1), 'fYapping': ('fucking', 3),
    'but': ('but', 1), 'amateurs': ('amateurs', 1),
    'rule3': ('rule', 3), 'four': ('four', 1), 'notThree': ('not', 1), 'planned': ('planned', 1),
    'airOff': ('airplane', 3), 'forty': ('forty', 2), 'text': ('text', 1, 's', -.16), 'terrible': ('terrible', 1),
    'look': ('look', 1, 's', -.16), 'owes': ('owes', 1), 'shake': ('shake', 1, 's', -.16), 'theClouds': ('the', 3),
    'there': ('there', 1), 'noClouds': ('no', 2),
    'shell': ('shell', 1), 'nextWeek': ('next', 1), 'next2': ('next', 2), 'tunnel': ('tunnel', 1),
    'youre': ('youre', 1), 'yourSignal': ('your', 2), 'end': ('is', 1, 's', .4),
}
START, END = '// @@TIMING@@', '// @@END TIMING@@'


def main():
    words = json.loads((HERE / 'audio/vo.words.json').read_text())
    norm = [re.sub(r"[^a-z0-9]", '', w['w'].lower()) for w in words]
    T = {}
    for name, (w, n, *rest) in CUES.items():
        edge, off = (rest[0] if rest else 's'), (rest[1] if len(rest) > 1 else 0)
        hits = [i for i, x in enumerate(norm) if x == w]
        if len(hits) < n:
            raise SystemExit(f'cue {name}: no occurrence {n} of "{w}" in the take ({len(hits)} found)')
        T[name] = round(words[hits[n - 1]][edge] + off, 3)
    block = f'{START} written by timing.py from audio/vo.words.json: do not edit by hand\nconst T = {json.dumps(T)};\n{END}'
    scene = (HERE / 'scene.js').read_text()
    a, b = scene.index(START), scene.index(END) + len(END)
    (HERE / 'scene.js').write_text(scene[:a] + block + scene[b:])
    print(f'{len(T)} cues, voice ends at {T["end"]} s')


if __name__ == '__main__':
    main()
