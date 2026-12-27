import * as T from './three.js'
const scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,4,-4,.1,100),pump=new T.Group(),pi=Math.PI
scene.add(pump);cam.position.set(0,3,14);cam.lookAt(0,0,0)
const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{failIfMajorPerformanceCaveat:true,antialias:true,alpha:true}),r=gl?new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}):null
view.append(canvas)
const yellow=0xf9a409,dark=0x242a2e,iron=0x596167,steel=0xaab1b6,black=0x0b1012,bronze=0xc58642
function group(){let g=new T.Group();pump.add(g);return g}
const shell=group(),lid=group(),bolts=group(),wheel=group(),shaft=group(),rear=group()
const outlet=group(),inlet=group(),foot=group(),seal=group(),bearing=group(),coupling=group()
const noise=new Uint8Array(256*256)
for(let i=0;i<noise.length;i++)noise[i]=Math.random()*255
const paint=new T.DataTexture(noise,256,256,T.RedFormat)
paint.wrapS=paint.wrapT=T.RepeatWrapping;paint.repeat.set(4,2);paint.needsUpdate=true
function part(g,geo,c,x=0,y=0,z=0){let m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,metalness:c===yellow?.32:.74,roughness:c===yellow?.38:.26,side:T.DoubleSide}));if(c===yellow){m.material.bumpMap=paint;m.material.bumpScale=.005}g.add(m);m.position.set(x,y,z);return m}
function disk(g,c,r,h,z,x=0,y=0,n=64){let m=part(g,new T.CylinderGeometry(r,r,h,n),c,x,y,z);m.rotation.x=pi/2;return m}
function ring(g,c,r,t,z,x=0,y=0){return part(g,new T.TorusGeometry(r,t,t<.012?4:8,r<.26?24:r<.7?44:64),c,x,y,z)}
function box(g,c,w,h,d,x,y,z){return part(g,new T.BoxGeometry(w,h,d),c,x,y,z)}
function radial(n,r,fn){for(let i=0;i<n;i++){let a=2*pi*i/n;fn(Math.cos(a)*r,Math.sin(a)*r,a)}}
function tube(g,c,profile){let m=part(g,new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),72),c);m.rotation.x=pi/2;return m}
tube(shell,yellow,[[.32,-.68],[1.32,-.68],[1.57,-.55],[1.73,-.31],[1.77,0],[1.7,.29],[1.55,.48],[1.32,.48],[1.31,-.31],[.32,-.31]])
disk(shell,dark,1.32,.04,-.29);ring(shell,yellow,1.61,.1,.34);ring(shell,iron,1.39,.06,.48)

function flange(g,R,r,holes,orbit,hole,z,depth){
 let shape=new T.Shape();shape.absarc(0,0,R,0,2*pi,false)
 function cut(x,y,v){let p=new T.Path();p.absarc(x,y,v,0,2*pi,true);shape.holes.push(p)}
 cut(0,0,r);radial(holes,orbit,(x,y)=>cut(x,y,hole))
 return part(g,new T.ExtrudeGeometry(shape,{depth,curveSegments:14,bevelSize:.009,bevelThickness:.009,bevelSegments:2}),yellow,0,0,z)
}
outlet.position.x=-1.18;outlet.rotation.x=-pi/2
tube(outlet,yellow,[[.54,.93],[.5,1.47],[.5,2.06],[.58,2.15],[.4,2.15],[.4,1]])
flange(outlet,.75,.4,8,.587,.074,2.13,.155)
tube(outlet,steel,[[.4,2.28],[.51,2.28],[.51,2.33],[.4,2.33],[.4,2.28]])
tube(outlet,dark,[[.395,.86],[.395,2.325]])
ring(outlet,yellow,.51,.038,1.96)
disk(outlet,black,.405,.025,1.26)
tube(lid,yellow,[[.48,.5],[1.62,.5],[1.64,.67],[1.59,.73],[1.33,.73],[1.28,.83],[.86,.95],[.65,1.18],[.63,1.65],[.45,1.65],[.45,.5]])
ring(lid,yellow,1.24,.054,.84);ring(lid,dark,1.59,.026,.49)
flange(inlet,.94,.452,8,.799,.078,1.55,.23)
tube(inlet,steel,[[.46,1.78],[.68,1.78],[.68,1.84],[.46,1.84],[.46,1.78]])
tube(inlet,black,[[.439,.5],[.439,1.84],[.46,1.84]])
for(let j=0;j<5;j++)ring(inlet,iron,.5+j*.036,.006,1.842)
radial(12,1.47,(x,y,a)=>{disk(lid,black,.082,.02,.73,x,y,12);disk(bolts,iron,.059,.46,.565,x,y,12);disk(bolts,steel,.126,.033,.759,x,y,24);disk(bolts,dark,.107,.115,.83,x,y,6);disk(bolts,iron,.089,.008,.89,x,y,6);disk(bolts,black,.045,.009,.896,x,y,6)
let m=box(lid,yellow,.62,.075,.19,.961*Math.cos(a+.26),.961*Math.sin(a+.26),.959);m.rotation.z=a+.26})
disk(wheel,bronze,1.23,.105,-.16);ring(wheel,steel,1.2,.035,-.1)
radial(7,0,(_,__,a)=>{let s=new T.Shape();s.moveTo(.22,0);s.quadraticCurveTo(.8,.12,.97,.73);s.lineTo(.89,.8);s.quadraticCurveTo(.75,.24,.22,.12);s.closePath();let m=part(wheel,new T.ExtrudeGeometry(s,{depth:.39,bevelThickness:.016,bevelSize:.016,bevelSegments:2}),bronze,0,0,-.1);m.rotation.z=a})
disk(wheel,bronze,.34,.51,.14);disk(wheel,steel,.244,.09,.424,0,0,6);disk(shaft,steel,.178,4.35,-1.87)
for(let [z,w,h,c] of [[-.8,.94,.24,dark],[-1.03,.78,.3,yellow],[-1.77,.65,1.35,dark],[-2.52,.81,.22,yellow],[-2.7,.51,.17,iron]])disk(rear,c,w,h,z)
for(let i=0;i<10;i++)ring(rear,iron,.668,.038,-1.22-i*.128)
for(let x of [-1,1]){box(foot,yellow,.49,.78,.86,x,-1.43,0);box(foot,dark,.8,.17,1.19,x,-1.88,0);for(let z of [-.46,.46])part(foot,new T.CylinderGeometry(.085,.085,.125,6),steel,x*1.27,-1.755,z)}
box(rear,dark,.83,1.3,.56,0,-1.2,-2.12);box(rear,iron,1.45,.17,1,0,-1.88,-2.12)

