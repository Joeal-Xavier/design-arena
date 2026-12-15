import shutil, os, subprocess
root = os.getcwd()
dst = os.path.join(root, 'shots', '_ta')
if os.path.exists(dst):
    shutil.rmtree(dst)
os.makedirs(dst)
for f in ('style.css', 'app.js', 'i18n.js'):
    shutil.copy(f, dst)
shutil.copytree('img', os.path.join(dst, 'img'))
h = open('index.html', encoding='utf-8').read().replace("localStorage.getItem('noyyal-lang')", "'ta'")
open(os.path.join(dst, 'index.html'), 'w', encoding='utf-8').write(h)
print(subprocess.run(['node', '../../../tools/shot.mjs', dst, './shots/ta'], capture_output=True, text=True).stdout[-300:])
shutil.rmtree(dst)
