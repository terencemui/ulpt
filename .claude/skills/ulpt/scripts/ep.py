#!/usr/bin/env python3
"""Mechanical steps of one ULPT episode. Run from anywhere with the repo's .venv/bin/python.

    ep.py voice  <episode>                    Kokoro draft from scene/script.json -> audio/vo.wav + word timings
    ep.py time   <episode>                    run the episode's timing.py, then set "hold" in the spec
    ep.py render <episode> draft|final        build the video and add audio/vo.wav
    ep.py frames <episode> draft|final [--at 1.2,3.4]   contact sheets: one frame per caption, or the given times
    ep.py take   <episode> A <url or file>    save a final take, time it, compare its transcript with the script
    ep.py use    <episode> A                  make that take the episode's voice and re-time the scene
"""
import argparse
import difflib
import json
import re
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / 'assets'))
from build import SKILL_DIR  # noqa: E402  the one place the skill version is pinned

KIT = SKILL_DIR.parents[1] / 'kit'
KOKORO = SKILL_DIR.parent / 'stick-figure/engine/tools/tts_kokoro.py'


def run(*cmd, cwd=None, capture=False):
    r = subprocess.run([str(c) for c in cmd], cwd=cwd, text=True, stdout=subprocess.PIPE if capture else None)
    if r.returncode:
        sys.exit(f'failed: {Path(str(cmd[0])).name} {" ".join(str(c) for c in cmd[1:4])}')
    return r.stdout


def duration(path):
    return float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path, capture=True))


class Episode:
    def __init__(self, folder):
        self.dir = Path(folder).resolve()
        self.scene, self.audio, self.out = self.dir / 'scene', self.dir / 'scene/audio', self.dir / 'out'
        if not self.scene.is_dir():
            sys.exit(f'no scene/ folder in {self.dir}')
        self.vo, self.words = self.audio / 'vo.wav', self.audio / 'vo.words.json'

    @property
    def spec(self):
        found = sorted(self.scene.glob('ep*.roblox.json'))
        if len(found) != 1:
            sys.exit(f'expected one ep*.roblox.json in {self.scene}, found {len(found)}')
        return found[0]

    @property
    def name(self):
        return self.spec.name.split('.')[0]

    def video(self, kind):
        return self.out / ('final.mp4' if kind == 'final' else f'{self.name}-draft.mp4')

    def block(self, pattern, what):
        m = re.search(pattern, (self.scene / 'scene.js').read_text(), re.S)
        if not m:
            sys.exit(f'no {what} in scene.js: run "ep.py time" first')
        return m[1]


def voice(ep):
    if (ep.audio / 'elevenlabs').exists():
        sys.exit('this episode already has final takes; not replacing its voice with a draft')
    run(sys.executable, KOKORO, cwd=ep.scene)
    shutil.copy(ep.audio / 'vo_kokoro.wav', ep.vo)
    run(sys.executable, KIT / 'words.py', ep.vo, ep.scene / 'script.json')
    print(f'draft voice: {duration(ep.vo):.1f} s')


def time(ep):
    run(sys.executable, 'timing.py', cwd=ep.scene)
    end = json.loads(ep.block(r'const T = (\{.*?\});', 'cue times'))['end']
    spec = json.loads(ep.spec.read_text())
    spec['hold'] = round(end - 4.4, 2)  # the skill renders 4.4 s plus hold
    ep.spec.write_text(json.dumps(spec) + '\n')
    print(f'{ep.spec.name}: hold set to {spec["hold"]}')


def render(ep, kind):
    if kind == 'final' and not (ep.audio / 'elevenlabs').exists():
        print('note: no audio/elevenlabs/ takes; using whatever is in audio/vo.wav as the final voice')
    run(sys.executable, ROOT / 'assets/build.py', ep.spec)
    silent, out = ep.out / f'{ep.name}.mp4', ep.video(kind)
    run('ffmpeg', '-v', 'error', '-y', '-i', silent, '-i', ep.vo, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
        '-c:a', 'aac', '-b:a', '192k', '-af', 'apad', '-t', duration(silent), out)
    print(f'{out}: {duration(out):.1f} s')