// Interlocking seal, exposed ball race, splined drive coupling and locking hardware.
function annulus(g,c,r,inner,z,d){
tube(g,c,[[inner,z],[r-.018,z],[r,z+.016],[r,z+d-.016],[r-.018,z+d],[inner,z+d],[inner,z]])}
annulus(seal,steel,.53,.19,-.26,.14)
annulus(seal,dark,.38,.2,-.12,.085)
ring(seal,bronze,.427,.022,-.114)
annulus(bearing,steel,.704,.57,-.752,.19)
annulus(bearing,steel,.338,.185,-.76,.2)
annulus(bearing,bronze,.554,.35,-.73,.048)
radial(12,.454,(x,y)=>part(bearing,new T.SphereGeometry(.112,14,10),steel,x,y,-.623))
annulus(coupling,iron,.393,.18,-3.37,.62)
annulus(coupling,steel,.54,.18,-3.26,.18)
radial(8,.446,(x,y)=>disk(coupling,dark,.057,.05,-3.064,x,y,6))
box(coupling,steel,.1,.055,.49,0,.18,-3.58)
for(let i=0;i<5;i++)ring(shaft,iron,.181,.009,-3.84-.037*i)
for(let i=0;i<4;i++)ring(rear,steel,.78,.019,-1.115+i*.055)
radial(8,.84,(x,y)=>{disk(rear,steel,.067,.096,-.674,x,y,6);disk(rear,iron,.041,.008,-.624,x,y,6)})
for(let x of [-1,1]){
 box(foot,iron,.87,.087,1.22,x,-1.998,0)
 box(foot,yellow,.105,.71,1.01,x,-1.49,0)
}
for(let z of [-1.41,-2.35]){
 part(rear,new T.CylinderGeometry(.104,.105,.17,6),bronze,0,.75,z)
 part(rear,new T.CylinderGeometry(.062,.075,.088,16),steel,0,.87,z)
}
radial(12,1.47,(x,y)=>{
 let t=[];for(let i=0;i<=72;i++)t.push(new T.Vector3(x+.06*Math.cos(i*.7854),y+.06*Math.sin(i*.7854),.35+i*.0047))
 part(bolts,new T.TubeGeometry(new T.CatmullRomCurve3(t),72,.008,4,false),steel)
})
ring(shell,iron,1.31,.025,.45);ring(shell,dark,1.49,.022,.482)
ring(lid,yellow,.647,.038,1.34)
annulus(wheel,steel,.345,.239,.375,.052)
scene.add(new T.HemisphereLight(0xffffff,0x73747c,1.15))
for(let [x,y,z,k,c] of [[-5,8,4,3,0xfff5df],[5,3,-5,4,0xd8e8ff],[2,-3,1,.45,0xffd79a]]){let l=new T.DirectionalLight(c,k);l.position.set(x,y,z);scene.add(l)}
if(r){
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
const key=scene.children.find(o=>o.isDirectionalLight)
key.castShadow=true;key.shadow.mapSize.set(768,768)
Object.assign(key.shadow.camera,{left:-7,right:7,top:5,bottom:-5,near:.1,far:22});key.shadow.camera.updateProjectionMatrix()
key.shadow.normalBias=.014;key.shadow.bias=-.00025
let env=document.createElement('canvas');env.width=512;env.height=256;let ctx=env.getContext('2d');ctx.fillStyle='#303236';ctx.fillRect(0,0,512,256);for(let [x,y,w,h] of [[0,25,512,40],[45,65,33,94],[225,70,95,58],[392,50,9,148],[0,180,512,10]]){ctx.fillStyle='#fff';ctx.fillRect(x,y,w,h)}let t=new T.CanvasTexture(env);t.mapping=T.EquirectangularReflectionMapping;scene.environment=t}
const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
const items=[
 [bolts,'Baut','Baut flensa','Mengikat tutup ke rumah pompa. Susunannya melingkar agar tekanan pada sambungan tersebar merata.',[.735,1.273,.89]],
 [inlet,'Isap','Flensa isap','Titik sambungan pipa masuk. Air mengalir melalui lubang tengah menuju mata impeller.',[-.74,-.31,1.78]],
 [lid,'Tutup','Tutup depan','Menutup ruang impeller dan membentuk saluran masuk. Sirip di bagian luar memperkuat tutup cor.',[0,1.35,.69]],
 [wheel,'Impeller','Impeller','Sudu melengkung berputar bersama poros dan mempercepat air dari tengah ke tepi rumah pompa.',[.6,.67,.22]],
 [seal,'Sil','Sil mekanis','Sepasang permukaan rapat membatasi kebocoran air di celah tempat poros berputar.',[0,-.41,-.1]],
 [shell,'Volut','Rumah volut','Ruang di sekeliling impeller menampung air dari sudu dan mengarahkannya ke saluran keluar.',[0,-1.4,.38]],
 [outlet,'Buang','Flensa buang','Air keluar lewat saluran atas ini menuju pipa yang membawanya ke kolam pengendapan.',[0,0,2.24]],
 [foot,'Dudukan','Kaki penyangga','Menopang bobot rumah pompa dan menghubungkannya ke rangka dasar.',[1,-1.84,.42]],
 [shaft,'Poros','Poros penggerak','Batang baja ini meneruskan putaran dari kopling ke impeller.',[0,0,-1.76]],
 [bearing,'Bantalan','Bantalan bola','Bola baja menggelinding di antara dua cincin sehingga poros dapat berputar dengan gesekan rendah.',[0,.58,-.6]],
 [rear,'Rumah','Rumah bantalan','Menjaga posisi bantalan dan poros. Sirip luarnya membantu membuang panas.',[0,-.6,-1.72]],
 [coupling,'Kopling','Kopling penggerak','Menghubungkan poros pompa ke penggerak. Bagian yang terlihat adalah sisi kopling pada pompa.',[0,.49,-3.19]]
]
// Shared shaft assembly. Each application has its own hydraulic end.
const extra=group()
function refinish(g,color){
 for(const m of g.children)if(m.material.color.getHex()===yellow)m.material.color.setHex(color)
}
if(unit===1){
 for(const g of [shell,outlet,foot,lid,rear])refinish(g,0xd64a19)
 refinish(inlet,iron)
 for(const g of [inlet,lid,bolts,shell])g.scale.set(1.09,1.09,1)
 outlet.position.x=-1.30;outlet.rotation.y=-.34
 foot.position.y=-.12
 annulus(extra,0x222327,1.4,.96,.335,.145)
 ring(extra,iron,1.29,.026,.478)
 ring(extra,dark,1.05,.052,.471)
 radial(10,1.68,(x,y,a)=>{let rib=box(shell,0xb83e14,.23,.14,.7,x,y,-.05);rib.rotation.z=a})
 ring(lid,dark,1.22,.07,.88)
 ring(inlet,steel,.905,.018,1.798)
 wheel.clear()
 disk(wheel,iron,1.25,.125,-.174)
 radial(4,0,(_,__,a)=>{
 let s=new T.Shape();s.moveTo(.22,0);s.quadraticCurveTo(.95,.06,1.08,.6);s.lineTo(.97,.78);s.quadraticCurveTo(.73,.27,.2,.2);s.closePath()
 part(wheel,new T.ExtrudeGeometry(s,{depth:.39,bevelThickness:.022,bevelSize:.025,bevelSegments:3}),steel,0,0,-.11).rotation.z=a})
 disk(wheel,dark,.335,.47,.115);disk(wheel,steel,.23,.1,.398,0,0,6)
 items[3].splice(1,3,'Impeller','Impeller lumpur','Empat sudu tebal menyisakan ruang lebar untuk campuran air dan butiran mineral.')
 items.push([extra,'Pelapis','Pelapis aus','Cincin yang dapat diganti ini melindungi permukaan di dalam rumah pompa dari gesekan butiran mineral.',[0,-1.24,.46]])
}else if(unit===2){
 for(const g of [lid,shell,inlet,outlet,foot,rear])refinish(g,0x1661a2)
 for(const g of [shell,lid,inlet,bolts,outlet,foot,wheel])g.scale.set(.82,.82,.82)
 outlet.position.x=-.97
 for(let i=0;i<2;i++){
 const z=-1.26-i*1.04
 annulus(extra,0x12528b,1.42,.88,z,.98)
 annulus(extra,steel,1.45,1.29,z,.075)
 annulus(extra,dark,1.425,1.25,z+.91,.05)
 annulus(extra,bronze,.9,.2,z+.18,.23)
 radial(8,1.44,(x,y)=>{disk(extra,iron,.055,1.07,z+.5,x,y,12);disk(extra,steel,.093,.12,z+1,x,y,6)})
 }
 for(let x of [-.82,.82])box(foot,0x145e9b,.52,.77,1.12,x,-1.26,-1.74)
 box(foot,iron,2.44,.12,1.35,0,-1.64,-1.74)
 shaft.scale.z=1.5;items[8][4][2]=-2.85
 items[3][3]='Impeller pertama memberi energi pada air sebelum aliran masuk ke tingkat berikutnya.'
 items.push([extra,'Tingkat','Tingkat lanjutan','Dua tingkat tambahan menaikkan tekanan secara bertahap untuk jalur pipa dengan beda elevasi besar.',[0,1.38,-.93]])
}else if(unit===3){
 for(const g of [lid,shell,inlet,outlet,foot,rear])refinish(g,0x13876e)
 for(let x of [-1,1]){
 box(foot,dark,.29,.26,5.2,x,-2.15,-.76)
 for(let z of [-3.12,1.64])box(foot,steel,.295,.04,.32,x,-2.01,z)
 }
 for(let z of [-3.18,-.4,1.7])box(foot,iron,2.1,.16,.19,0,-2.16,z)
 box(foot,iron,2.25,.12,.84,0,-2,-2.15)
 annulus(extra,steel,.86,.45,1.84,.1)
 for(let z of [1.96,2.42,2.88,3.31])annulus(extra,iron,.73,.61,z,.084)
 radial(26,.664,(x,y)=>disk(extra,steel,.037,1.43,2.66,x,y,8))
 disk(extra,dark,.71,.095,3.4);disk(extra,steel,.44,.03,3.46)
 radial(6,.56,(x,y)=>disk(extra,steel,.059,.07,3.46,x,y,6))
 items[7].splice(1,3,'Rangka','Rangka geser','Dua rel memanjang menopang pompa saat unit dipindahkan ke titik genangan lain.')
 items.push([extra,'Saringan','Saringan isap','Celah di antara batang saringan menahan serpihan besar sebelum air masuk ke impeller.',[0,-.67,2.7]])
}

