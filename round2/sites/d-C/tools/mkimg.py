import json, os
from PIL import Image, ImageOps, ImageEnhance
src = '/home/joeal/workspace/personal/design-arena/arena2/assets/d-history/'
out = '/home/joeal/workspace/personal/design-arena/arena2/runs/d/frontend-design/img/'
os.makedirs(out, exist_ok=True)
m = {'anzac-cove': '01-gallipoli-anzac-cove-1915', 'anzac-camp': '02-gallipoli-anzac-encampment-1915',
     'flers': '03-western-front-flers-trench-1916', 'signaller': '04-passchendaele-signaller-1917',
     'a7v': '05-western-front-a7v-tank-1918', 'stretcher': '06-passchendaele-stretcher-bearers',
     'm10': '07-italy-m10-tank-destroyer-1944', 'cassino': '08-cassino-sherman-tank-1944',
     'gun': '09-italy-6pdr-anti-tank-gun-1944', 'desert': '10-north-africa-nz-soldiers-storming',
     'green-island': '11-pacific-green-island-landing-1944', 'vietnam': '12-vietnam-2rar-nz-patrol-1967',
     'carillon': '13-wellington-carillon-dedication-1932', 'memorial-hall': '14-auckland-museum-memorial-hall'}
res = {}
for k, f in m.items():
    im = Image.open(src + f + '.jpg').convert('L')
    im = ImageOps.autocontrast(im, cutoff=1)
    im = ImageEnhance.Contrast(im).enhance(1.18)
    W, H = im.size
    ws = [w for w in (800, 1200, 1600) if w <= W] or [W]
    if W < 1600 and W > 800 and W not in ws:
        ws.append(W)
    for w in ws:
        h = round(H * w / W)
        im.resize((w, h), Image.LANCZOS).save(out + '%s-%d.jpg' % (k, w), quality=70, optimize=True, progressive=True)
    res[k] = [ws, W, H]
print(json.dumps(res))
