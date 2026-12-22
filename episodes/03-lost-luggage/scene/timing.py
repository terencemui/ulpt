#!/usr/bin/env python3
"""Episode 03 cue times: reads audio/vo.words.json (from the kit's words.py) and rewrites the TIMING and CAPTIONS blocks in scene.js.

    python3 timing.py            # after words.py on a new audio/vo.wav (draft or final take)

Each cue names a word by its spelling and which occurrence it is (lowercase, punctuation dropped: "You've" -> "youve"),
then takes its start ('s') or end ('e'), plus an offset in seconds. If the script's words change, fix the cues here.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
CUES = {
    'finally': ('finally', 1, 's', -.1), 'desk': ('you', 1, 's', -.1), 'ask': ('you', 3, 's', -.1),
    'because': ('because', 1, 's', -.1), 'covers': ('covers', 1), 'nobody': ('and', 1, 's', -.1), 'defined': ('defined', 1),
    'havent': ('you', 4, 's', -.1), 'so1': ('so', 1, 's', -.1), 'shirt': ('shirt', 1, 's', -.05), 'shoesL': ('you', 6, 's', -.1), 'shoes': ('shoes', 1, 's', -.05),
    'ski': ('you', 7, 's', -.1), 'goggles': ('goggles', 1, 's', -.05), 'conf': ('youre', 1, 's', -.1),
    'but': ('but', 1, 's', -.1), 'lands': ('it', 1, 's', -.05), 'so2': ('so', 2, 's', -.1),
    'hatL': ('you', 9, 's', -.1), 'hat': ('hat', 1, 's', -.05), 'backupL': ('you', 10, 's', -.1), 'backup': ('backup', 1),
    'keep': ('you', 11, 's', -.1), 'four': ('four', 1), 'pays': ('the', 4, 's', -.1),
    'none': ('but', 2, 's', -.1), 'fits': ('fits', 1), 'second': ('second', 1, 's', -.2), 'forty': ('forty', 1, 's', -.05),
    'wear': ('so', 3, 's', -.1), 'allOf': ('all', 2, 's', -.1), 'check': ('you', 13, 's', -.1), 'hope': ('and', 3, 's', -.15), 'end': ('hope', 1, 'e', .75),
}
START, END = '// @@TIMING@@', '// @@END TIMING@@'
CAP_START, CAP_END = '// @@CAPTIONS@@', '// @@END CAPTIONS@@'
# captions show every spoken word; money and the time read as figures, profanity is censored
FIGURES = {('four', 'hundred', 'and', 'twelve', 'dollars'): '$412'}
CENSOR = {'fucking': 'F*CKING'}
MAX_WORDS, MAX_CHARS = 3, 16


def bare(w):
    return re.sub(r"[^a-z0-9]", '', w.lower())


def split(toks):
    """one phrase -> the fewest chunks that fit, as even in length as possible"""
    best = [(0, 0, [])]
    for j in range(1, len(toks) + 1):
        opts = []
        for i in range(max(0, j - MAX_WORDS), j):
            n = len(' '.join(t[0] for t in toks[i:j]))
            if n <= MAX_CHARS or j - i == 1:
                c, cost, parts = best[i]
                opts.append((c + 1, cost + n * n, parts + [toks[i:j]]))
        best.append(min(opts, key=lambda o: o[:2]))
    return best[-1][2]


def captions(words):
    chunks, phrase, i = [], [], 0
    while i < len(words):
        fig = next((f for f in FIGURES if tuple(bare(w['w']) for w in words[i:i + len(f)]) == f), None)
        n = len(fig) if fig else 1
        last = words[i + n - 1]
        text = FIGURES[fig] if fig else CENSOR.get(bare(last['w']), re.sub(r'[.,!?]', '', last['w']).upper())
        phrase.append((text, words[i]['s'], last['e']))
        i += n
        if last['w'][-1] in '.,!?' or i == len(words):
            chunks += split(phrase)
            phrase = []
    caps = []
    for k, c in enumerate(chunks):
        nxt = chunks[k + 1][0][1] if k + 1 < len(chunks) else c[-1][2] + 1
        caps.append([0 if k == 0 else c[0][1], ' '.join(t[0] for t in c), round(min(nxt, c[-1][2] + .5), 3)])
    return caps


def put(scene, start, end, body):
    a, b = scene.index(start), scene.index(end) + len(end)
    return f'{scene[:a]}{start} written by timing.py from audio/vo.words.json: do not edit by hand\n{body}\n{end}{scene[b:]}'


def main():
    words = json.loads((HERE / 'audio/vo.words.json').read_text())
    norm = [bare(w['w']) for w in words]
    T = {}
    for name, (w, n, *rest) in CUES.items():
        edge, off = (rest[0] if rest else 's'), (rest[1] if len(rest) > 1 else 0)
        hits = [i for i, x in enumerate(norm) if x == w]
        if len(hits) < n:
            raise SystemExit(f'cue {name}: no occurrence {n} of "{w}" in the take ({len(hits)} found)')
        T[name] = round(max(0, words[hits[n - 1]][edge] + off), 3)
    caps = captions(words)
    scene = put((HERE / 'scene.js').read_text(), START, END, f'const T = {json.dumps(T)};')
    rows = ''.join(f'  {json.dumps(c)},\n' for c in caps)
    scene = put(scene, CAP_START, CAP_END, f'const CAPS = [\n{rows}];')
    (HERE / 'scene.js').write_text(scene)
    print(f'{len(T)} cues, {len(caps)} captions, voice ends at {T["end"]} s: set "hold" in ep03.roblox.json to {round(T["end"] - 4.4, 2)}')


if __name__ == '__main__':
    main()
