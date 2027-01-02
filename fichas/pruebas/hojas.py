# Revisión de hojas: se ejecuta antes de publicar cualquier cambio en Fichas JP2.
#   python3 fichas/pruebas/hojas.py
# Crea planificaciones mensuales (con color y formato del colegio), de unidad y anuales con datos inventados y avisa si:
# un título queda solo al final de la hoja, sobra media hoja en blanco, falta contenido o la app da un error.
# TÍTULO SOLO, FALTA, VACÍA o un error: no se publica. MEDIA HOJA EN BLANCO: se mira; con 3 OA largos en el formato del colegio es esperable.
import re,fitz,tempfile
import subprocess,time,json,base64,os,sys,contextlib
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
@contextlib.contextmanager
def app(port,w=393,h=852,clave=False,ruta='fichas/'):
    srv=subprocess.Popen(['python3','-m','http.server',str(port),'-d',R],stdout=-3,stderr=-3);time.sleep(1)
    try:
        with sync_playwright() as p:
            b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
            x=b.new_context(viewport={'width':w,'height':h},service_workers='block',locale='es-CL',timezone_id='America/Santiago',has_touch=True);g=x.new_page();g.E=[];g.D=[]
            g.on('pageerror',lambda e:g.E.append(str(e)[:300]+' @ '+str(getattr(e,'stack','') or '')[:200]))
            def dlg(d): g.D.append(d.message[:80]); d.accept('3' if d.type=='prompt' else None) if d.type=='prompt' else d.accept()
            g.on('dialog',dlg)
            x.route('**/*',lambda r:r.continue_() if 'localhost' in r.request.url else r.abort())
            g.goto(f'http://localhost:{port}/{ruta}');g.wait_for_timeout(2200)
            g.evaluate("()=>{const b=document.querySelector('#bvOk');if(b){let p=b;while(p.parentElement!==document.body)p=p.parentElement;p.remove()}window.ARCHS=[];if(window.entregarArchivo||typeof entregarArchivo!=='undefined')entregarArchivo=(b,n)=>{window.ARCHS.push([n,b])}}")
            yield g
            b.close()
    finally: srv.kill()
O=os.path.join(tempfile.gettempdir(),'hojas','');os.makedirs(O,exist_ok=True)
TIT=re.compile(r'^\s*(I{1,3}|IV|\d)?[\s.]*(INFORMACIÓN CURRICULAR|PLANIFICACIÓN MENSUAL$|REGISTRO PIE|REFLEXIÓN PEDAG|Mapa del año|Calendario del año|Cobertura de los|Objetivos de Aprendizaje$|Secuencia de la unidad|Evaluación de la unidad|Clase a clase|Clase \d+)')
def ver(b,horiz=True):
    d=fitz.open(stream=b);out=[]
    for i,p in enumerate(d):
        H=p.rect.height;L=[(l["bbox"],"".join(s["text"] for s in l["spans"])) for q in p.get_text("dict")["blocks"] for l in q.get("lines",[])]
        L=[x for x in L if x[1].strip() and x[0][1]>84 and x[0][3]<H-26]
        if not L: out.append(f'p{i+1} VACÍA');continue
        u=max(L,key=lambda x:x[0][3])
        if i<len(d)-1:
            if TIT.match(u[1].strip()) or re.search('INFORMACIÓN CURRICULAR|REGISTRO PIE|REFLEXIÓN PEDAG',u[1]): out.append(f'p{i+1} TÍTULO SOLO {u[1][:40]}')
            if u[0][3]<H*.5: out.append(f'p{i+1} MEDIA HOJA EN BLANCO ({u[0][3]/H:.2f}) {u[1][:30]}')
    return len(d),out
def correr(g,casos):
    mal=0;n=0
    for a in casos:
        r=g.evaluate(r'''async([asig,cid,nO,color,nI])=>{ajustes.colorMes=color;const d=await curriculo(asig).catch(()=>null),nv=d&&d.niveles[cid];if(!nv)return null;const K_=nv.oas.filter(o=>o.k==="conocimiento").slice(0,nO),A=nv.oas.filter(o=>o.k==="actitud").slice(0,3).map(o=>o.t),H=nv.oas.filter(o=>o.k==="habilidad").slice(0,4).map(o=>o.t);if(!K_.length)return null;
          const inds=K_.flatMap(o=>indsDeOA(asig,cid,o).slice(0,nI)),y="2027-03",S=semanasMes(y,{1:2,3:2},false).map(s=>({motivo:"",rec:"Balones, conos y petos",ev:"Lista de cotejo",clases:s.f.map(k=>({f:k.f,h:k.h,o:"Aplicar "+K_[0].t.slice(0,160).toLowerCase(),i:"Conocen el objetivo de la clase y recuerdan lo que saben con preguntas del docente.",d:"Trabajan en grupos de cuatro. "+K_[0].t.slice(0,300),c:"Comentan lo aprendido y responden una pregunta.",oa:[K_[0].c],inds:[]}))}));
          const p={id:"x",asig,curso:"c"+cid,mes:y,unidad:"unidad 1",co:"",oas:K_.map(o=>({c:o.c,t:o.t})),inds,habs:H.length?H:["Ejecutar habilidades motrices de locomoción","Aplicar habilidades de manipulación con implementos","Practicar normas de seguridad en el gimnasio"],acts:A,pie:[],ref:{l:"",d:"",a:""},sem:S};
          window.ESP=[...p.oas.map(o=>o.t),...p.inds,...p.habs,...p.acts];ARCHS.length=0;const hp=hacerPDF;await pdfPlanMes(p,"Docente de prueba");for(let i=0;i<60&&!ARCHS.length;i++)await new Promise(r=>setTimeout(r,50));if(!ARCHS.length)return "sin archivo";return await new Promise(k=>{const r=new FileReader();r.onload=()=>k(r.result.split(",")[1]);r.readAsDataURL(ARCHS[0][1])})}''',a)
        if not r or r=='sin archivo':
            if r: print('SIN ARCHIVO',a);mal+=1
            continue
        b=base64.b64decode(r);h,o=ver(b);n+=1;T=re.sub(r'\s+','',''.join(p.get_text() for p in fitz.open(stream=b)))
        if o is not None:
            falt=[x[:50] for x in g.evaluate('window.ESP') if re.sub(r'\s+','',x)[:11] not in T]
            if falt: o.append('FALTA '+str(len(falt))+' '+falt[0])
        if o or a==casos[0]: open(O+re.sub(r'\W','_',str(a))+'.pdf','wb').write(b)
        if o: mal+=1;print(a,h,o)
    print('mensuales',n,'con problemas',mal);return mal
