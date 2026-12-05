#!/usr/bin/env python3
"""Alfastrix project scaffolding and approval-gate tracking (test phase).

    python3 project.py new <slug> --format kinetic-typography [--topic "..."]
    python3 project.py status <slug>
    python3 project.py approve <slug> <gate> --by "Name" [--note "..."]
    python3 project.py reopen <slug> <gate> --reason "..."

Gates: gate1_brief, gate2_concept, gate3_script_storyboard, gate4_build_proof, gate5_qa
Record an approval ONLY after the client/approver has explicitly approved in writing.
render.mjs --final refuses to run until gates 1-3 are approved and a passing proof exists.
Approving a gate requires every earlier gate to be approved first.
"""
import argparse
import datetime as dt
import json
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROJECTS = ROOT / 'projects'
REGISTRY = ROOT / 'format-library' / 'formats.registry.json'
GATES = ['gate1_brief', 'gate2_concept', 'gate3_script_storyboard', 'gate4_build_proof', 'gate5_qa']
GATE_FILES = {'gate1_brief': ['brief.md'], 'gate2_concept': ['concept.md'],
              'gate3_script_storyboard': ['script.md', 'storyboard.md', 'claims-check.md'],
              'gate4_build_proof': ['render-spec.json'], 'gate5_qa': ['qa.md']}

DOCS = {
    'brief.md': """# Brief — {slug}

| Field | Value |
|---|---|
| Topic | {topic} |
| Audience | |
| Platform | Instagram Reels / YouTube Shorts (9:16, 1080 x 1920, 30 fps) |
| Objective | |
| Duration | 20-45 s |
| Language | Indian English |
| CTA | |
| Source material / evidence | |
| Available assets (logo, screenshots, footage, voice-over) | |
| Must include | |
| Must avoid | |

Selected format (provisional): **{format_name}** — guide: `format-library/{folder}/FORMAT.md`
Selector output: paste `python3 studio/select_format.py ...` result here.
""",
    'concept.md': """# Concepts — {slug}

Present 2-3 distinct concepts. Wait for the client to select one (Gate 2).

## Concept A
- Core idea / visual metaphor:
- First 2-second hook:
- Format (library) and engine:
- Beats (5-7):
- Why it is distinct:

## Concept B

## Concept C

**Selected:** _pending_
""",
    'script.md': "# Script — {slug}\n\n| # | Time | Voice-over | On-screen copy |\n|---|---|---|---|\n| 1 | 0.0-2.0 | | |\n",
    'storyboard.md': "# Storyboard — {slug}\n\n| # | Time | Visual action | On-screen copy | Transition | Sound |\n|---|---|---|---|---|---|\n| 1 | 0.0-2.0 | | | | |\n",
    'claims-check.md': "# Claims check — {slug}\n\n| Claim (exact wording) | Type (fact / opinion / illustrative) | Evidence / source | Status |\n|---|---|---|---|\n",
    'qa.md': """# QA — {slug}

Fill in by inspecting the contact sheet AND the video. Automated checks live in `renders/*.report.json`.

| Check | Result | Notes |
|---|---|---|
| One clear message | | |
| Hook readable in first 2 s | | |
| Spelling / copy matches approved script | | |
| Claims match claims-check.md | | |
| Palette used with restraint, contrast OK | | |
| Typography legible on a phone | | |
| Logo correct and unaltered | | |
| Key content inside safe area (contact sheet) | | |
| Timing / reading time per beat | | |
| Audio clear, no clipping | | |
| 1080 x 1920, 30 fps, H.264 (report.json) | | |
| Plays start to end | | |
""",
}


def now():
    return dt.datetime.now().astimezone().isoformat(timespec='seconds')


def load_registry():
    return json.loads(REGISTRY.read_text())


def pdir(slug):
    d = PROJECTS / slug
    if not d.exists():
        sys.exit(f'no project at {d}')
    return d


def read_approvals(d):
    return json.loads((d / 'approvals.json').read_text())


def write_approvals(d, a):
    (d / 'approvals.json').write_text(json.dumps(a, indent=2))


