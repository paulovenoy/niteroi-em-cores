const places = [
  {id:"mac", title:"MAC de Niterói", category:"Arquitetura", area:"Boa Viagem", pos:[-22.9078,-43.1261], description:"A curva do museu recorta o céu da baía. Entre o concreto e a água, o azul ocupa quase toda a escala.", author:"Michael McKinley", file:"MAC Niteroi RJ 01.jpg", license:"by-sa/4.0"},
  {id:"parque", title:"Parque da Cidade", category:"Mirante", area:"São Francisco", pos:[-22.9300,-43.0880], description:"Do alto do parque, o fim da tarde empilha silhuetas. A luz quente do horizonte encontra os tons escuros da encosta.", author:"Mareas84", file:"Parque da Cidade de Niterói.jpg", license:"by-sa/3.0"},
  {id:"itacoatiara", title:"Praia de Itacoatiara", category:"Litoral", area:"Região Oceânica", pos:[-22.9747,-43.0325], description:"A areia clara marca o encontro do oceano com a pedra. Os reflexos frios da água dividem a cena com os tons quentes da praia.", author:"Marinelson Almeida Silva", file:"Praia de Itacoatiara - Niterói - RJ (14134675117).jpg", license:"by/2.0"},
  {id:"fortaleza", title:"Fortaleza de Santa Cruz", category:"Arquitetura", area:"Jurujuba", pos:[-22.90656,-43.13398], description:"A fortaleza encontra a entrada da baía, com camadas de azul entre suas muralhas e o horizonte.", author:"Marcilio.carmo", file:"Fortaleza de Santa Cruz, Niterói.jpg", license:"by-sa/4.0"},
  {id:"icarai", title:"Praia de Icaraí", category:"Litoral", area:"Icaraí", pos:[-22.90534,-43.12003], description:"A orla urbana em tons de areia, sombra e céu. Uma outra maneira de olhar para a paisagem cotidiana da cidade.", author:"Marinelson Almeida Silva", file:"Praia de Icaraí - Niterói RJ (9231021189).jpg", license:"by/2.0"}
];
const el = id => document.getElementById(id);
let saved = new Set();
try { const ids=JSON.parse(localStorage.getItem("niteroi:salvas")); if(Array.isArray(ids)) saved=new Set(ids.filter(id=>places.some(p=>p.id===id))); } catch {}
let mode="grid", selected=null, map=null, noticeTimer, category="Todos";
const dialog=el("detail");
const categories=["Todos",...new Set(places.map(p=>p.category))];
el("filters").innerHTML=categories.map(c=>`<button data-filter="${c}" aria-pressed="${c===category}">${c}</button>`).join("");
const strip = id => '<div class="strip" aria-hidden="true">'+colors[id].map(c=>'<i style="background:'+c+'"></i>').join("")+'</div>';
function render(){
  const query=el("search").value.trim().toLocaleLowerCase("pt-BR");
  const filtered=places.filter(p=>(mode!=="saved" || saved.has(p.id)) && (category==="Todos" || p.category===category) && (p.title+" "+p.area+" "+p.category).toLocaleLowerCase("pt-BR").includes(query));
  el("resultCount").textContent=filtered.length+" "+(filtered.length===1?"lugar encontrado":"lugares encontrados");
  el("filters").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.filter===category));
  el("count").textContent=saved.size;
  el("savedNav").setAttribute("aria-pressed",mode==="saved");
  el("gridBtn").setAttribute("aria-pressed",mode==="grid");
  el("mapBtn").setAttribute("aria-pressed",mode==="map");
  el("cards").hidden=mode==="map";
  el("mapView").hidden=mode!=="map";
  el("acervo").querySelector("h2").innerHTML=(mode==="saved"?"Paletas salvas":mode==="map"?"Mapa da cidade":"Paletas da cidade")+"<span>.</span>";
  el("cards").innerHTML=filtered.map(p=>`<article class="card"><button class="cardOpen" data-open="${p.id}"><img src="assets/${p.id}.webp" alt=""><span class="strip">${colors[p.id].map(c=>'<i style="background:'+c+'"></i>').join("")}</span><span class="meta" style="display:block">${p.category.toUpperCase()} · ${p.area.toUpperCase()}</span><h3>${p.title}</h3></button><button class="heart" aria-label="Salvar paleta de ${p.title}" aria-pressed="${saved.has(p.id)}" data-save="${p.id}">${saved.has(p.id)?"♥":"♡"}</button></article>`).join("") || '<div class="empty"><p>Nenhuma paleta encontrada. Experimente outra busca ou filtro.</p><button id="reset">Ver todo o acervo</button></div>';
  if(mode==="map") showMap();
}
function setMode(next,scroll=true){
  mode=next;render();
  if(scroll) el("acervo").scrollIntoView();
}
function notify(message){
  clearTimeout(noticeTimer);
  el("toast").textContent=message;
  noticeTimer=setTimeout(()=>el("toast").textContent="",2400);
}
function save(id){
  if(saved.has(id)) saved.delete(id); else saved.add(id);
  let message=saved.has(id)?"Paleta salva":"Paleta removida";
  try{localStorage.setItem("niteroi:salvas",JSON.stringify([...saved]));}catch{message+=" nesta sessão";}
  render();
  if(dialog.open){el("sheetSave").textContent=saved.has(id)?"♥ Salva":"♡ Salvar";el("sheetSave").setAttribute("aria-pressed",saved.has(id));el("feedback").textContent=message;}
  else notify(message);
}
function openPlace(id){
  const p=places.find(p=>p.id===id);
  if(!p)return;
  selected=p;
  const source="https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(p.file.replaceAll(" ","_"));
  const license="CC "+p.license.replace("/"," ").toUpperCase();
  el("detailBody").innerHTML=`<img class="detailImg" src="assets/${id}.webp" alt="${p.title}, em Niterói"><div class="sheet"><p class="meta">${p.category.toUpperCase()} · ${p.area.toUpperCase()}</p><h2 id="detailTitle">${p.title}</h2><p>${p.description}</p><p class="meta">TOQUE EM UMA COR PARA COPIAR</p><div class="swatches">${colors[id].map(c=>`<button data-color="${c}" aria-label="Copiar ${c}"><i style="background:${c}"></i>${c}</button>`).join("")}</div><div class="actions"><button id="sheetSave" data-save="${id}" aria-pressed="${saved.has(id)}">${saved.has(id)?"♥ Salva":"♡ Salvar"}</button><button id="copyAll">Copiar paleta</button><button id="css">↓ CSS</button><button id="png">↓ PNG</button><button id="share">Copiar link</button></div><div id="feedback" class="feedback" role="status"></div><p class="credits">Foto de <a href="${source}">${p.author}</a> · <a href="https://creativecommons.org/licenses/${p.license}/">${license}</a>. Redimensionada e convertida para WebP.</p></div>`;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
function route(){
  const id=location.hash.replace("#paleta-","");
  if(places.some(p=>p.id===id)) openPlace(id);
  else if(dialog.open)dialog.close();
}
function closeSheet(){
  if(location.hash.startsWith("#paleta-"))history.replaceState(null,"",location.pathname+location.search+"#acervo");
  dialog.close();
}
async function copy(value,message){
  try{await navigator.clipboard.writeText(value);el("feedback").textContent=message;}
  catch{el("feedback").textContent="Copie manualmente: "+value;}
}
function download(blob,extension){
  const link=document.createElement("a");
  link.href=URL.createObjectURL(blob);link.download="niteroi-"+selected.id+"."+extension;
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);
  el("feedback").textContent="Arquivo "+extension.toUpperCase()+" preparado.";
}
function poster(){
  const canvas=document.createElement("canvas");canvas.width=1200;canvas.height=680;
  const ctx=canvas.getContext("2d");ctx.fillStyle="#faf7ef";ctx.fillRect(0,0,1200,680);
  ctx.fillStyle="#273e34";ctx.font="24px monospace";ctx.fillText("NITERÓI EM CORES  /  ATLAS CROMÁTICO",64,80);
  ctx.font="70px Georgia";ctx.fillText(selected.title,60,200);
  colors[selected.id].forEach((color,i)=>{const x=64+i*214;ctx.fillStyle=color;ctx.fillRect(x,260,214,220);ctx.fillStyle="#273e34";ctx.font="24px monospace";ctx.fillText(color,x,530);});
  ctx.font="24px Georgia";ctx.fillText(selected.area+" · Niterói, RJ",64,615);
  canvas.toBlob(blob=>{if(blob)download(blob,"png");});
}
function showMap(){
  if(!map){
    el("locations").innerHTML='<p class="eyebrow">ESCOLHA UM LUGAR</p>'+places.map(p=>`<button class="location" data-open="${p.id}">${p.title} ↗</button>`).join("");
    map=L.map("mapPanel",{scrollWheelZoom:false});
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
    places.forEach(p=>L.marker(p.pos,{title:p.title,alt:p.title,icon:L.divIcon({className:"pin",html:"<i></i>",iconSize:[30,30],iconAnchor:[15,15]})}).addTo(map).bindTooltip(p.title).on("click",()=>location.hash="paleta-"+p.id));
  }
  map.invalidateSize();
  map.fitBounds(places.map(p=>p.pos),{padding:[28,28]});
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.filter){category=b.dataset.filter;render();return;}
  if(b.dataset.open){location.hash="paleta-"+b.dataset.open;return;}
  if(b.dataset.save){save(b.dataset.save);return;}
  if(b.dataset.color){copy(b.dataset.color,"Cor copiada: "+b.dataset.color);return;}
  if(b.classList.contains("close")){closeSheet();return;}
  switch(b.id){
    case "gridBtn":case "all":setMode("grid");break;
    case "reset":category="Todos";el("search").value="";setMode("grid");break;
    case "mapBtn":case "mapNav":setMode("map");break;
    case "savedNav":setMode("saved");break;
    case "share":copy(location.href,"Link da paleta copiado.");break;
    case "copyAll":copy(colors[selected.id].join(", "),"Paleta copiada.");break;
    case "css":{
      const vars=colors[selected.id].map((c,i)=>"  --"+selected.id+"-"+(i+1)+": "+c+";").join("\n");
      download(new Blob([":root {\n"+vars+"\n}\n"],{type:"text/css"}),"css");break;
    }
    case "png":poster();break;
  }
});
el("search").addEventListener("input",render);
document.querySelectorAll('a[href="#acervo"]').forEach(a=>a.addEventListener("click",()=>setMode("grid",false)));
dialog.addEventListener("cancel",e=>{e.preventDefault();closeSheet();});
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeSheet();}});
window.addEventListener("hashchange",route);
render();route();
