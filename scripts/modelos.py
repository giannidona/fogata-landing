"""Pasa los modelos de la app (USDZ) a la web (GLB sin comprimir; después modelos.mjs los achica).
Uso: python3 scripts/modelos.py <carpeta Models de la app> <salida>
Los degradés de la app son texturas de una columna: acá quedan como color por vértice y no hace falta ninguna textura,
salvo el pasto y las caras."""
import sys,json,struct,io,zipfile,os
import numpy as np
from PIL import Image
from pxr import Usd,UsdGeom,UsdShade,Gf
SRC,OUT=sys.argv[1],sys.argv[2]; os.makedirs(OUT,exist_ok=True)
lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
hexlin=lambda h:lin(np.array([(h>>16)&255,(h>>8)&255,h&255])/255)
PAL=[{},{"techo":0x4BA39B,"techo_b":0x35827C,"pared":0xFFF6E8,"madera":0xB47B4C,"acento":0xE79AB5},{"techo":0x7C8DC0,"techo_b":0x6071A3,"pared":0xF6DFB8,"madera":0x7A4E33,"acento":0xF08A4B}]
def leer(nombre,paleta=0):
    path=f'{SRC}/{nombre}.usdz'; st=Usd.Stage.Open(path); z=zipfile.ZipFile(path); tex={}
    for n in z.namelist():
        if n.startswith('textures/'): tex[os.path.basename(n)]=np.asarray(Image.open(io.BytesIO(z.read(n))).convert('RGB')).astype(float)/255
    up=np.eye(4)
    if UsdGeom.GetStageUpAxis(st)=='Z': up=np.array([[1,0,0,0],[0,0,1,0],[0,-1,0,0],[0,0,0,1.]])
    cache=UsdGeom.XformCache(); piezas=[]
    for p in st.Traverse():
        if not p.IsA(UsdGeom.Mesh): continue
        m=UsdGeom.Mesh(p); M=np.array(cache.GetLocalToWorldTransform(p)).T; M=up@M
        P=np.array(m.GetPointsAttr().Get(),float); cnt=np.array(m.GetFaceVertexCountsAttr().Get()); idx=np.array(m.GetFaceVertexIndicesAttr().Get())
        P=(np.c_[P,np.ones(len(P))]@M.T)[:,:3]
        N=np.array(m.GetNormalsAttr().Get(),float); ni=m.GetNormalsInterpolation()
        NM=np.linalg.inv(M[:3,:3]).T; N=N@NM.T; N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
        NC=N if ni=='faceVarying' else N[idx]
        api=UsdGeom.PrimvarsAPI(p); uv=None
        if api.HasPrimvar('st'):
            pv=api.GetPrimvar('st'); u=np.array(pv.ComputeFlattened(),float); uv=u if pv.GetInterpolation()=='faceVarying' else u[idx]
        mat=UsdShade.MaterialBindingAPI(p).ComputeBoundMaterial()[0]; mn=mat.GetPrim().GetName(); color=np.array([.8,.8,.8]); t=None
        for sh in Usd.PrimRange(mat.GetPrim()):
            s=UsdShade.Shader(sh)
            if s.GetIdAttr().Get()=='UsdPreviewSurface' and s.GetInput('diffuseColor').Get() is not None: color=np.array(s.GetInput('diffuseColor').Get())
            if s.GetIdAttr().Get()=='UsdUVTexture': t=os.path.basename(str(s.GetInput('file').Get().path))
        if mn in PAL[paleta]: color=hexlin(PAL[paleta][mn]); t=None
        grande=t in('pasto.jpg','cara_lumi.png','cara_tero.png')
        if t and not grande and uv is not None:
            T=tex[t]; h=len(T); y=np.clip((1-uv[:,1])*h-.5,0,h-1); a=np.floor(y).astype(int); b=np.minimum(a+1,h-1); f=(y-a)[:,None]; col=T[:,T.shape[1]//2]
            C=lin(col[a]*(1-f)+col[b]*f)
        else: C=np.repeat(np.clip(color,0,1)[None],len(idx),0) if not grande else np.ones((len(idx),3))
        # triángulos en abanico
        ini=np.r_[0,np.cumsum(cnt)[:-1]]; tri=[]
        for k in range(1,cnt.max()-1):
            s=ini[cnt>k+1]; tri.append(np.c_[s,s+k,s+k+1])
        tri=np.concatenate(tri)
        if np.linalg.det(M[:3,:3])<0 or m.GetOrientationAttr().Get()=='leftHanded': tri=tri[:,::-1]
        piezas.append(dict(n=p.GetParent().GetName() if nombre=='fogata_escena' else p.GetName(),mat=mn,P=P[idx],N=NC,C=C,uv=uv if grande else None,tex=t if grande else None,tri=tri))
    return piezas
def junta(ps,origen=(0,0,0)):
    o=np.array(origen,float); P=[];N=[];C=[];U=[];I=[];b=0; tiene=ps[0]['uv'] is not None
    for p in ps:
        P.append(p['P']-o);N.append(p['N']);C.append(p['C']);I.append(p['tri']+b);b+=len(p['P'])
        if tiene: U.append(p['uv'])
    P,N,C,I=np.concatenate(P),np.concatenate(N),np.concatenate(C),np.concatenate(I)
    q=[np.round(P,4),np.round(N,2),np.round(C,3)]+([np.round(np.concatenate(U),4)] if tiene else [])
    k=np.concatenate(q,1).round(4)+0.; _,a,inv=np.unique(np.ascontiguousarray(k).view(np.dtype((np.void,k.dtype.itemsize*k.shape[1]))).ravel(),return_index=True,return_inverse=True)
    I=inv.ravel()[I]; I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])]
    return P[a],N[a],C[a],(np.concatenate(U)[a] if tiene else None),I