def cmd_new(a):
    reg = load_registry()
    fmt = next((f for f in reg['formats'] if f['id'] == a.format), None)
    if not fmt:
        sys.exit(f'unknown format {a.format}. Known: {", ".join(f["id"] for f in reg["formats"])}')
    d = PROJECTS / a.slug
    if d.exists():
        sys.exit(f'{d} already exists; refusing to overwrite')
    (d / 'assets').mkdir(parents=True)
    (d / 'renders').mkdir()
    ctx = dict(slug=a.slug, topic=a.topic or '', format_name=fmt['name'], folder=fmt['folder'])
    for name, body in DOCS.items():
        (d / name).write_text(body.format(**ctx))
    shutil.copy(ROOT / 'format-library' / fmt['folder'] / 'scene-spec.template.json', d / 'scene-spec.json')
    example = ROOT / 'templates' / fmt['id'] / 'spec.example.json'
    if example.exists():
        spec = json.loads(example.read_text())
        spec['name'] = a.slug
        (d / 'render-spec.json').write_text(json.dumps(spec, indent=2, ensure_ascii=False))
    (d / 'assets' / 'PROVENANCE.md').write_text('# Asset provenance\n\n| File | Source | Licence / permission | Notes |\n|---|---|---|---|\n')
    approvals = {g: {'approved': False, 'by': None, 'at': None, 'note': None} for g in GATES}
    approvals['_meta'] = {'format_id': fmt['id'], 'created_at': now(), 'template_status_at_creation': fmt['status']['template']}
    write_approvals(d, approvals)
    print(f'created {d.relative_to(ROOT)}')
    if fmt['status']['template'] != 'tested':
        print(f'warning: {fmt["name"]} has no tested template yet ({fmt["status"]["template"]}). Build and proof it before Gate 4.')


def cmd_status(a):
    d = pdir(a.slug)
    ap = read_approvals(d)
    print(f'{a.slug}  format={ap["_meta"]["format_id"]}')
    for g in GATES:
        e = ap[g]
        files = ', '.join(f + ('' if (d / f).exists() else ' (missing)') for f in GATE_FILES[g])
        print(f'  [{"x" if e["approved"] else " "}] {g:26} {("by " + e["by"] + " at " + e["at"]) if e["approved"] else "pending":45} {files}')
    renders = sorted((d / 'renders').glob('*.report.json'))
    for r in renders:
        j = json.loads(r.read_text())
        print(f'  render: {j["output"]}  {"PASS" if j["verification"]["pass"] else "FAIL"}')


def cmd_approve(a):
    d = pdir(a.slug)
    ap = read_approvals(d)
    if a.gate not in GATES:
        sys.exit(f'gate must be one of {GATES}')
    i = GATES.index(a.gate)
    for g in GATES[:i]:
        if not ap[g]['approved']:
            sys.exit(f'cannot approve {a.gate}: {g} is not approved yet')
    missing = [f for f in GATE_FILES[a.gate] if not (d / f).exists()]
    if missing:
        sys.exit(f'cannot approve {a.gate}: missing {", ".join(missing)}')
    if a.gate == 'gate4_build_proof' and not any((d / 'renders').glob('*.proof.report.json')):
        sys.exit('cannot approve gate4_build_proof: no proof render report found')
    if a.gate == 'gate5_qa' and not any((d / 'renders').glob('*.final.report.json')):
        sys.exit('cannot approve gate5_qa: no final render report found')
    ap[a.gate] = {'approved': True, 'by': a.by, 'at': now(), 'note': a.note}
    write_approvals(d, ap)
    print(f'{a.gate} approved by {a.by}')


def cmd_reopen(a):
    d = pdir(a.slug)
    ap = read_approvals(d)
    i = GATES.index(a.gate)
    for g in GATES[i:]:  # reopening a gate invalidates every later approval
        ap[g] = {'approved': False, 'by': None, 'at': None, 'note': f'reopened: {a.reason}' if g == a.gate else 'reset by earlier reopen'}
    write_approvals(d, ap)
    print(f'reopened {a.gate} and every later gate')


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = p.add_subparsers(dest='cmd', required=True)
    n = sp.add_parser('new'); n.add_argument('slug'); n.add_argument('--format', required=True); n.add_argument('--topic')
    s = sp.add_parser('status'); s.add_argument('slug')
    ap = sp.add_parser('approve'); ap.add_argument('slug'); ap.add_argument('gate'); ap.add_argument('--by', required=True); ap.add_argument('--note')
    r = sp.add_parser('reopen'); r.add_argument('slug'); r.add_argument('gate', choices=GATES); r.add_argument('--reason', required=True)
    a = p.parse_args()
    {'new': cmd_new, 'status': cmd_status, 'approve': cmd_approve, 'reopen': cmd_reopen}[a.cmd](a)


if __name__ == '__main__':
    main()
