import shutil, os, subprocess
root = os.getcwd()
dst = os.path.join(root, 'shots', '_bt')
if os.path.exists(dst):
    shutil.rmtree(dst)
os.makedirs(dst)
for f in ('index.html', 'style.css', 'app.js', 'i18n.js'):
    shutil.copy(f, dst)
shutil.copytree('img', os.path.join(dst, 'img'))
open(os.path.join(dst, 'style.css'), 'a').write('\n.hero,.marq,.services,.visit,.team{display:none!important}\n')
print(subprocess.run(['node', '../../../tools/shot.mjs', dst, './shots/bottom'], capture_output=True, text=True).stdout[-400:])
shutil.rmtree(dst)
