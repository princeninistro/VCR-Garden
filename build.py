from pathlib import Path
p=Path(__file__).parent
s=(p/'index.template.html').read_text()
for tag,f in [('ENGINE','engine.js'),('SCENE','scene.js'),('APP','app.js')]: s=s.replace('/*'+tag+'*/',(p/f).read_text())
(p/'VCR_Garden.html').write_text(s)
