(()=>{
"use strict";
const api=window.SurimundoHogar;
if(!api||window.HogarJuntosV16)return;
const rooms={sala:["🏠","Salita","pareja"],cocina:["🍳","Cocina","regalos"],dormitorio:["🛏️","Dormitorio","dormir"],bano:["🛁","Baño","pareja"],juegos:["🎮","Juegos","regalos"],amor:["💗","Rincón del amor","besitos"]};
const images={pareja:"stickers/PAREJA.png",abrazo:"stickers/Abrazo navideño entre amigos-2.png",regalos:"stickers/Regalos navideños bajo el árbol-1.png",besitos:"stickers/Suricata y tamalito celebran la Navidad-4.png",dormir:"stickers/Sueños navideños junto a la ventana-5.png"};
const activities={abrazo:"🫂 Abracitos",beso:"💋 Besitos",dormir:"🛏️ Dormir juntitos",jugar:"🎮 Jugar",bano:"🫧 Bañito",pelicula:"🎬 Peliculita",bailar:"💃 Bailar"};
const outfits={navidad:"🎄 Navidad",pijama:"🌙 Pijamita",chef:"🍕 Chef",aventurero:"🧭 Aventurero",gala:"🎩 Gala","rey-amor":"👑 Rey del amor",aniversario9:"💖 Aniversario"};
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const path=x=>x.split("/").map(encodeURIComponent).join("/");
const style=document.createElement("style");
style.textContent=[
".hj16-entry{max-width:1050px;margin:24px auto;padding:24px;text-align:center;background:#294739;color:#fff0d5;border:2px solid #d3b276;border-radius:24px}",
".hj16-entry h2,.hj16-top h2{color:#f5d9a6;margin:8px 0}",
".hj16-app{position:fixed;inset:0;z-index:57000;background:#20392d;color:#fff0d5;overflow:auto;font-family:Georgia,serif}",
".hj16-app *{box-sizing:border-box}.hj16-top{position:sticky;top:0;z-index:20;background:#172d23;padding:10px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;border-bottom:1px solid #c9a76b}",
".hj16-main{max-width:1050px;margin:auto;padding:12px 12px 65px}.hj16-btn{border:1px solid #d7b577;border-radius:18px;padding:10px 14px;min-height:44px;background:#a33d49;color:#fff1db;font:inherit;cursor:pointer;margin:3px}.hj16-btn:disabled{opacity:.5;cursor:default}.hj16-btn.on{background:#e6c68b;color:#603b2d}",
".hj16-nav{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;padding:8px}.hj16-panel{background:#fff0d7;color:#75402f;border-radius:20px;padding:15px;margin:12px 0;border:1px solid #c9a76b}.hj16-panel h2{text-align:center}",
".hj16-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.hj16-card{background:#fff7e9;border:1px solid #cbaa78;border-radius:14px;text-align:center;padding:12px 6px;min-width:0}.hj16-card strong{display:block;margin:6px 0}.hj16-emoji{font-size:38px;display:block}.hj16-card p{margin:6px 0}",
".hj16-stage{position:relative;isolation:isolate;overflow:hidden;aspect-ratio:16/10;min-height:255px;border:2px solid #d7b77c;border-radius:20px;background:linear-gradient(#ebd9bb 65%,#ad8465 65%)}",
".hj16-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.hj16-pair{position:absolute;left:50%;bottom:9%;transform:translateX(-50%);width:45%;max-width:350px;margin:0;text-align:center;z-index:2;pointer-events:none}",
".hj16-pair img{width:100%;display:block;border-radius:18px;border:3px solid #fff3dd}.hj16-pair figcaption{background:#20392de8;color:#fff0d5;border-radius:10px;font-size:11px;padding:5px}",
".hj16-object{position:absolute;z-index:4;transform:translate(-50%,-50%);border:1px solid transparent;background:transparent;line-height:1;cursor:pointer;padding:2px;touch-action:none;filter:drop-shadow(0 3px 3px #0004)}.hj16-object.selected{border:2px dashed #ffe9a4;background:#fff3;border-radius:8px}",
".hj16-editor{text-align:center;padding:10px;background:#36503d;border-radius:16px;margin:10px 0}.hj16-editor input{max-width:90%}.hj16-status{min-height:22px;text-align:center;color:#f7dba5}.hj16-pic{display:block;width:min(100%,460px);margin:auto;border-radius:18px}.hj16-stat{margin:8px 0;font-size:14px}.hj16-bar{height:8px;background:#e0c9a9;border-radius:10px;overflow:hidden}.hj16-bar i{display:block;height:100%;background:#ba6b80}.hj16-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
"@media(max-width:620px){.hj16-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hj16-two{grid-template-columns:1fr}.hj16-entry{margin:18px 8px}.hj16-btn{padding:9px 11px}.hj16-pair{width:52%}}"
].join("\n");
document.head.append(style);
let app=null,main=null,page="casa",editing=false,selected=null,previousOverflow="",oldFocus=null;
const music=new Audio("musica/cancion02.mp3");music.loop=true;music.volume=.35;
const snap=()=>api.snapshot();
const btn=(label,action,value="",disabled=false,on=false)=>'<button type="button" class="hj16-btn'+(on?" on":"")+'" data-hj-action="'+esc(action)+'" data-value="'+esc(value)+'" '+(disabled?"disabled":"")+'>'+esc(label)+'</button>';
const card=(emoji,name,body)=>'<article class="hj16-card"><span class="hj16-emoji">'+esc(emoji)+'</span><strong>'+esc(name)+'</strong>'+body+'</article>';
function say(t){const e=app?.querySelector(".hj16-status");if(e)e.textContent=t}
function pic(key){return '<img class="hj16-pic" src="'+path(images[key]||images.pareja)+'" alt="Suricatin y Tamalito">'}
function bars(s){return Object.entries({hunger:"Saciedad",happiness:"Felicidad",energy:"Energía",hygiene:"Higiene",love:"Cariño"}).map(([k,n])=>{const v=Math.max(0,Math.min(100,Number(s[k])||0));return '<div class="hj16-stat">'+n+' · '+Math.round(v)+'%<div class="hj16-bar"><i style="width:'+v+'%"></i></div></div>'}).join("")}
function roomButtons(s){return '<div class="hj16-nav">'+Object.entries(rooms).map(([id,r])=>btn(r[0]+" "+r[1],"room",id,false,s.home.room===id)).join("")+'</div>'}
function render(){
 if(!main)return;const s=snap(),h=s.home;
 app.querySelector(".hj16-coins").textContent="🪙 "+s.coins+" SC";
 app.querySelectorAll("[data-hj-action=page]").forEach(b=>b.classList.toggle("on",b.dataset.value===page));
 if(!s.ready||!h.arrived){main.innerHTML='<section class="hj16-panel" style="text-align:center"><h2>'+(s.ready?"¡Toc, toc! Tamalito llegó":"Una sorpresa llegará el 14 de diciembre")+'</h2>'+pic(s.ready?"abrazo":"regalos")+'<p>'+(s.ready?"Suricatin abrió la puerta y encontró a su Tamalito con una maletita llena de sueños. Desde hoy tenemos un hogar para los dos.":"Nuestro hogar tendrá dos corazoncitos. ❤️")+'</p>'+(s.ready?btn("🏡 ¡Bienvenida a nuestra casita!","arrive"):"")+'</section>';return}
 if(page==="casa"){
 const r=rooms[h.room]||rooms.sala;
 main.innerHTML=roomButtons(s)+'<div class="hj16-stage"><img class="hj16-bg" src="surimundo/rooms/'+esc(h.room)+'.png" alt="'+esc(r[1])+'"><figure class="hj16-pair"><img src="'+path(images[h.scene]||images[r[2]]||images.pareja)+'" alt="Suricatin y Tamalito juntitos"><figcaption>'+esc(outfits[s.wardrobe.current]||"Suricatin")+' · '+esc(s.clothes.find(x=>x.id===h.outfit)?.emoji||"🎀")+' Tamalito</figcaption></figure></div><div class="hj16-editor">'+btn(editing?"✓ Terminar edición":"🪴 Editar habitación","edit")+btn("📦 Colocar objeto","page","inventario")+btn(music.paused?"🎵 Música":"⏸ Pausar","music")+'<div id="hj16-editor"></div></div><section class="hj16-panel"><h2>❤️ Juntitos</h2><p style="text-align:center">'+esc(h.message)+'</p><div class="hj16-two"><article class="hj16-card"><strong>Suricatin</strong>'+bars(s.suri)+'</article><article class="hj16-card"><strong>Tamalito</strong>'+bars(h.tamal)+'</article></div></section><section class="hj16-panel"><h2>¿Qué hacemos hoy?</h2><div class="hj16-nav">'+Object.entries(activities).map(([id,n])=>btn(n,"activity",id)).join("")+btn("🍦 Compartir comidita","page","comida")+btn("🎮 Abrir Arcade","arcade")+'</div></section>';
 const stage=main.querySelector(".hj16-stage");stage.querySelector(".hj16-bg").onerror=e=>e.target.remove();
 for(const [id,p] of Object.entries(h.positions)){const item=s.catalog.find(x=>x.id===id&&x.owned);if(!item||p.room!==h.room)continue;const b=document.createElement("button");b.type="button";b.className="hj16-object"+(editing&&selected===id?" selected":"");b.dataset.id=id;b.textContent=item.emoji;b.title=item.name;b.setAttribute("aria-label",item.name);applyPos(b,p);stage.append(b);drag(b,id,p,stage)}
 editor();return}
 if(page==="tienda"||page==="inventario"){
 const inv=page==="inventario",items=s.catalog.filter(x=>!inv||x.owned);
 main.innerHTML='<section class="hj16-panel"><h2>'+(inv?"📦 Nuestras cositas":"🛍️ Tiendita del hogar")+'</h2>'+roomButtons(s)+'<p>Destino: '+esc(rooms[h.room][1])+'</p><div class="hj16-grid">'+items.map(x=>card(x.emoji,x.name,x.owned?'<p>'+esc(h.positions[x.id]?rooms[h.positions[x.id].room]?.[1]:"En inventario")+'</p>'+btn("Colocar aquí","place",x.id)+(h.positions[x.id]?btn("Guardar","remove",x.id):""):'<p>'+x.price+' SC</p>'+btn("Comprar","buy",x.id,s.coins<x.price))).join("")+'</div></section>';return}
 if(page==="comida"){main.innerHTML='<section class="hj16-panel"><h2>🍦 Nuestra cocinita</h2><div class="hj16-grid">'+s.foods.map(f=>card(f.emoji,f.name,'<p>Disponibles: '+f.count+' · '+f.price+' SC</p>'+btn("Comprar","foodbuy",f.id,s.coins<f.price)+btn("Compartir ❤️","share",f.id,!f.count))).join("")+'</div></section>';return}
 if(page==="ropa"){main.innerHTML='<section class="hj16-panel"><h2>👗 Nuestro armario</h2>'+pic("pareja")+'<p>Los trajes se guardan y se muestran como distintivos; las ilustraciones originales no se sustituyen.</p><h2>Suricatin</h2><div class="hj16-grid">'+s.wardrobe.owned.map(id=>card("👕",outfits[id]||id,btn(s.wardrobe.current===id?"Equipado ✓":"Equipar","suri",id,s.wardrobe.current===id))).join("")+'</div><p>Más trajes en el armario original.</p><h2>Tamalito</h2><div class="hj16-grid">'+s.clothes.map(x=>card(x.emoji,x.name,'<p>'+(h.clothes.includes(x.id)?"En armario":x.price+" SC")+'</p>'+btn(h.outfit===x.id?"Equipado ✓":h.clothes.includes(x.id)?"Equipar":"Obtener","outfit",x.id,h.outfit===x.id||(!h.clothes.includes(x.id)&&s.coins<x.price)))).join("")+'</div></section>';return}
 main.innerHTML='<section class="hj16-panel"><h2>⭐ Misión del amor</h2><p>Completa tres actividades diferentes cada día.</p><h2>'+Math.min(3,s.tasks.length)+' / 3</h2><p>'+(s.dailyPaid?"✓ Premio recibido":"🎁 100 Suricoins")+'</p><div class="hj16-grid">'+Object.entries(activities).map(([id,n])=>card(s.tasks.includes(id)?"✓":"⭐",n,btn("Realizar","activity",id))).join("")+'</div></section>';
}
function applyPos(b,p){b.style.left=p.x+"%";b.style.top=p.y+"%";b.style.fontSize=p.size+"px";b.style.transform="translate(-50%,-50%) rotate("+p.rotation+"deg)"}
function drag(b,id,p,stage){let active=false,dx=0,dy=0;
 b.addEventListener("pointerdown",e=>{if(!editing)return;e.preventDefault();selected=id;active=true;const rect=stage.getBoundingClientRect();dx=e.clientX-(rect.left+p.x*rect.width/100);dy=e.clientY-(rect.top+p.y*rect.height/100);b.setPointerCapture(e.pointerId);stage.querySelectorAll(".hj16-object").forEach(x=>x.classList.toggle("selected",x===b));editor()});
 b.addEventListener("pointermove",e=>{if(!active)return;const rect=stage.getBoundingClientRect();p.x=Math.max(8,Math.min(92,(e.clientX-rect.left-dx)/rect.width*100));p.y=Math.max(12,Math.min(90,(e.clientY-rect.top-dy)/rect.height*100));applyPos(b,p)});
 const stop=()=>{if(active){active=false;api.place(id,p);editor()}};b.addEventListener("pointerup",stop);b.addEventListener("pointercancel",stop);b.addEventListener("lostpointercapture",stop);
 b.addEventListener("click",()=>{if(editing){selected=id;editor()}else use(id)});
}
function editor(){const el=main?.querySelector("#hj16-editor");if(!el)return;const s=snap(),p=s.home.positions[selected];if(!editing||!p){el.textContent=editing?"Selecciona un objeto para moverlo.":"Toca los objetos para usarlos.";return}
 el.innerHTML='<p>Arrastra o utiliza las flechas.</p><label>Tamaño <input data-hj-range="size" type="range" min="25" max="110" value="'+p.size+'"></label><br><label>Giro <input data-hj-range="rotation" type="range" min="-180" max="180" value="'+p.rotation+'"></label><div>'+btn("←","move","-5,0")+btn("↑","move","0,-5")+btn("↓","move","0,5")+btn("→","move","5,0")+btn("📦 Guardar objeto","remove",selected)+'</div>';
 el.querySelectorAll("input").forEach(i=>i.oninput=()=>{p[i.dataset.hjRange]=Number(i.value);api.place(selected,p);const b=[...main.querySelectorAll(".hj16-object")].find(x=>x.dataset.id===selected);if(b)applyPos(b,p)});
}
function use(id){const map={sofa:"abrazo",televisor:"pelicula",cama:"dormir",almohada:"dormir",banera:"bano",ducha:"bano",consola:"jugar",pelota:"jugar",musica:"bailar",corazon:"beso",vela:"abrazo",oso:"abrazo"};if(id==="arcade"){handle("arcade","");return}if(map[id]){handle("activity",map[id]);return}if(["refrigeradora","cocinita","cafetera","canasta"].includes(id)){page="comida";render();return}say("¡Qué bonito queda en nuestra casita! ❤️")}
function handle(a,v){let result=true,msg="";
 switch(a){
 case "close":close();return;
 case "page":page=v;selected=null;break;
 case "room":result=api.room(v);selected=null;break;
 case "arrive":result=api.arrive();msg="¡Bienvenida! 300 SC y cuatro muebles de regalo.";break;
 case "buy":result=api.buy(v);msg="¡Nueva cosita para nuestro hogar!";break;
 case "place":{const s=snap();result=api.place(v,{room:s.home.room,x:25,y:70,size:55,rotation:0});page="casa";editing=true;selected=v;break}
 case "remove":result=api.place(v,null);selected=null;msg="Guardado en inventario.";break;
 case "edit":editing=!editing;selected=null;break;
 case "move":{const p=snap().home.positions[selected];if(!p)return;const [x,y]=v.split(",").map(Number);p.x+=x;p.y+=y;api.place(selected,p);break}
 case "activity":result=api.activity(v);page="casa";editing=false;selected=null;msg=result?.reward?"¡100 SC por nuestras tres actividades!":"¡Qué bonito compartir contigo!";if(result&&v==="bailar")music.play().catch(()=>{});break;
 case "foodbuy":result=api.food(v,false);msg="¡Comidita comprada!";break;
 case "share":result=api.food(v,true);page="casa";msg=result?.reward?"¡100 SC de misión!":"¡Ñam ñam!";break;
 case "outfit":result=api.outfit(v);break;
 case "suri":result=window.SurimundoAPI?.equipOutfit?.(v);break;
 case "music":if(music.paused)music.play().then(render).catch(()=>say("Música no disponible."));else{music.pause();render()}return;
 case "arcade":{const b=document.querySelector("#saEntrada button");if(b){close();b.click()}else say("Arcade no disponible.");return}
 default:return;
 }
 render();say(result?msg:"No se pudo completar. Revisa tus monedas, energía o inventario.");
}
function close(){if(!app)return;music.pause();app.remove();app=null;main=null;document.body.style.overflow=previousOverflow;document.removeEventListener("keydown",key);oldFocus?.focus();entryStatus()}
function key(e){if(e.key==="Escape")close()}
function open(){if(app)return;oldFocus=document.activeElement;previousOverflow=document.body.style.overflow;document.body.style.overflow="hidden";app=document.createElement("section");app.className="hj16-app";app.setAttribute("role","dialog");app.setAttribute("aria-modal","true");app.setAttribute("aria-label","Nuestro hogar juntos");app.innerHTML='<header class="hj16-top"><h2>🏡 Nuestro hogar juntos</h2><strong class="hj16-coins"></strong>'+btn("× Salir","close")+'</header><nav class="hj16-nav">'+[["casa","🏠 Casa"],["tienda","🛍️ Tienda"],["inventario","📦 Inventario"],["ropa","👗 Ropita"],["comida","🍦 Comida"],["misiones","⭐ Misiones"]].map(([id,n])=>btn(n,"page",id)).join("")+'</nav><div class="hj16-status" role="status"></div><main class="hj16-main"></main>';document.body.append(app);main=app.querySelector(".hj16-main");app.addEventListener("click",e=>{const b=e.target.closest("[data-hj-action]");if(b)handle(b.dataset.hjAction,b.dataset.value)});document.addEventListener("keydown",key);render();app.querySelector("[data-hj-action=close]").focus()}
const entry=document.createElement("section");entry.id="hogarJuntosEntrada";entry.className="hj16-entry";entry.innerHTML='<small>NUESTRA NUEVA VIDA JUNTOS</small><h2>🏡 Nuestro hogar de amor</h2>'+pic("pareja")+'<p>Decora nuestra casita y comparte aventuras con Suricatin y Tamalito.</p><p id="hj16-entry-status"></p>'+btn("Entrar a nuestro hogar ❤️","open");
entry.querySelector("button").onclick=open;
const ref=document.getElementById("swEntry")||document.querySelector(".final-nav");if(ref)ref.after(entry);else document.body.append(entry);
const nav=document.querySelector(".final-nav-interior");if(nav){const b=document.createElement("button");b.className="final-nav-boton";b.textContent="🏡 Hogar juntos";b.onclick=open;nav.append(b)}
function entryStatus(){const s=snap();entry.querySelector("#hj16-entry-status").textContent=s.home.arrived?"Nuestro hogar · "+s.catalog.filter(x=>x.owned).length+" objetos":s.ready?"¡Tamalito ha llegado!":"Sorpresa disponible el 14 de diciembre."}
function connect(){const sw=document.querySelector(".sw-app"),top=sw?.querySelector(".sw-top");if(!top||top.querySelector("#hj16-original"))return;const b=document.createElement("button");b.id="hj16-original";b.className="sw-btn";b.textContent="🏡 Vivir juntos";b.onclick=()=>{sw.querySelector(".sw-close")?.click();open()};top.append(b)}
let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;connect()})}).observe(document.body,{childList:true,subtree:true});
let was=snap().ready;setInterval(()=>{entryStatus();const ready=snap().ready;if(ready!==was){was=ready;if(app)render()}if(app)app.querySelector(".hj16-coins").textContent="🪙 "+snap().coins+" SC"},5000);
window.HogarJuntosV16={abrir:open};entryStatus();connect();
})();