if __name__=='__main__':
  with app(8961) as g:
    AS=g.evaluate("()=>ASIGNATURAS")
    correr(g,[["Educación Física y Salud","6",1,True,9]]+[[a,c,k,col,9] for a in AS for c in ("3","6") for k in (1,3) for col in (True,False)])
    LEE='''const lee=async()=>{for(let i=0;i<80&&!ARCHS.length;i++)await new Promise(r=>setTimeout(r,50));return await new Promise(k=>{const r=new FileReader();r.onload=()=>k(r.result.split(",")[1]);r.readAsDataURL(ARCHS[0][1])})};'''
    n=mal=0
    for a in g.evaluate("()=>ASIGNATURAS"):
        for c in (2,5,7):
            for q in ('anual','unidad'):
                r=g.evaluate('''async([asig,c,q])=>{'''+LEE+'''ARCHS.length=0;const cu=c+"° básico",O=await oasDe(asig,cu).catch(()=>[]);if(!O||!O.length)return null;
                 if(q==="anual"){await pdfAnualC({id:"a",t:1,tit:"x",asig,curso:cu,y:2027,hs:3,uni:repartirOA(O,4,2027)},O)}
                 else{const k=(i)=>({oa:[O[i%O.length].c],ind:["Aplican lo aprendido en situaciones nuevas."],obj:O[i%O.length].t.slice(0,220),ini:"Recuerdan lo que saben.",des:O[i%O.length].t+" "+O[(i+1)%O.length].t,cie:"Comentan lo aprendido.",rec:"Cuaderno",eva:"Lista de cotejo",dua:"Apoyo visual"});await pdfUnidadC({id:"u",t:1,asig,curso:cu,tit:"Unidad de prueba",oas:O.slice(0,6).map(o=>o.c),min:90,prop:"Lograr los objetivos",prev:"Lo del año anterior",voc:"palabras",act:"Respeto",clases:Array.from({length:8},(_,i)=>k(i)),eva:[{t:"Prueba",d:"Prueba escrita"}],desde:"",hasta:"",dias:[]},new Map(O.map(o=>[o.c,o.t])))}
                 return await lee()}''',[a,c,q])
                if not r: continue
                n+=1;h,o=ver(base64.b64decode(r))
                if o: mal+=1;print(a,c,q,h,o)
    print('anual y unidad',n,'con problemas',mal)
    # «Nombre:», «Curso:» y «Fecha:» parten al comienzo de su línea (salieron centrados y sin espacio para escribir: 2-1-2027)
    X={'guia':(40,375,487),'evaluacion':(40,278,390)}
    for pl,esp in X.items():
        r=g.evaluate('''async(pl)=>{const q={pregunta:"¿Cuál es correcta?",opciones:["uno","dos","tres","cuatro"],correcta:1},f={id:"rev",creada:1,actualizada:1,cfg:{plantilla:pl,asig:"Artes Visuales",curso:"4° básico",niveles:["esperado"],oas:[],tipos:[],pauta:true},data:{titulo:"Registro del proceso",objetivo:"Crear una obra.",oa:"OA 3",habilidades:[],niveles:[{nivel:"esperado",instrucciones:"Responde.",secciones:[{tipo:"seleccion",titulo:"Preguntas",items:[q,q]}]}]}};
          st.ficha=f;await cargarPdfmake();const b=await crearPDF([0]),a=new Uint8Array(await b.arrayBuffer());let s="";for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)}''',pl)
        w={t[4]:round(t[0]) for t in fitz.open(stream=base64.b64decode(r))[0].get_text('words')}
        ok=all(abs(w.get(k,-99)-e)<3 for k,e in zip(('Nombre:','Curso:','Fecha:'),esp)); print('nombre, curso y fecha',pl,'bien' if ok else 'FALTA: fuera de lugar '+str([w.get(k) for k in ('Nombre:','Curso:','Fecha:')]))
    print('errores de la app:',g.E)