def glb(path,nodos,extras={}):
    """nodos: [(nombre, piezas, origen)]"""
    B=b'';bv=[];ac=[];me=[];no=[]
    def add(arr,ct,ty,tgt,mm=False,norm=False):
        nonlocal B
        B+=b'\0'*(-len(B)%4); d=arr.tobytes(); bv.append(dict(buffer=0,byteOffset=len(B),byteLength=len(d),target=tgt)); B+=d
        a=dict(bufferView=len(bv)-1,componentType=ct,count=len(arr) if ty!='SCALAR' else arr.size,type=ty)
        if mm: a['min']=arr.min(0).tolist();a['max']=arr.max(0).tolist()
        if norm: a['normalized']=True
        ac.append(a); return len(ac)-1
    tot=0
    for n,ps,o in nodos:
        if not ps: print('vacío',n); continue
        P,N,C,U,I=junta(ps,o); tot+=len(I)
        at=dict(POSITION=add(P.astype('<f4'),5126,'VEC3',34962,True),NORMAL=add(N.astype('<f4'),5126,'VEC3',34962))
        if U is not None: at['TEXCOORD_0']=add(np.c_[U[:,0],1-U[:,1]].astype('<f4'),5126,'VEC2',34962)
        else: at['COLOR_0']=add(np.c_[np.round(np.clip(C,0,1)*65535),np.full(len(C),65535)].astype('<u2'),5123,'VEC4',34962,norm=True)
        me.append(dict(name=n,primitives=[dict(attributes=at,indices=add(I.astype('<u4').ravel(),5125,'SCALAR',34963))])); no.append(dict(name=n,mesh=len(me)-1,translation=[float(x) for x in o]))
    B+=b'\0'*(-len(B)%4)
    j=json.dumps(dict(asset=dict(version='2.0',extras=extras),scene=0,scenes=[dict(nodes=list(range(len(no))))],nodes=no,meshes=me,accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(B))])).encode(); j+=b' '*(-len(j)%4)
    open(path,'wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(B))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(B),0x004E4942)+B); print(os.path.basename(path),tot,'tri')
# --- escena
E=[p for p in leer('fogata_escena') if not p['n'].startswith(('Casa_','Laja_','Banco','Semilla_'))]
quita=lambda f:[E.pop(i) for i in sorted([i for i,p in enumerate(E) if f(p)],reverse=True)][::-1]
nod=[]; base=lambda ps:(lambda P:((P[:,0].min()+P[:,0].max())/2,P[:,1].min(),(P[:,2].min()+P[:,2].max())/2))(np.concatenate([p['P'] for p in ps]))
def grupo(n,f,o=None):
    ps=quita(f); nod.append((n,ps,(0,0,0) if o is None else (base(ps) if o=='base' else o)))
un,li=1.22,.185; H=np.array([.125,.575+li,-.01])*un; Q=np.array([.09,.25+li,-.01])*un; Y=np.array([0,-2.3,0]); inv=np.array([-1,1,1])
J=dict(cuerpo=Y,brazo_der=Y+H*inv,brazo_izq=Y+H,pierna_der=Y+Q*inv,pierna_izq=Y+Q)
for q in('Lumi','Tero'):
    for j,o in J.items():
        for m in sorted({p['n'].split('__')[2] for p in E if p['n'].startswith(f'Obrero_{q}__{j}__')}): grupo(f'obrero__{q}__{j}__{m}',lambda p:p['n']==f'Obrero_{q}__{j}__{m}',tuple(o))
    s=base([p for p in E if p['n'].startswith(q+'_')]); grupo(f'{q}_cara',lambda p:p['tex']==f'cara_{q.lower()}.png',s); grupo(f'{q}_sentado',lambda p:p['n'].startswith(q+'_'),s)
for n in sorted({p['n'] for p in E if p['n'].startswith('Llama_')}): grupo(n,lambda p:p['n']==n,'base')
grupo('suelo',lambda p:p['n']=='Pradera'); grupo('tierra',lambda p:p['n'].startswith(('Tierra','Enredadera_','Roca_flotante_')))
grupo('agua',lambda p:p['n'].startswith(('Cascada_','agua'))); grupo('luz',lambda p:p['n']=='luz'); grupo('brasas',lambda p:p['n']=='Brasas')
grupo('grande',lambda p:p['n'].startswith(('Arbol_','Roca_cascada','Piedra_ronda','Lena_','Mochila','Farol','Asiento_'))); grupo('lupinos',lambda p:p['n']=='Lupinos'); grupo('hojas',lambda p:p['n'] in('Plantas','Matas')); grupo('chico',lambda p:True)
glb(f'{OUT}/isla.glb',nod)
# --- edificios: archivo, paleta
B=[l.split(':') for l in sys.argv[3].split(',')] if len(sys.argv)>3 else []
BASE={"parcela_pasto","parcela_borde","sendero","pasto_osc","tierra","tierra_osc","agua","roca"};PARED={"pared","madera","madera_clara","piedra","piedra_osc","tronco","hierro","marco"}
for f,pal in B:
    ps=leer(f,int(pal)); A=np.concatenate([p['P'] for p in ps]); c=((A[:,0].min()+A[:,0].max())/2,0,(A[:,2].min()+A[:,2].max())/2); ext=max(np.ptp(A[:,0]),np.ptp(A[:,2])); k=min(.62,2.3*.92/ext)
    for p in ps: p['P']=(p['P']-c)*k
    g=dict(base=[],paredes=[],techo=[],detalles=[],noche=[])
    for p in ps: g['noche' if p['mat'] in('ventana','luz','brillo') else 'base' if p['n'] in BASE else 'paredes' if p['n'] in PARED else 'techo' if p['n'].startswith('techo') else 'detalles'].append(p)
    def org(n,ps):
        return (0,0,0) if n!='techo' or not ps else base(ps)
    glb(f'{OUT}/{f}.glb',[(n,x,org(n,x)) for n,x in g.items() if x])
z=zipfile.ZipFile(f'{SRC}/fogata_escena.usdz')
for t in('pasto.jpg','cara_lumi.png','cara_tero.png'): open(f'{OUT}/{t}','wb').write(z.read('textures/'+t))
