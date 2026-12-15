#!/usr/bin/env python3
"""Expands {{img NN | sizes | class | extra attrs}} macros in src/index.tpl.html -> index.html."""
import re, sys
from PIL import Image
ALT = {
 '01': 'A physiotherapist gently bending a patient\'s knee on a treatment couch',
 '02': 'A therapist guiding a patient\'s shoulder during a treatment session',
 '03': 'A carer helping an elderly woman who uses a walker',
 '04': 'A physiotherapist guiding a woman through light dumbbell exercises',
 '05': 'Hands working on the upper back and shoulder in a treatment',
 '06': 'Two elderly women holding hands with a younger woman, smiling',
 '07': 'A bright treatment room with a couch and a large window',
 '08': 'Rehab equipment hung neatly on a wooden wall',
 '09': 'A clinician speaking with a young patient at parallel bars',
 '10': 'Portrait of a man in a white coat with a stethoscope (illustrative stock photo)',
 '11': 'Portrait of a woman in a white coat with a stethoscope (illustrative stock photo)',
 '12': 'Two young footballers, one tending the other\'s ankle',
 '13': 'A seated group class exercising with coloured resistance bands',
 '14': 'A therapist fitting a blue ankle brace on a seated patient',
}
src = open('src/index.tpl.html', encoding='utf-8').read()
def rep(m):
    parts = [p.strip() for p in m.group(1).split('|')]
    n = parts[0]; sizes = parts[1] if len(parts) > 1 else '100vw'
    cls = parts[2] if len(parts) > 2 else ''
    extra = parts[3] if len(parts) > 3 else 'loading="lazy" decoding="async"'
    w, h = Image.open(f'img/p{n}-1600.jpg').size
    ss = ', '.join(f'img/p{n}-{x}.jpg {x}w' for x in (800, 1200, 1600))
    c = f' class="{cls}"' if cls else ''
    return (f'<img{c} src="img/p{n}-1200.jpg" srcset="{ss}" sizes="{sizes}" width="{w}" height="{h}" '
            f'alt="{ALT[n]}" data-i18n-alt="alt{n}" {extra}>')
out = re.sub(r'\{\{img ([^}]*)\}\}', rep, src)
open('index.html', 'w', encoding='utf-8').write(out)
print('ok', len(out))