if(r) pump.traverse(m=>{if(m.isMesh){m.receiveShadow=true;m.castShadow=m.parent!==bolts}})
const meshes=[],ray=new T.Raycaster()
items.forEach(([g],i)=>g.children.forEach(m=>{m.userData.id=i;m.userData.hex=m.material.color.getHex();meshes.push(m)}))
let wasm,ctx,buffer,active=-1
if(!r){
 ctx=canvas.getContext('2d')
 try{
 wasm=(await WebAssembly.instantiate(await (await fetch('./render.wasm')).arrayBuffer())).instance.exports
 let ptr=wasm.memory.buffer.byteLength
 const allocate=arr=>{let start=ptr;ptr+=arr.byteLength;if(ptr>wasm.memory.buffer.byteLength)wasm.memory.grow(Math.ceil((ptr-wasm.memory.buffer.byteLength)/65536));new arr.constructor(wasm.memory.buffer,start,arr.length).set(arr);return start}
 for(let m of meshes){
 const pack=geo=>{
 let count=geo.attributes.position.count,ix=geo.index?new Uint32Array(geo.index.array):Uint32Array.from({length:count},(_,i)=>i)
 return [allocate(geo.attributes.position.array),allocate(geo.attributes.normal.array),allocate(ix),count,ix.length,m.userData.hex,m.userData.id+1]
 }
 const geo=m.geometry,p=geo.parameters
 m.userData.args=pack(geo)
 let lite=geo
 if(geo.isBufferGeometry&&p){
   if(geo.type==='TorusGeometry')lite=new T.TorusGeometry(p.radius,p.tube,4,p.radius<.5?18:36)
   if(geo.type==='LatheGeometry')lite=new T.LatheGeometry(p.points,40)
   if(geo.type==='ExtrudeGeometry')lite=new T.ExtrudeGeometry(p.shapes,{...p.options,curveSegments:7,bevelSegments:1})
 }
 m.userData.fast=lite===geo?m.userData.args:pack(lite)
 }
 }catch{wasm=null}
}
const screen=new T.Matrix4(),transform=new T.Matrix4()
function renderCPU(w,h,width,fine){
 let scale=Math.min(fine?1.8:1,(fine?1180:540)/w,Math.sqrt((fine?1150000:205000)/(w*h)))
 let W=Math.round(w*scale),H=Math.round(h*scale),k=W/width
 if(W!==canvas.width||H!==canvas.height){canvas.width=W;canvas.height=H;buffer=null}
 let start=wasm.begin(W,H)
 buffer??=new ImageData(new Uint8ClampedArray(wasm.memory.buffer,start,4*W*H),W,H)
 screen.set(k,0,0,W/2,0,-k,0,H/2,0,0,k,0,0,0,0,1).multiply(cam.matrixWorldInverse)
 const mat=new Float32Array(wasm.memory.buffer,wasm.matrix(),16)
 for(let m of meshes){if(!m.visible)continue;mat.set(transform.multiplyMatrices(screen,m.matrixWorld).elements);wasm.mesh(...(fine||active>=0?m.userData.args:m.userData.fast))}
 wasm.finish(+fine,active+1);ctx.putImageData(buffer,0,0)
}
function software(w,h,width){
let scale=Math.min(1,850/w)
w=Math.round(w*scale);h=Math.round(h*scale)
if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
let ctx=canvas.getContext('2d'),img=ctx.createImageData(w,h),pixels=new Uint32Array(img.data.buffer),depth=new Float32Array(w*h).fill(-Infinity),k=w/width
pump.updateMatrixWorld();cam.updateMatrixWorld()
pump.traverse(m=>{
if(!m.isMesh||!m.visible)return
let geo=m.geometry,pts=geo.attributes.position,ix=geo.index?.array,mat=new T.Matrix4().multiplyMatrices(cam.matrixWorldInverse,m.matrixWorld),v=geo.userData.v??=Array.from({length:pts.count},()=>new T.Vector3())
for(let i=0;i<pts.count;i++){let a=v[i].fromBufferAttribute(pts,i).applyMatrix4(mat);a.x=w/2+a.x*k;a.y=h/2-a.y*k;a.z*=k}
let color=m.material.color.clone().convertLinearToSRGB()
for(let i=0;i<(ix?.length||pts.count);i+=3){
let a=v[ix?ix[i]:i],b=v[ix?ix[i+1]:i+1],c=v[ix?ix[i+2]:i+2],dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,ex=c.x-a.x,ey=c.y-a.y,ez=c.z-a.z,D=dx*ey-dy*ex
if(Math.abs(D)<.001)continue
let nx=(dy*ez-dz*ey)/D,ny=(dz*ex-dx*ez)/D,nz=1/Math.sqrt(nx*nx+ny*ny+1)
nx*=nz;ny*=nz
let lum=.34+.68*Math.max(0,-.42*nx-.76*ny+.5*nz)+.27*Math.max(0,nx),spec=132*Math.pow(Math.max(0,-.25*nx-.43*ny+.867*nz),24)+70*Math.pow(1-nz,4)+27*Math.pow(Math.max(0,.9*nx+.435*nz),16)
let rgb=0xff000000|Math.min(255,color.r*255*lum+spec)|(Math.min(255,color.g*255*lum+spec)<<8)|(Math.min(255,color.b*255*lum+spec)<<16)
let left=Math.max(0,Math.ceil(Math.min(a.x,b.x,c.x))),right=Math.min(w-1,Math.max(a.x,b.x,c.x)),bottom=Math.min(h-1,Math.max(a.y,b.y,c.y))
for(let y=Math.max(0,Math.ceil(Math.min(a.y,b.y,c.y)));y<=bottom;y++){
let u=((left-a.x)*ey-(y-a.y)*ex)/D,t=((y-a.y)*dx-(left-a.x)*dy)/D
for(let x=left;x<=right;x++,u+=ey/D,t-=dy/D){if(u<0||t<0||u+t>1)continue
let j=y*w+x,z=a.z+u*dz+t*ez;if(z>depth[j]){depth[j]=z;pixels[j]=rgb}}
}
}})
ctx.putImageData(img,0,0)}
const sheet=document.createElement('dialog')
sheet.id='inspection';sheet.setAttribute('aria-labelledby','part-title')
sheet.innerHTML='<button class="circle close" aria-label="Tutup penjelasan">×</button><div class="part-copy" aria-live="polite"><small></small><h3 id="part-title"></h3><p></p></div><div class="row"><button class="back">← Sebelumnya</button><button class="forward">Berikutnya →</button></div>'
document.body.append(sheet)
const ghost=document.createElement('canvas')
ghost.className='assembly';ghost.hidden=true;view.prepend(ghost)
const ghostCtx=ghost.getContext('2d')
let phase=0,destination=-1,lastFrame=0,boltNumber=2,originWidth=0,returnFocus=null
const moving=()=>active!==-1
const chosen=m=>m.userData.id===active&&(active!==0||m.userData.bolt===boltNumber)
bolts.children.forEach((m,i)=>m.userData.bolt=i<60?Math.floor(i/5):i-60)
function describe(){
 sheet.querySelector('small').textContent=current.code+'  /  '+String(active+1).padStart(2,'0')+' dari '+items.length
 sheet.querySelector('h3').textContent=items[active][2]
 sheet.querySelector('p').textContent=items[active][3]
}
function inspect(i,event){
 if(!moving()){
   returnFocus=document.activeElement
   sheet.showModal()
   document.body.classList.add('examining')
   velocity=0
   if(i===0&&event){
     const rect=canvas.getBoundingClientRect()
     let nearest=Infinity
     for(let j=0;j<12;j++){
       const v=bolts.children[j*5+2].getWorldPosition(new T.Vector3()).project(cam)
       const d=Math.hypot(rect.left+(1+v.x)*rect.width/2-event.clientX,rect.top+(1-v.y)*rect.height/2-event.clientY)
       if(d<nearest){nearest=d;boltNumber=j}
     }
   }else boltNumber=2
 }
 destination=i
 if(active<0)preparePart()
 sheet.classList.remove('revealed')
 lastFrame=0;schedule()
}
function dismiss(){
 if(!moving())return
 lastFrame=0
 destination=-1
 sheet.classList.remove('revealed')
 schedule()
}
sheet.querySelector('.close').onclick=dismiss
sheet.oncancel=e=>{e.preventDefault();dismiss()}
sheet.onclick=e=>{
 if(e.target!==sheet)return
 let b=sheet.getBoundingClientRect()
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss()
}
function shiftPart(delta){
 if(destination>=0)inspect((destination+delta+items.length)%items.length)
}
sheet.querySelector('.back').onclick=()=>shiftPart(-1)
sheet.querySelector('.forward').onclick=()=>shiftPart(1)
sheet.onkeydown=e=>{if(e.key==='ArrowLeft')shiftPart(-1);if(e.key==='ArrowRight')shiftPart(1)}
// Keep the drawing buffer stable throughout a gesture. Restore detail at rest.
function renderGL(w,h,fine){
 const ratio=Math.min(devicePixelRatio,fine?1.65:1.15,Math.sqrt((fine?2300000:650000)/(w*h)))
 const W=Math.round(w*ratio),H=Math.round(h*ratio)
 if(canvas.width!==W||canvas.height!==H)r.setSize(W,H,false)
 r.render(scene,cam)
}
function paintPart(w,h,width,fine){
 cam.left=-width/2;cam.right=width/2;cam.top=width*h/w/2;cam.bottom=-cam.top;cam.updateProjectionMatrix()
 pump.updateMatrixWorld();cam.updateMatrixWorld()
 if(r){
   renderGL(w,h,fine)
 }else if(wasm)renderCPU(w,h,width,fine);else software(w,h,width)
}
function preparePart(width=cam.right-cam.left){
 active=destination;describe()
 originWidth=width
 const w=view.clientWidth,h=view.clientHeight
 // Retain a single static render of the assembly, leaving out the selected meshes.
 meshes.forEach(m=>m.visible=!chosen(m))
 paintPart(w,h,originWidth,false)
 ghost.width=canvas.width;ghost.height=canvas.height
 ghostCtx.drawImage(canvas,0,0);ghost.hidden=false
 meshes.forEach(m=>m.visible=chosen(m))
}
function framePart(t,fine){
 const g=items[active][0],w=view.clientWidth,h=view.clientHeight
 const basePos=g.position.clone(),baseRot=g.quaternion.clone()
 const bounds=new T.Box3()
 const selected=g.children.filter(m=>m.visible)
 const localCenter=new T.Vector3()
 for(const m of selected){
   m.updateMatrix()
   if(!m.geometry.boundingBox)m.geometry.computeBoundingBox()
   bounds.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrix))
 }
 bounds.getCenter(localCenter)
 const start=g.localToWorld(localCenter.clone())
 // Rotate around the part's own centre while the orthographic lens follows it.
 const face=active===6?new T.Euler(.10,-.68,.25):new T.Euler(.08,active===0||active===8?-1.02:-.54,-.12)
 const target=pump.quaternion.clone().invert().multiply(new T.Quaternion().setFromEuler(face))
 if(active===6)target.multiply(baseRot)
 const atEnd=new T.Matrix4().compose(new T.Vector3(),pump.quaternion.clone().multiply(target),g.scale)
 const fit=bounds.clone().translate(localCenter.clone().negate()).applyMatrix4(atEnd.premultiply(new T.Matrix4().makeRotationFromQuaternion(cam.quaternion.clone().invert()))).getSize(new T.Vector3())
 const width=originWidth*Math.pow(Math.max(fit.x/.8,fit.y*w/h/.77,.25)/originWidth,t)
 g.quaternion.slerp(target,t)
 const center=start.clone().project(cam)
 center.set(center.x*cam.right*(1-t)*width/originWidth,center.y*cam.top*(1-t)*width/originWidth,T.MathUtils.lerp(start.clone().applyMatrix4(cam.matrixWorldInverse).z,-8.5,t)).applyMatrix4(cam.matrixWorld)
 g.position.copy(pump.worldToLocal(center)).sub(localCenter.multiply(g.scale).applyQuaternion(g.quaternion))
 const mobile=innerWidth<=760&&innerHeight>innerWidth
 const rect=view.getBoundingClientRect()
 const lift=mobile?((sheet.getBoundingClientRect().top-(sheet.classList.contains("revealed")?0:9))*.5-rect.top-h*.5):0
 canvas.style.transform='translateY('+lift*t+'px)'
 ghost.style.opacity=String(1-.92*t)
 paintPart(w,h,width,fine)
 g.position.copy(basePos);g.quaternion.copy(baseRot);g.updateMatrixWorld()
}
function advancePart(now){
 const dt=lastFrame?Math.min(40,Math.max(0,now-lastFrame)):0
 lastFrame=now
 const entering=destination===active
 phase=reduce?(entering?1:0):T.MathUtils.clamp(phase+dt/(entering?720:-490),0,1)
 if(!entering&&phase===0){
   meshes.forEach(m=>m.visible=true)
   active=-1;ghost.hidden=true;canvas.style.transform=''
   if(destination===-1)draw(true)
   if(destination===-1){
     sheet.close();document.body.classList.remove('examining')
     returnFocus?.focus?.({preventScroll:true});schedule();return
   }
   preparePart(originWidth)
 }
 const t=phase*phase*(3-2*phase)
 framePart(t,phase===1)
 if(phase===1&&active===destination)sheet.classList.add('revealed')
 else schedule()
}
function hit(e){
 const b=canvas.getBoundingClientRect(),u=(e.clientX-b.left)/b.width,v=(e.clientY-b.top)/b.height
 if(wasm)return wasm.pick(Math.floor(u*canvas.width),Math.floor(v*canvas.height))-1
 ray.setFromCamera({x:u*2-1,y:1-2*v},cam)
 return ray.intersectObjects(meshes,false)[0]?.object.userData.id??-1
}
canvas.onclick=e=>{let i=hit(e);if(i>=0)inspect(i,e)}
let hoverFrame=0
canvas.onpointermove=e=>{
 if(e.pointerType!=='mouse'||hoverFrame||queued||moving())return
 hoverFrame=requestAnimationFrame(()=>{
   hoverFrame=0
   if(!queued&&!moving())canvas.style.cursor=hit(e)>=0?'pointer':'default'
 })
}
point.innerHTML='';point.style.display='block'
const tags=items.map(([g,name,title],i)=>{
 let group=document.createElementNS(point.namespaceURI,'g')
 group.innerHTML='<path/><circle r="4"/>'
 point.append(group);group.children[1].onclick=()=>inspect(i)
 let button=document.createElement('button')
 button.className='component';button.setAttribute('aria-label',title);button.onclick=()=>inspect(i);view.append(button)
 return {group,button}
})
const explorer=document.createElement('button')
explorer.className='explorer';explorer.textContent='Jelajahi '+items.length+' bagian';explorer.onclick=()=>inspect(0)
shortcuts.prepend(explorer)
function labels(w,h,q){
 const showing=q>=.42;caption.hidden=showing;pause.hidden=showing||idx>0&&idx<4;let mobile=innerWidth<=760,small=w<630
 const stages=[[[0,6,11],[1,7]],[[0,2,6,11],[1,5,10]],[small?[0,3,6,9]:[0,2,3,6,9,11],small?[1,4,5,10]:[1,4,5,7,8,10]]]
 const level=q<1.45?0:q<2.4?1:2
 if(unit===1)stages[2][1]=small?[1,12,5,10]:[1,12,4,5,8,10]
 if(unit===2)stages[2][0]=small?[0,3,12,9]:[0,2,3,6,12,9]
 if(unit===3){stages[1][1]=[12,5,10];stages[2][1]=small?[12,4,5,10]:[12,1,4,5,8,10]}
 let [top,bottom]=q<.42?[[],[]]:stages[level]

 if(h<300&&!mobile){top=[0,3,6,9];bottom=[1,5,10];if(q<.42)top=bottom=[]}
 tags.forEach(({group,button},i)=>{
 let up=top.includes(i),row=up?top:bottom,j=row.indexOf(i)
 if(button.hidden!==(j<0))button.hidden=j<0;group.style.display=j<0?'none':'block';if(j<0)return
 let [obj,name,title,,coords]=items[i],v=obj.localToWorld(new T.Vector3(...coords)).project(cam)
 let X=(v.x+1)*w*.5,Y=(1-v.y)*h*.5
 let a=(j+.5)*w/row.length,b=up?Math.max(21,h*.12):h-Math.max(23,h*.12)
 let dir=up?1:-1
 if(level&&h>=300&&!small){
 const earlier=stages[level-1][up?0:1]
 if(earlier.includes(i)){
 const start=(earlier.indexOf(i)+.5)*w/earlier.length
 a=T.MathUtils.lerp(start,a,level===1?smooth(q,1.45,1.67):smooth(q,2.4,2.62))
 }
 }
 let text=small||w/row.length<120?name:({6:'Flensa buang',10:'Rumah bantalan',9:'Bantalan',7:'Dudukan',11:'Kopling',4:'Sil mekanis',0:'Baut',1:'Flensa isap'}[i]||title)
 if(button.textContent!==text)button.textContent=text;button.style.transform='translate('+a+'px,'+b+'px) translate(-50%,-50%)'
 let bend=b+dir*Math.min(Math.abs(Y-b)*.58,Math.max(28,h*.16))
 group.children[0].setAttribute('d','M'+a+' '+b+' L'+a+' '+bend+' L'+X+' '+Y)
 group.children[1].setAttribute('cx',X);group.children[1].setAttribute('cy',Y)
 })
}
let displayed=progress,lastTime=0,queued=false,velocity=0
function draw(fine){
 let p=displayed*4,q=p<3?p:3*(1-smooth(p,3,4))
 let b=smooth(q,.04,1.05),l=smooth(q,.83,2.08),e=smooth(q,1.76,2.96),split=smooth(q,1.48,2.73)
 let w=view.clientWidth,h=view.clientHeight
 bolts.position.z=1.68*b+2.24*l+2.96*e
 bolts.children.forEach((m,i)=>{
 let j=i<60?Math.floor(i/5):i-60,lag=j%3*.08,spin=smooth(b,lag,.84+lag)
 m.position.z=(m.userData.home??=m.position.z)+1.68*(spin-b)
 if(i<60)m.rotation.y=spin*10
 })
 lid.position.z=inlet.position.z=2.24*l+2.96*e
 wheel.position.z=3.01*e+.26*l;wheel.rotation.z=e*1.83
 seal.position.z=1.53*e;bearing.position.z=-split*.96
 rear.position.z=-split*1.86;coupling.position.z=-split*2.78
 shaft.position.z=-split*.34
 if(unit===1){
 extra.position.z=3.57*e+1.28*l
 bolts.position.z+=1.32*e;lid.position.z+=1.32*e;inlet.position.z=lid.position.z
 }else if(unit===2){
 extra.position.z=-split*.67
 for(const m of extra.children.slice(20)){m.position.z=(m.userData.offset??=m.position.z)-.42*split}
 rear.position.z-=1.8+.48*split;coupling.position.z-=1.8+.48*split;bearing.position.z-=1.8+.48*split
 }else if(unit===3){
 extra.position.z=inlet.position.z+2.35*b
 }
 pump.rotation.y=-.72-.36*b-.18*l+.13*e+.16*smooth(p,3.65,4)
 pump.position.x=-.39+.86*b+.62*l-.56*e;pump.position.y=-.12
 let width=Math.max((w<500?5.6:6.75)+(w<500?3.15:2.45)*b+2.96*l+4.84*e,(5.85+1.67*b+.75*l)*w/h)
 if(unit===1){width*=1.13;pump.position.x+=.55*e}
 if(unit===2){width+=2.15+.52*split;pump.position.x-=.95+.23*split}
 if(unit===3){width+=1.7+2.2*b;pump.position.x+=.82+1.17*b}
 cam.left=-width/2;cam.right=width/2;cam.top=width*h/w/2;cam.bottom=-cam.top;cam.updateProjectionMatrix()
 pump.updateMatrixWorld();cam.updateMatrixWorld()
 if(r){
   renderGL(w,h,fine)
 }else if(wasm)renderCPU(w,h,width,fine);else software(w,h,width)
 labels(w,h,q)
}
function tick(time){
 queued=false
 if(moving()){advancePart(time);return}
 let dt=Math.max(0,Math.min(.033,(time-lastTime)/1000));lastTime=time
 let target=reduce?idx/4:progress
 const omega=15,d=displayed-target,c=velocity+omega*d,f=Math.exp(-omega*dt)
 displayed=target+(d+c*dt)*f;velocity=(velocity-omega*c*dt)*f
 let done=reduce||Math.abs(target-displayed)<.00018&&Math.abs(velocity)<.007
 if(done){displayed=target;velocity=0}
 draw(done)
 if(!done)schedule()
}
function schedule(){if(!queued){if(performance.now()-lastTime>90)lastTime=performance.now()-8;queued=true;requestAnimationFrame(tick)}}
addEventListener('resize',schedule)
addEventListener('scroll',()=>{if((reduce?idx/4:progress)!==displayed)schedule()})
draw(true)
