"""Tests for the ULPT build wrapper (assets/build.py). Run from the repo root:
    python3 -m unittest assets/test_build.py   # assembly, guard, and the --snap smoke build (a few seconds)
"""
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import build  # noqa: E402

SHEET = HERE / 'sheet.roblox.json'
SET_SPECS = sorted(build.SETS_DIR.glob('*.roblox.json'))


def skill_kit():
    html = (build.SKILL_DIR / 'template.html').read_text(encoding='utf-8')
    return html[html.index(build.KIT_START):html.index(build.KIT_END)]


class Assembly(unittest.TestCase):
    def setUp(self):
        self.page = build.assemble(SHEET).read_text(encoding='utf-8')

    def test_page_sits_in_the_build_cache(self):
        self.assertEqual(build.assemble(SHEET).parent, HERE / '.work' / 'ulpt')

    def test_frozen_kit_exactly_once(self):
        self.assertEqual(self.page.count(skill_kit()), 1)

    def test_our_layer_and_scene_once(self):
        rigs = build.RIGS.read_text(encoding='utf-8')
        layer = rigs[rigs.index(build.LAYER_START):]
        scene = (HERE / 'sheet.scene.js').read_text(encoding='utf-8')
        self.assertEqual(self.page.count(layer), 1)
        self.assertEqual(self.page.count(scene), 1)
        self.assertLess(self.page.index(skill_kit()), self.page.index(layer))
        self.assertLess(self.page.index(layer), self.page.index(scene))

    def test_every_set_file_once_between_layer_and_scene(self):
        rigs = build.RIGS.read_text(encoding='utf-8')
        layer = rigs[rigs.index(build.LAYER_START):]
        scene = (HERE / 'sheet.scene.js').read_text(encoding='utf-8')
        files = sorted(build.SETS_DIR.glob('*.js'))
        self.assertTrue(files)
        for f in files:
            src = f.read_text(encoding='utf-8')
            self.assertEqual(self.page.count(src), 1, f.name)
            self.assertLess(self.page.index(layer), self.page.index(src))
            self.assertLess(self.page.index(src), self.page.index(scene))

    def test_spec_placeholders_left_for_the_skill(self):
        self.assertEqual(self.page.count('__SPEC__'), 1)
        self.assertEqual(self.page.count('__DURATION__'), 1)
        self.assertNotIn(build.RIGS_SLOT, self.page)
        self.assertNotIn(build.SCENE_SLOT, self.page)


class Guard(unittest.TestCase):
    def test_edited_frozen_kit_stops_the_build(self):
        with tempfile.TemporaryDirectory() as d:
            rigs = Path(d) / 'rigs.js'
            rigs.write_text(build.RIGS.read_text(encoding='utf-8').replace('const D = Math.PI / 180', 'const D = Math.PI / 181', 1), encoding='utf-8')
            with self.assertRaises(SystemExit) as e:
                build.assemble(SHEET, rigs=rigs)
            self.assertIn('frozen STYLE KIT', str(e.exception))

    def test_spec_without_scene_is_refused(self):
        with tempfile.TemporaryDirectory() as d:
            spec = Path(d) / 'x.roblox.json'
            spec.write_text('{"out": "x.mp4"}', encoding='utf-8')
            with self.assertRaises(SystemExit) as e:
                build.assemble(spec)
            self.assertIn('"scene"', str(e.exception))


class SetSpecs(unittest.TestCase):
    def test_each_set_spec_names_its_own_file_and_output(self):
        self.assertTrue(SET_SPECS)
        for spec_path in SET_SPECS:
            spec, name = json.loads(spec_path.read_text(encoding='utf-8')), spec_path.name.removesuffix('.roblox.json')
            self.assertTrue(name.isidentifier(), f'{name}: Set names are JS identifiers, e.g. parking_lot')
            self.assertEqual(spec['set'], name, spec_path.name)
            self.assertEqual(spec['scene'], '../setsheet.scene.js', spec_path.name)
            self.assertEqual(spec['out'], f'../sheet/sets/{name}.mp4', spec_path.name)
            self.assertIn(f'SETS.{name} = ', (build.SETS_DIR / f'{name}.js').read_text(encoding='utf-8'))


class Faces(unittest.TestCase):
    def face(self, name):
        m = re.search(r'^\s*' + name + r': (\{.*?\})', build.RIGS.read_text(encoding='utf-8'), re.M)
        self.assertIsNotNone(m, name)
        return m.group(1)

    def test_series_faces_defined(self):
        for name in ('deadpan', 'smug', 'panicked', 'frozen', 'angry', 'squint', 'smirk', 'annoyed'):
            self.face(name)

    def test_panicked_is_not_scared(self):
        self.assertNotEqual(self.face('panicked'), self.face('scared'))


class Smoke(unittest.TestCase):
    def test_sheet_snaps_through_the_wrapper(self):
        snaps = HERE / 'sheet' / 'kevin-daniel.snaps'
        shutil.rmtree(snaps, ignore_errors=True)
        r = subprocess.run([sys.executable, str(HERE / 'build.py'), str(SHEET), '--snap', '0.3,2.9'], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        for t in ('0.3', '2.9'):
            self.assertEqual(len(list(snaps.glob(f'*-at-{t}s.png'))), 1)

    def test_placeholder_set_sheet_snaps_through_the_wrapper(self):
        snaps = HERE / 'sheet' / 'sets' / 'placeholder.snaps'
        shutil.rmtree(snaps, ignore_errors=True)
        r = subprocess.run([sys.executable, str(HERE / 'build.py'), str(build.SETS_DIR / 'placeholder.roblox.json'), '--snap', '1,7'], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        for t in ('1', '7'):
            self.assertEqual(len(list(snaps.glob(f'*-at-{t}s.png'))), 1)


if __name__ == '__main__':
    unittest.main()