def frames(ep, kind, at):
    video = ep.video(kind)
    length = duration(video)
    if at:
        times = [float(x) for x in at.split(',')]
    else:
        caps = json.loads('[' + ep.block(r'const CAPS = \[(.*?)\n\];', 'captions').rstrip().rstrip(',') + ']')
        times = [(a + b) / 2 for a, _, b in caps] + [length - .1]
    folder = ep.out / f'{ep.name}.frames'
    shutil.rmtree(folder, ignore_errors=True)
    folder.mkdir(parents=True)

    def still(i):
        run('ffmpeg', '-v', 'error', '-y', '-ss', f'{min(max(times[i], 0), length - .1):.3f}', '-i', video,
            '-frames:v', '1', '-vf', 'scale=360:-2', '-threads', '1', folder / f'{i:03d}.png')

    with ThreadPoolExecutor(4) as pool:
        list(pool.map(still, range(len(times))))
    for page, first in enumerate(range(0, len(times), 12), 1):
        n = min(12, len(times) - first)
        sheet = folder / f'page{page}.jpg'
        run('ffmpeg', '-v', 'error', '-y', '-start_number', first, '-i', folder / '%03d.png',
            '-frames:v', '1', '-vf', f'tile=6x{-(-n // 6)}:nb_frames={n}', sheet)
        print(f'{sheet}: ' + ' '.join(f'{t:.1f}' for t in times[first:first + n]))
    for f in folder.glob('*.png'):
        f.unlink()


def plain(text):
    return re.findall(r"[a-z0-9$.]*[a-z0-9]", text.lower().replace("'", '').replace('’', ''))


def take(ep, label, source):
    keep, work = ep.audio / 'elevenlabs', ep.scene / '.work' / f'take{label}'
    keep.mkdir(parents=True, exist_ok=True)
    work.mkdir(parents=True, exist_ok=True)
    if re.match(r'https?://', source):
        saved = keep / f'take{label}.mp3'
        run('curl', '-fsSL', '-o', saved, source)
    else:
        src = Path(source).expanduser().resolve()
        saved = keep / f'take{label}{src.suffix.lower()}'
        if src != saved:
            shutil.copy(src, saved)
    wav = work / 'vo.wav'
    run('ffmpeg', '-v', 'error', '-y', '-i', saved, '-ac', '1', '-ar', '44100', wav)
    run(sys.executable, KIT / 'words.py', wav, capture=True)  # no script: what was really said
    heard = plain(' '.join(w['w'] for w in json.loads((work / 'vo.words.json').read_text())))
    wrote = plain(' '.join(json.loads((ep.scene / 'script.json').read_text())))
    print(f'take {label}: {duration(wav):.1f} s, saved as {saved}')
    diffs = [o for o in difflib.SequenceMatcher(None, wrote, heard, False).get_opcodes() if o[0] != 'equal']
    for _, a, b, c, d in diffs:
        print(f'  script "{" ".join(wrote[a:b])}" -> heard "{" ".join(heard[c:d])}"  (after "{" ".join(wrote[max(0, a - 3):a])}")')
    if not diffs:
        print('  transcript matches the script')
    print(run(sys.executable, KIT / 'words.py', wav, ep.scene / 'script.json', capture=True))


def use(ep, label):
    work = ep.scene / '.work' / f'take{label}'
    if not (work / 'vo.words.json').exists():
        sys.exit(f'take {label} is not ready: run "ep.py take" first')
    for current, draft in ((ep.vo, 'vo_kokoro_draft.wav'), (ep.words, 'vo_kokoro_draft.words.json')):
        if current.exists() and not (ep.audio / draft).exists():
            shutil.copy(current, ep.audio / draft)
    shutil.copy(work / 'vo.wav', ep.vo)
    shutil.copy(work / 'vo.words.json', ep.words)
    time(ep)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    s = p.add_subparsers(dest='cmd', required=True)
    for cmd in ('voice', 'time', 'render', 'frames', 'take', 'use'):
        c = s.add_parser(cmd)
        c.add_argument('episode')
        if cmd in ('render', 'frames'):
            c.add_argument('kind', choices=('draft', 'final'))
        if cmd == 'frames':
            c.add_argument('--at', default='')
        if cmd in ('take', 'use'):
            c.add_argument('label', choices=('A', 'B'))
        if cmd == 'take':
            c.add_argument('source')
    a = vars(p.parse_args())
    cmd, ep = a.pop('cmd'), Episode(a.pop('episode'))
    globals()[cmd](ep, *a.values())


if __name__ == '__main__':
    main()
