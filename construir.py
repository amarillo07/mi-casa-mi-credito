import base64,io
from fontTools.ttLib import TTFont
P='fuente/lib/urbanist-latin-%d-normal.%s'
def ttf(w):
    f=TTFont(P%(w,'woff'));f.flavor=None;b=io.BytesIO();f.save(b);return base64.b64encode(b.getvalue()).decode()
css=''.join("@font-face{font-family:Urbanist;font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2')}"%(r,base64.b64encode(open(P%(w,'woff2'),'rb').read()).decode()) for w,r in((500,'400 500'),(700,'600 800')))
R=lambda p:open(p,encoding='utf8').read()
app='{\n'+R('fuente/data.js')+R('fuente/engine.js')+'const F500="%s",F700="%s";\n'%(ttf(500),ttf(700))+R('fuente/pdf.js')+R('fuente/ui.js')+'\n}'
js=R('fuente/lib/jspdf.umd.min.js').replace('//# sourceMappingURL=jspdf.umd.min.js.map','').replace('</script','<\\/script')
h=R('fuente/index.html').replace('/*FONTS*/',css).replace('/*JSPDF*/',js).replace('/*APP*/',app)
import hashlib
open('index.html','w',encoding='utf8').write(h)
fijos=b''.join(open(f,'rb').read() for f in('manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'))
sw=R('fuente/sw.js');v=hashlib.sha256(h.encode()+fijos+sw.encode()).hexdigest()[:10]
open('sw.js','w').write(sw.replace('__VERSION__',v));print(len(h)//1024,'KB, versión',v)
