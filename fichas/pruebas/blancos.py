# Espacio en blanco de las pruebas: se ejecuta antes de publicar cambios en el orden, el tamaño o el PDF de las pruebas.
#   python3 fichas/pruebas/blancos.py
# Crea pruebas con las preguntas guardadas, arma el PDF y avisa si una hoja que no es la última queda con más del 45 % vacío.
# En el ensayo de Lectura es esperable: cada lectura va entera en su hoja, como en el cuadernillo real.
import base64,fitz,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from hojas import app
def vacio(b):
    o=[]
    for p in fitz.open(stream=b):
        t=p.get_text();H=p.rect.height
        if 'PAUTA' in t: break
        if 'Ensayo tipo SIMCE' in t or ('Hoja de respuestas' in t and 'Puntaje' not in t): continue
        y=[x[3] for x in p.get_text('blocks') if x[4].strip() and x[1]>84 and x[3]<H-20]+[i['bbox'][3] for i in p.get_image_info() if i['bbox'][1]>84]
        o.append(round((H-40-max(y))/(H-132),2) if y else 1)
    return o[:-1]
if __name__=='__main__':
  with app(8963) as g:
    mal=n=0
    for v in range(3):
        for pl,cu in [('evaluacion',c) for c in ('1°','3°','5°','7°')]+[('ensayo','4°'),('ensayo','6°')]:
            for a in (['Matemática','Lenguaje y Comunicación'] if pl=='ensayo' else g.evaluate('()=>ASIGNATURAS')):
                r=g.evaluate('''async([pl,a,c])=>{const k=fichas.length,cfg={origen:"cero",plantilla:pl,tipos:[],asig:a,curso:c+" básico",tema:"",cant:"normal",tiempo:"45 min",niveles:["esperado"],pauta:true,oas:[],simce:true};
                  await BANCO.cargar(a).catch(()=>{});const m=planMat(cfg);if(!m||!m.solo)return null;await crearFicha(cfg);if(fichas.length===k)return null;await cargarPdfmake();const b=await crearPDF([0]);return await new Promise(o=>{const r=new FileReader();r.onload=()=>o(r.result.split(",")[1]);r.readAsDataURL(b)})}''',[pl,a,cu])
                if not r: continue
                n+=1;x=vacio(base64.b64decode(r))
                if x and max(x)>.45 and not(pl=='ensayo' and a[0]=='L'): mal+=1;print(pl,a,cu,x)
    print('pruebas',n,'con más de 45 % vacío',mal,'errores',g.E)
