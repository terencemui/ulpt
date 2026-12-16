#!/usr/bin/env python3
"""ULPT build wrapper: shell.html + rigs.js + the spec's scene -> one page, then the roblox skill's own build.

    python3 assets/build.py <spec.json> [--snap 1.5,3.2]

The spec is a normal roblox spec (hold, out, captions...) plus "scene": the scene script, relative to the spec.
The page gets rigs.js, then every sets/*.js (Sets and Props, ADR 0002), then the scene.
The assembled page and the skill's build cache go under <spec folder>/.work/ulpt/ (git-ignored). See ADR 0001.
"""
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
# The frozen STYLE KIT in rigs.js must match this skill version's kit exactly. A kit upgrade changes both.
SKILL_DIR = Path.home() / '.claude/plugins/cache/claude-animation-skills/animation-skills/1.2.0/skills/roblox'
SHELL, RIGS, SETS_DIR = HERE / 'shell.html', HERE / 'rigs.js', HERE / 'sets'
BANNER = '// ' + '#' * 98 + '\n'
KIT_START, KIT_END = BANNER + '// #  STYLE KIT', BANNER + '// #  SCENE'
LAYER_START = BANNER + '// #  ULPT CHARACTERS'
RIGS_SLOT, SCENE_SLOT = '//@@ULPT RIGS@@\n', '//@@SCENE@@\n'


def check_kit(rigs_text):
    version = SKILL_DIR.parents[1].name
    if not (SKILL_DIR / 'template.html').exists():
        sys.exit(f'roblox skill v{version} not found at {SKILL_DIR}')
    html = (SKILL_DIR / 'template.html').read_text(encoding='utf-8')
    kit = html[html.index(KIT_START):html.index(KIT_END)]
    if LAYER_START not in rigs_text or rigs_text[:rigs_text.index(LAYER_START)] != kit:
        sys.exit(f'the frozen STYLE KIT in rigs.js no longer matches the roblox skill v{version} kit. '
                 'Never edit it: undo the change and put the fix in our layer (ULPT CHARACTERS) as an override.')


def assemble(spec_path, rigs=RIGS):
    """writes <spec folder>/.work/ulpt/<spec name minus .json>.html and returns its path"""
    spec_path = Path(spec_path).resolve()
    spec = json.loads(spec_path.read_text(encoding='utf-8'))
    if not spec.get('scene'):
        sys.exit(f'{spec_path.name}: needs "scene", the scene script next to the spec (e.g. "scene.js")')
    if 'template' in spec:
        sys.exit(f'{spec_path.name}: drop "template"; build.py assembles the page itself')
    rigs_text = Path(rigs).read_text(encoding='utf-8')
    check_kit(rigs_text)
    # one file per Set or Prop (ADR 0002), so parallel branches each add a file and never touch the same lines
    sets = ''.join(f.read_text(encoding='utf-8') for f in sorted(SETS_DIR.glob('*.js')))
    scene = (spec_path.parent / spec['scene']).read_text(encoding='utf-8')
    shell = SHELL.read_text(encoding='utf-8')
    assert shell.count(RIGS_SLOT) == 1 and shell.count(SCENE_SLOT) == 1, 'shell.html slots'
    page = shell.replace(RIGS_SLOT, rigs_text + sets).replace(SCENE_SLOT, scene)
    out = spec_path.parent / '.work' / 'ulpt' / (spec_path.stem + '.html')
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding='utf-8')
    return out


def main(args):
    if not args or args[0] in ('-h', '--help'):
        sys.exit(__doc__)
    spec_path = Path(args[0]).resolve()
    page = assemble(spec_path)
    spec = json.loads(spec_path.read_text(encoding='utf-8'))
    del spec['scene']
    # the skill resolves out and its cache against the spec's folder; this spec lives next to the page
    out = Path(spec['out']) if spec.get('out') else spec_path.with_suffix('.mp4')
    spec['out'] = str(out if out.is_absolute() else spec_path.parent / out)
    spec['template'] = page.name
    tmp = page.with_suffix('.json')
    tmp.write_text(json.dumps(spec, indent=1), encoding='utf-8')
    sys.exit(subprocess.run([sys.executable, str(SKILL_DIR / 'build.py'), str(tmp), *args[1:]]).returncode)


if __name__ == '__main__':
    main(sys.argv[1:])
