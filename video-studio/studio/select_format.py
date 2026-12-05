#!/usr/bin/env python3
"""Alfastrix format selector (test phase).

Ranks the 10 library formats for a video brief and explains why. It is a decision aid for Gate 2,
not a replacement for creative judgement: the concept still goes to the client for selection.

    python3 select_format.py --topic "Why your website gets visitors but no enquiries" --objective myth-busting
    python3 select_format.py --topic "Local SEO for clinics in Indore" --objective local-discovery --has-location-data
    python3 select_format.py --list-objectives
    add --json for machine-readable output

Scoring (transparent on purpose):
  objective fit      weight 0-3 from the registry  x 10
  topic keywords     +3 per matching keyword, max +9
  2D preference      3D formats -4 unless the objective is spatial (CLAUDE.md principle 3)
  evidence gates     missing hard evidence -> -25 and a BLOCKER; soft gaps -> a WARNING (label as illustrative)
"""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REGISTRY = ROOT / 'format-library' / 'formats.registry.json'
SPATIAL_OBJECTIVES = {'system-architecture', 'local-discovery', 'announce-launch'}
THREE_D = {'3d-exploded-view', '3d-map-animation', '3d-product-animation'}

# requirement -> (cli flag attribute, hard blocker?, message when missing)
EVIDENCE = {
    'verified_data': ('has_verified_data', True,
                      'No verified dataset supplied. Ask for numbers with source, date and definitions, or switch to a non-numeric concept diagram.'),
    'verified_location_data_or_illustrative_label': ('has_location_data', False,
                      'No verified location data. The map must be a clearly labelled ILLUSTRATIVE schematic: no real streets, distances or rankings.'),
    'evidence_status_declared': ('has_case_evidence', False,
                      'No client evidence. Present as a labelled HYPOTHETICAL demonstration; never show invented results.'),
    'product_or_logo_asset_or_abstract_metaphor': ('has_product_asset', False,
                      'No product/logo asset. Use an original abstract object; never redraw the logo.'),
    'licensed_or_original_imagery': ('has_licensed_imagery', False,
                      'No licensed imagery. Build the collage from original vector shapes and type only.'),
    'ui_reference_or_permission_for_illustrative_mockup': ('has_ui_reference', False,
                      'No real UI supplied. Build a labelled conceptual mock-up; do not imitate a real platform UI.'),
    'voiceover_plan': ('has_voiceover', False,
                      'No voice-over yet. Character engines need a recording or approved synthetic voice (upstream --voice setup).'),
}


def load():
    return json.loads(REGISTRY.read_text())


def score(fmt, topic, objective, flags):
    reasons, warnings, blockers = [], [], []
    s = 0
    w = fmt['objectives'].get(objective, 0)
    s += w * 10
    if w:
        reasons.append(f'objective "{objective}" fit {w}/3')
    t = topic.lower()
    hits = [k for k in fmt['keywords'] if re.search(r'(?<![a-z])' + re.escape(k) + r'(?![a-z])', t)]
    if hits:
        s += min(9, 3 * len(hits))
        reasons.append('topic mentions ' + ', '.join(f'"{h}"' for h in hits[:4]))
    if fmt['id'] in THREE_D and objective not in SPATIAL_OBJECTIVES:
        s -= 4
        warnings.append('3D only when it explains something 2D cannot (CLAUDE.md principle 3)')
    for req in fmt['requires']:
        if req not in EVIDENCE:
            warnings.append(f'requires: {req.replace("_", " ")}')
            continue
        attr, hard, msg = EVIDENCE[req]
        if not getattr(flags, attr):
            if hard:
                s -= 25
                blockers.append(msg)
            else:
                warnings.append(msg)
    st = fmt['status']
    if st['template'] != 'tested':
        warnings.append(f'build status: {st["template"]}' + (f' / upstream {fmt["route"]["upstream_skill"]} untested here' if fmt['route'].get('upstream_skill') else '')
                        + ' -> needs a template build and proof render before production')
    return {'id': fmt['id'], 'name': fmt['name'], 'score': s, 'reasons': reasons, 'warnings': warnings,
            'blockers': blockers, 'route': fmt['route']['engine'], 'upstream_skill': fmt['route'].get('upstream_skill'),
            'template_status': st['template'], 'guide': f'format-library/{fmt["folder"]}/FORMAT.md',
            'pairs_well_with': fmt['pairs_well_with']}


def main():
    reg = load()
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('--topic', default='')
    p.add_argument('--objective', choices=sorted(reg['objectives']))
    p.add_argument('--audience', default='Indian small and medium business owners')
    for attr in sorted({v[0] for v in EVIDENCE.values()}):
        p.add_argument('--' + attr.replace('_', '-'), dest=attr, action='store_true')
    p.add_argument('--top', type=int, default=3)
    p.add_argument('--json', action='store_true')
    p.add_argument('--list-objectives', action='store_true')
    a = p.parse_args()

    if a.list_objectives:
        for k, v in reg['objectives'].items():
            print(f'{k:22} {v}')
        return
    if not a.topic or not a.objective:
        p.error('--topic and --objective are required (see --list-objectives)')

    ranked = sorted((score(f, a.topic, a.objective, a) for f in reg['formats']), key=lambda r: -r['score'])
    primary = next((r for r in ranked if not r['blockers']), ranked[0])
    secondary = next((r for r in ranked if r['id'] in primary['pairs_well_with'] and r['score'] > 0 and not r['blockers']), None)
    result = {'brief': {'topic': a.topic, 'objective': a.objective, 'audience': a.audience},
              'primary': primary, 'optional_secondary': secondary, 'ranking': ranked[:a.top],
              'reminder': 'Decision aid only. Present 2-3 concepts at Gate 2 and wait for client selection.'}
    if a.json:
        print(json.dumps(result, indent=2, ensure_ascii=False))
        return

    print(f'\nBrief: {a.topic}\nObjective: {a.objective} ({reg["objectives"][a.objective]})\n')
    for i, r in enumerate(ranked[:a.top], 1):
        tag = '  <- recommended primary' if r is primary else ''
        print(f'{i}. {r["name"]}  [score {r["score"]}]  template: {r["template_status"]}{tag}')
        print(f'   route: {r["route"]}')
        for x in r['reasons']:
            print(f'   + {x}')
        for x in r['blockers']:
            print(f'   BLOCKER: {x}')
        for x in r['warnings']:
            print(f'   ! {x}')
        print(f'   guide: {r["guide"]}\n')
    if ranked[0]['blockers']:
        print(f'Note: the best objective fit ({ranked[0]["name"]}) is blocked. Resolve the blocker before considering the fallback.')
    if primary['score'] <= 0:
        print('Note: no format is a strong match. Revisit the objective or the topic before Gate 2.')
    if secondary:
        print(f'Optional secondary: {secondary["name"]} (only if the storyboard needs it)')
    print(result['reminder'])


if __name__ == '__main__':
    sys.exit(main())
