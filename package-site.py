from pathlib import Path
import shutil
p=Path(__file__).parent; d=p/'dist'
if d.exists(): shutil.rmtree(d)
d.mkdir(); shutil.copy(p/'index.html',d/'index.html');shutil.copytree(p/'src',d/'src')
for folder in ['fonts','tex','owner']:
 shutil.copytree(p/'public'/folder,d/'public'/folder)
for folder,files in {'media':['universe.jpg','universe.mp4'],'projects':['plate.jpg'],'fin':['fin.json']}.items():
 (d/'public'/folder).mkdir(parents=True,exist_ok=True)
 for file in files: shutil.copy(p/'public'/folder/file,d/'public'/folder/file)
