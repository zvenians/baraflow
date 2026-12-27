const products=[
  {id:'bf-250',code:'BF–250',type:'Dewatering',name:'Tambang',flow:520,head:65,power:132,port:250,job:'Menguras air dari dasar tambang ke kolam pengendapan.',detail:'Satu impeller dengan tujuh sudu mengalirkan air melalui saluran buang di atas rumah pompa.',focus:'Impeller',action:'Terbuka',inside:'Sudu melengkung mempercepat air dari tengah ke tepi rumah pompa.'},
  {id:'bs-180',code:'BS–180',type:'Slurry',name:'Lumpur',flow:280,head:38,power:90,port:180,job:'Memindahkan lumpur berpasir dari area pencucian mineral.',detail:'Pelapis aus bisa diganti terpisah dari rumah pompa. Empat sudu tebal memberi ruang bagi campuran padatan dan air.',focus:'Pelapis',action:'Aus',inside:'Cincin di belakang tutup menerima gesekan dari pasir dan butiran mineral.'},
  {id:'bh-320',code:'BH–320',type:'High head',name:'Bertingkat',flow:340,head:110,power:160,port:200,job:'Mengangkat air dari pit dalam ke kolam di elevasi lebih tinggi.',detail:'Tiga tingkat pompa tersusun dalam satu sumbu. Batang pengikat di sisi luar menjaga rangkaian tetap rapat.',focus:'Tiga',action:'Tingkat',inside:'Air melewati tiga tingkat. Setiap impeller menambah tekanan sebelum air keluar.'},
  {id:'bt-150',code:'BT–150',type:'Trash pump',name:'Bersaring',flow:215,head:26,power:37,port:150,job:'Menguras genangan yang membawa daun, ranting, dan serpihan.',detail:'Saringan di depan saluran isap bisa dilepas untuk dibersihkan. Rangka geser memudahkan pemindahan unit.',focus:'Saringan',action:'Isap',inside:'Batang saringan menahan serpihan besar sebelum air mencapai impeller.'}
]
const unit=Math.max(0,products.findIndex(p=>p.id===new URLSearchParams(location.search).get('unit')))
const current=products[unit]
document.title='Baraflow | '+current.code+' · '+current.type
caption.innerHTML=current.code+' &nbsp; / &nbsp; <em>'+current.type+'</em>'
function quote(i=unit){model.selectedIndex=i;document.querySelector('#request').showModal()}
const linkTo=i=>'?unit='+products[i].id+'#story'
products.forEach((p,i)=>{
 model.add(new Option(p.code+' · '+p.type,p.code))
 const section=document.createElement('div')
 section.className='unit'
 section.innerHTML=`<a class="photo" href="${linkTo(i)}" aria-label="Buka model 3D ${p.code}"><img loading="lazy" width="720" height="486" src="unit${i}.webp" alt="Pompa ${p.type} ${p.code}"></a>
 <div class="identity"><span class="series">${p.type}</span><h3>${p.code}</h3><p>${p.job}</p></div>
 <dl><div><dt>Debit maks.</dt><dd>${p.flow} <span>m³/jam</span></dd></div><div><dt>Tinggi angkat maks.</dt><dd>${p.head} <span>m</span></dd></div></dl>
 <div class="actions"><a href="${linkTo(i)}" class="cta">Lihat 3D <b aria-hidden="true">↗</b></a><button aria-expanded="false" aria-controls="spec${i}">Spesifikasi</button></div>
 <div class="spec" id="spec${i}" hidden><p>${p.detail}</p><dl><div><dt>Daya motor</dt><dd>${p.power} <span>kW</span></dd></div><div><dt>Diameter isap</dt><dd>${p.port} <span>mm</span></dd></div></dl><button class="order">Pilih ${p.code} ↗</button></div>`
 list.append(section)
 const more=section.querySelector('.actions button'),spec=section.querySelector('.spec')
 more.onclick=()=>{spec.hidden=!spec.hidden;more.setAttribute('aria-expanded',String(!spec.hidden))}
 section.querySelector('.order').onclick=()=>quote(i)
})
sortUnits.onchange=()=>{
 let key=sortUnits.value
 const rows=[...list.children]
 rows.sort((a,b)=>key==='default'?a.dataset.idx-b.dataset.idx:products[b.dataset.idx][key]-products[a.dataset.idx][key])
 list.append(...rows)
}
;[...list.children].forEach((row,i)=>row.dataset.idx=i)
document.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const p=products[model.selectedIndex],a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['Simulasi permintaan penawaran Baraflow\n'+p.code+' · '+p.type+' × '+qty.value+' unit\nKebutuhan lokasi\n'+notes.value.trim()+'\nData fiktif untuk demonstrasi.'],{type:'text/plain;charset=utf-8'}))
 a.download='Baraflow-'+p.id+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
const navigation=document.querySelector('nav')
function setMenu(value){navigation.classList.toggle('open',value);menu.setAttribute('aria-expanded',String(value));menu.textContent=value?'×':'☰'}
menu.onclick=()=>setMenu(!navigation.classList.contains('open'))
navigation.onclick=()=>setMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navigation.classList.contains('open')){setMenu(false);menu.focus()}})
