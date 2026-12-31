{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const L=document.documentElement.lang==='en'?'en':'es';
// until payments and movie making are real, the public site says "coming soon"; on this PC the pretend flow still works
const LOCAL=['127.0.0.1','localhost'].includes(location.hostname)&&!location.search.includes('soon'),SOON=true&&!LOCAL;
const ACC=false&&!SOON;let boss=null; // ACC: tokens live in the customer's account
const t=(es,en)=>L==='es'?es:en;
const ICON={"adv": "<svg class=\"ic\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path d=\"M9 20h30v25H9z\" fill=\"#c9b3e2\"/><path d=\"M4 18h11v27H4zM33 18h11v27H33z\" fill=\"#a487d0\"/><path d=\"M2 18 9.500 4 17 18zM31 18 38.500 4 46 18z\" fill=\"#e0578c\"/><path d=\"M15 20v-6h5v4h8v-4h5v6z\" fill=\"#c9b3e2\"/><path d=\"M18 45V34a6 6 0 0 1 12 0v11z\" fill=\"#5b3b86\"/><path d=\"m24 1 1.800 3.700 4 .6-2.900 2.800.7 4L24 10.200l-3.600 1.900.7-4L18.200 5.300l4-.6z\" fill=\"#ffc22e\"/></svg>", "val": "<svg class=\"ic\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path d=\"M24 43C10 33 4 25 4 16.500A10.500 10.500 0 0 1 24 12a10.500 10.500 0 0 1 20 4.500C44 25 38 33 24 43z\" fill=\"#e8243f\"/><path d=\"M10 17a5.500 5.500 0 0 1 5.500-6\" fill=\"none\" stroke=\"#ffb3bf\" stroke-width=\"3.500\" stroke-linecap=\"round\"/></svg>", "pat": "<svg class=\"ic\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path d=\"M24 25q1 12 8 20\" fill=\"none\" stroke=\"#0c6a3a\" stroke-width=\"4\" stroke-linecap=\"round\"/><g fill=\"#1f9d55\"><path d=\"M24 23C12 20 11 10 17 7q5-2 7 3 2-5 7-3c6 3 5 13-7 16z\"/><g transform=\"rotate(120 24 24)\"><path d=\"M24 23C12 20 11 10 17 7q5-2 7 3 2-5 7-3c6 3 5 13-7 16z\"/></g><g transform=\"rotate(240 24 24)\"><path d=\"M24 23C12 20 11 10 17 7q5-2 7 3 2-5 7-3c6 3 5 13-7 16z\"/></g></g><circle cx=\"24\" cy=\"24\" r=\"3\" fill=\"#0c6a3a\"/></svg>", "eas": "<svg class=\"ic\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path d=\"M24 3c10 0 17 15 17 25a17 17 0 0 1-34 0C7 18 14 3 24 3z\" fill=\"#b98be6\"/><path d=\"M8.500 20q4-5 7.800 0t7.700 0 7.700 0 7.800 0q1.500 4 1.500 8H7q0-4 1.500-8z\" fill=\"#ffd34f\"/><circle cx=\"16\" cy=\"36\" r=\"3\" fill=\"#fff\"/><circle cx=\"25\" cy=\"38\" r=\"3\" fill=\"#ff8fb8\"/><circle cx=\"33\" cy=\"35\" r=\"3\" fill=\"#fff\"/><circle cx=\"24\" cy=\"11\" r=\"3\" fill=\"#ff8fb8\"/></svg>", "chr": "<svg class=\"ic\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><rect x=\"20\" y=\"38\" width=\"8\" height=\"8\" rx=\"1.500\" fill=\"#8a5528\"/><path d=\"m24 6 11 14h-5l9 11h-5l7 9H7l7-9H9l9-11h-5z\" fill=\"#17803d\"/><path d=\"m24 1 2 4 4.500.6-3.300 3.100.8 4.400-4-2.100-4 2.100.8-4.400-3.300-3.100L22 5z\" fill=\"#ffc22e\"/><circle cx=\"21\" cy=\"21\" r=\"2.500\" fill=\"#ef3b3b\"/><circle cx=\"28\" cy=\"28\" r=\"2.500\" fill=\"#ffc22e\"/><circle cx=\"18\" cy=\"34\" r=\"2.500\" fill=\"#4cc3ff\"/><circle cx=\"31\" cy=\"36\" r=\"2.500\" fill=\"#ef3b3b\"/></svg>"};
// occasions and stories come from the Holiday movie maker prototype
const OCC={adv:['Cualquier día','Any day'],val:['San Valentín','Valentine’s Day'],pat:['San Patricio','St. Patrick’s Day'],eas:['Pascua','Easter'],chr:['Navidad','Christmas']};
const ST=[
 ['adv0','Salva a la princesa','Save the princess','Un villano, una torre alta y un rescate valiente.','A villain, a tall tower and a brave rescue.','crown'],
 ['adv1','El tesoro pirata','Pirate treasure','Un mapa secreto los lleva al otro lado del mar.','A secret map leads across the sea.','pirate'],
 ['adv2','Día de superhéroes','Superhero day','La ciudad necesita ayuda, y rápido.','The city needs help, and fast.','mask'],
 ['adv3','Cohete a la luna','Rocket to the moon','Un viaje entre las estrellas antes de dormir.','A bedtime trip among the stars.','helmet'],
 ['adv4','Rescate de dinosaurios','Dinosaur rescue','Un bebé dinosaurio perdido busca a su mamá.','A lost baby dinosaur needs its mom.','explorer'],
 ['val0','El corazón fugitivo','The runaway valentine','Una carrera contra el viento para entregar una tarjeta.','A windy chase to deliver one special card.',''],
 ['val1','La panadería del amor','The love potion bakery','Un error en la cocina llena el pueblo de corazones.','A kitchen mix-up fills the town with hearts.',''],
 ['pat0','El final del arcoíris','The end of the rainbow','Una búsqueda del tesoro con una linda sorpresa.','A treasure hunt with a warm surprise.',''],
 ['pat1','El baile del duende','The leprechaun’s dance','Unos zapatos mágicos que no paran de bailar.','Magic shoes will not stop dancing.',''],
 ['eas0','La gran búsqueda de huevos','The great egg hunt','Hay un huevo dorado que nadie encuentra.','One golden egg is harder to find than the rest.',''],
 ['eas1','El conejo necesita ayuda','The bunny needs help','El conejo de Pascua va tarde.','The Easter Bunny is running late.',''],
 ['chr0','La campana de Santa','Santa’s lost bell','Un viaje por la nieve para salvar la Nochebuena.','A snowy trip to save Christmas Eve.',''],
 ['chr1','El árbol que no prendía','The tree that would not light','Un gesto de cariño devuelve las luces.','A small kindness brings the lights back.','']
].map(([id,es,en,des,den,wear])=>({id,occ:id.slice(0,3),n:[es,en],d:[des,den],wear}));
const VIL=[['Dragon','Dragón','Dragon'],['Burglars','Ladrones','Burglars'],['Wizard','Mago','Wizard'],['Giant','Gigante','Giant'],['Robot','Robot','Robot']];
const STY=[['3d','Animación 3D','3D animated'],['clay','Plastilina','Clay'],['book','Cuento ilustrado','Storybook'],['paper','Papel recortado','Paper cutout']];
// ===== TOKENS =====
const PIC=2,COST={1:{'480p':100,'720p':180},2:{'480p':180,'720p':340}};
const PACKS=[[20,'$1.99','10 imágenes más','10 more pictures'],[110,'$9.99','Un video de 1 minuto en 480p y 5 imágenes','One 1-minute video in 480p, plus 5 pictures'],[200,'$17.99','Un video de 1 minuto en 720p, o de 2 minutos en 480p, y 10 imágenes','One 1-minute video in 720p, or 2 minutes in 480p, plus 10 pictures'],[400,'$33.99','Un video de 2 minutos en 720p, o tres de 1 minuto en 480p, e imágenes','One 2-minute video in 720p, or three 1-minute in 480p, plus pictures']];
const S={occ:'all',st:ST[0],tok:0,free:true,cast:[],perm:false,len:1,shape:'9:16',q:'480p',sty:'3d',vil:'Dragon',role:'princess',snd:'both',who:'',msg:'',more:false,err:''};
const video=()=>COST[S.len][S.q],royal=()=>S.st.wear==='crown';
const look=c=>[S.sty,royal()?(c===S.cast[0]?'crown':''):S.st.wear].join();
const todo=()=>S.cast.filter(c=>!c.paid.has(look(c))),picCost=()=>Math.max(0,todo().length-(S.free?1:0))*PIC;
const toks=n=>n+(n===1?' token':' tokens');
const SPARK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1q1.500 9.500 11 11-9.500 1.500-11 11Q10.500 13.500 1 12 10.500 10.500 12 1z" fill="currentColor"/></svg>';
const COIN='<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="11" cy="14.500" rx="9" ry="9" fill="#ff8a1a"/><path d="M12 6q2-6 10-4-3 6-10 4" fill="#39c26d"/><ellipse cx="7.500" cy="11.500" rx="2" ry="3" fill="#ffd08a"/></svg>';
const CAM='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 14h9l4-6h12l4 6h9v26H5z" fill="#ff8a1a" stroke="#ff8a1a" stroke-width="4" stroke-linejoin="round"/><circle cx="24" cy="26" r="9" fill="#fff"/><circle cx="24" cy="26" r="5" fill="#0f93ad"/></svg>';
const SND=on=>`<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="#fff"/>${on?'<path d="M16.500 9q2 3 0 6M19 6.500q4 5.500 0 11"/>':'<path d="m17 9 5 6m0-6-5 6"/>'}</svg>`;
const img=s=>`/media/stories/${s.id}.jpg`,vid=s=>`/media/stories/${s.id}.mp4`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=()=>innerWidth<=800;
const opts=(a,c)=>a.map(([v,es,en])=>`<option value="${v}" ${String(c)===String(v)?'selected':''}>${t(es,en)}</option>`).join('');
const sel=(id,es,en,a)=>`<label class="lab">${t(es,en)}<select class="f" id="${id}">${opts(a,S[id])}</select></label>`;
const roleName=i=>royal()?(i?t('Héroe','Hero'):S.role==='prince'?t('El príncipe','The prince'):t('La princesa','The princess')):i?t('Otra persona o mascota','Another person or pet'):t('Protagonista','Main character');

const ERR={not_enough_tokens:t('No tienes suficientes tokens.','You don’t have enough tokens.'),confirm_email:t('Primero confirma tu correo con el enlace que te enviamos.','Confirm your email first, using the link we sent you.'),suspended:t('Tu cuenta está en pausa. Entra a “Mi cuenta” para ver cómo escribirnos.','Your account is on hold. Open “My account” to see how to reach us.'),daily_limit:t('Llegaste al máximo de 60 imágenes por día. Sigue mañana.','You’ve reached 60 pictures today. Continue tomorrow.'),too_many_running:t('Ya tienes dos películas en proceso. Espera a que termine una.','Two of your movies are already being made. Wait for one to finish.'),slow_down:t('Demasiados intentos. Espera unos minutos.','Too many tries. Wait a few minutes.'),offline:t('No hay conexión. Revisa tu internet.','No connection. Check your internet.')};
const oops=e=>ERR[e.message]||t('Algo falló de nuestro lado. Prueba otra vez.','Something went wrong on our side. Try again.');
async function sync(){if(!ACC)return;if(!MV.has()){boss=null;S.tok=0;S.free=true;return}try{boss=await MV.rpc('me');S.tok=boss.tokens;S.free=boss.free}catch(e){if(e.message==='sign_in'){boss=null;S.tok=0;S.free=true}else throw e}}
function chrome(){
 $('close').textContent=t('← Ver otras historias','← See other stories');
 $('tok').innerHTML=COIN+toks(S.tok);$('tok').setAttribute('aria-label',toks(S.tok)+'. '+t('Comprar más','Buy more'));
 $('chips').innerHTML=`<button class="chip all" data-occ="all" aria-pressed="${S.occ==='all'}">${t('Todas','All')}</button>`+Object.entries(OCC).map(([k,v])=>`<button class="chip" data-occ="${k}" aria-pressed="${S.occ===k}">${ICON[k]||''}${t(...v)}</button>`).join('');
}
function grid(){
 $('grid').innerHTML=ST.filter(s=>S.occ==='all'||s.occ===S.occ).map((s,i)=>`<button class="tile ${i===0&&(S.occ==='all'||S.occ==='adv')?'big':''}" data-st="${s.id}" aria-pressed="${s===S.st}"><img src="${img(s)}" alt="" loading="lazy">${vid(s)?`<video src="${vid(s)}" muted loop playsinline preload="none"></video>`:''}<span class="in"><b>${t(...s.n)}</b><span>${t(...s.d)}</span></span></button>`).join('');
 eye.disconnect();if(!calm)document.querySelectorAll('.tile video').forEach(v=>eye.observe(v));
}
function form(){
 const s=S.st,n=S.cast.length;
 $('form').innerHTML=`<div class="pre">${vid(s)?`<video id="pv" src="${vid(s)}" poster="${img(s)}" muted loop playsinline ${calm?'controls':'autoplay'}></video><button class="snd" id="snd" aria-label="${t('Activar sonido','Turn sound on')}">${SND(false)}</button>`:`<img src="${img(s)}" alt="">`}<div class="in"><h2>${t(...s.n)}</h2><p class="sm">${t(...s.d)}</p></div></div>
 <div class="box"><h3>${t('Tus fotos','Your photos')}</h3><p class="dim sm">${royal()?t('Primero la princesa o el príncipe, después los héroes.','The princess or prince first, then the heroes.'):t('Una foto clara por persona o mascota, hasta cinco.','One clear photo per person or pet, up to five.')}</p>
 <div class="slots">${S.cast.map((c,i)=>`<div class="slot"><div class="ph"><img src="${c.p}" alt="${esc(c.n||roleName(i))}"><button class="x" data-del="${i}" aria-label="${t('Quitar foto','Remove photo')} ${i+1}"><i>×</i></button></div><input class="f" id="n${i}" maxlength="24" value="${esc(c.n)}" placeholder="${t('Nombre','Name')}" aria-label="${t('Nombre de','Name for')} ${roleName(i)}"></div>`).join('')}
 ${n<5?`<label class="add">${CAM}<span>${roleName(n)}</span><input type="file" id="file" accept="image/*" multiple aria-label="${t('Subir foto','Add photo')}: ${roleName(n)}"></label>`:''}</div>
 ${n?`<label class="chk"><input type="checkbox" id="perm" ${S.perm?'checked':''}><span>${t('Tengo permiso para usar estas fotos, también las de niños.','I have permission to use these photos, including any of children.')}</span></label>`:''}</div>
 ${royal()?`<div class="box"><div class="two">${sel('role','A quién salvan','Who gets saved',[['princess','Princesa','Princess'],['prince','Príncipe','Prince']])}${sel('vil','Villano','Villain',VIL)}</div></div>`:''}
 <div class="box"><div class="set">${sel('len','Duración','Length',[[1,'1 min','1 min'],[2,'2 min','2 min']])}${sel('shape','Forma','Shape',[['9:16','Vertical','Tall'],['16:9','Ancho','Wide']])}${sel('q','Calidad','Quality',[['480p','480p','480p'],['720p','720p','720p']])}</div></div>
 <details class="box" id="more" ${S.more?'open':''}><summary>${t('Mensaje, estilo y sonido','Message, style and sound')}</summary><label class="lab">${t('¿Para quién es?','Who is it for?')}<input class="f" id="who" maxlength="40" value="${esc(S.who)}" placeholder="${t('Abuela Rosa','Grandma Rose')}"></label><label class="lab">${t('Mensaje final','Closing message')}<input class="f" id="msg" maxlength="90" value="${esc(S.msg)}" placeholder="${t('¡Te queremos!','We love you!')}"></label>${sel('sty','Estilo','Style',STY)}${sel('snd','Sonido','Sound',[['both','Narración y música','Narration and music'],['music','Solo música','Music only']])}</details>`;
 foot();
}
function foot(){$('go').innerHTML=`${S.err?`<p class="err" role="alert">${S.err}</p>`:''}<button class="btn" id="make">${t('Crear película','Make my movie')} ${SPARK} ${picCost()+video()}</button><p class="dim sm">${S.free?t('Tu primera imagen es gratis','Your first picture is free'):t(`Tienes ${toks(S.tok)}`,`You have ${toks(S.tok)}`)}</p>`}
const all=()=>{chrome();grid();form()};
function pick(id){S.st=ST.find(s=>s.id===id);S.err='';document.querySelectorAll('.tile').forEach(b=>b.setAttribute('aria-pressed',b.dataset.st===id));form();$('form').scrollTop=0;if(small()){$('panel').classList.add('open');document.body.classList.add('lock');$('close').focus()}}
const shut=()=>{$('panel').classList.remove('open');document.body.classList.remove('lock');$('pv')?.pause()};

// ===== THE WORKFLOW (prototype): pictures -> customer approves -> video =====
let phase='',busy=new Set(),fin=false,run=0;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const head=(h)=>`<div class="hd"><h2>${h}</h2><button class="ghost" data-a="shut">${t('Cerrar','Close')}</button></div>`;
const steps=n=>`<ol class="steps">${[t('Imágenes','Pictures'),t('Tú apruebas','You approve'),t('Película','Movie')].map((x,i)=>`<li class="${i<n?'d':i===n?'n':''}">${x}</li>`).join('')}</ol>`;
const contact=()=>`<a class="btn" href="${document.querySelector('.logo').href}#talk">${t('Escríbenos','Contact us')}</a>`;
const packs=need=>SOON?`<ul class="dim">${PACKS.map(p=>`<li><b>${p[0]} tokens, ${p[1]}</b>: ${t(p[2],p[3])}</li>`).join('')}</ul><p class="demo">${t('Muy pronto. Todavía no vendemos tokens.','Coming soon. Tokens are not on sale yet.')}</p>${contact()}`:`<div class="packs">${PACKS.map((p,i)=>p[0]<need?'':`<div class="pack"><span><b>${p[0]} tokens</b><br><span class="dim sm">${t(p[2],p[3])}</span></span><button class="btn alt" style="background:var(--orange);color:#1d1000" data-buy="${i}" aria-label="${p[0]} tokens, ${p[1]}">${p[1]}</button></div>`).join('')}</div><p class="demo">${t('Demostración: los precios son ejemplos. No se cobra nada y los tokens son de prueba.','Demo: example prices. Nothing is charged and the tokens are pretend.')}</p>`;
function box(){
 const s=S.st,miss=todo().length,need=picCost()+video()-S.tok;let h='';
 if(phase==='sign'){const u=t('/cuenta/','/en/account/')+'?next=movies';h=head(t('Entra para seguir','Sign in to continue'))+`<p>${t('Tus tokens y tus películas se guardan en tu cuenta. Crearla es gratis y tu primera imagen también.','Your tokens and movies are kept in your account. Creating one is free, and so is your first picture.')}</p><p class="dim">${t('Tendrás que escoger tus fotos otra vez cuando vuelvas.','You’ll need to pick your photos again when you come back.')}</p><div class="two"><a class="btn alt" href="${u}#entrar">${t('Entrar','Sign in')}</a><a class="btn" href="${u}#crear">${t('Crear cuenta','Create account')}</a></div>`}
 if(phase==='stop')h=head(t('No pudimos seguir','We couldn’t continue'))+`<p role="alert">${S.why}</p>`;
 if(phase==='buy')h=head(t('Compra tokens','Get tokens'))+`<p>${t(`Tienes ${toks(S.tok)}. Una imagen cuesta ${PIC} y un video de 1 minuto, desde 100.`,`You have ${toks(S.tok)}. A picture costs ${PIC}, and a 1-minute video starts at 100.`)}</p>`+packs(0);
 if(phase==='soon')h=head(t('Muy pronto','Coming soon'))+`<img class="out" src="${img(s)}" alt=""><p>${t('Todavía no estamos haciendo películas en la página. Tus fotos no salieron de tu teléfono o computadora.','We are not making movies on this page yet. Your photos never left your phone or computer.')}</p>`+contact();
 if(phase==='pics'){
  h=head(busy.size?t('Convirtiendo tus fotos en personajes','Turning your photos into characters'):miss?t('Faltan tokens para seguir','You need more tokens to go on'):t('¿Se ven bien?','Do they look right?'))+steps(busy.size||miss?0:1)
  +`<div class="pics">${S.cast.map((c,i)=>{const b=busy.has(c),m=!b&&!c.paid.has(look(c));return `<div class="pic ${b?'busy':m?'wait':''}"><div class="ph"><img src="${c.p}" alt=""><span class="tag">${b?t('Creando...','Making...'):m?t('Pendiente','Waiting'):t('Aquí sale tu personaje','Your character goes here')+(c.v?' #'+(c.v+1):'')}</span></div><h3>${esc(c.n||roleName(i))}</h3>${b||m?'':`<button class="btn alt" data-again="${i}">${t('Otra imagen','New picture')} ${SPARK} ${PIC}</button>`}</div>`}).join('')}</div>`
  +(busy.size?'':need>0?`<p>${t(`Te faltan ${toks(need)} para ${miss?'las otras imágenes y ':''}tu película.`,`You need ${toks(need)} more for ${miss?'the other pictures and ':''}your movie.`)}</p>`+packs(need)
  :`<label class="chk"><input type="checkbox" id="fin" ${fin?'checked':''}><span>${t('Ya revisé los personajes. Entiendo que cuando empiece mi video no se puede cancelar, devolver ni repetir gratis.','I’ve checked the characters. I understand that once my video starts, it can’t be cancelled, refunded or redone for free.')}</span></label><button class="btn" data-a="film" ${fin?'':'disabled'}>${t('Me encantan, haz la película','I love them, make the movie')} ${SPARK} ${video()}</button>`);
 }
 if(phase==='film')h=`<h2>${t('Haciendo tu película','Making your movie')}</h2>`+steps(2)+`<img class="out" src="${img(s)}" alt=""><div class="barr"><i id="bar"></i></div><p id="say"></p>`;
 if(phase==='done')h=head(t('¡Tu película está lista!','Your movie is ready!'))+steps(3)+(vid(s)?`<video class="out" src="${vid(s)}" poster="${img(s)}" controls playsinline></video>`:`<img class="out" src="${img(s)}" alt="">`)
  +`<p class="demo">${t('Demostración: esta es la muestra de la historia, no un video con tus fotos. Todavía no se crea ningún video.','Demo: this is the story’s sample, not a video of your photos. No video is being made yet.')}</p><div class="two"><button class="btn alt" data-a="redo">${t('Hacerla otra vez','Make it again')} ${SPARK} ${video()}</button><button class="btn" data-a="shut">${t('Otra historia','Another story')}</button></div>`;
 $('box').innerHTML=h;chrome();foot();
}
async function pictures(only){
 const me=++run,list=[];
 for(const c of only||todo()){const p=only||!S.free?PIC:0;if(p&&(S.tok<p||(S.tok>=video()&&S.tok-p<video())))break;if(ACC){try{const r=await MV.rpc('start_picture',{p_story:S.st.id,p_style:S.sty});S.tok=r.tokens;S.free=false;if(MV.DEMO)MV.dev('finish',{order:r.order}).catch(()=>{})}catch(e){if(e.message==='sign_in'){await sync();phase='sign'}else{phase='stop';S.why=oops(e)}return box()}}else{S.tok-=p;if(!p)S.free=false}list.push(c)}
 list.forEach(c=>busy.add(c));box();
 for(const c of list){await wait(900);busy.delete(c);if(only)c.v++;else c.paid.add(look(c));fin=false;if(me===run)box()}
}
async function film(){
 if(ACC){try{const r=await MV.rpc('start_video',{p_story:S.st.id,p_minutes:S.len,p_quality:S.q,p_options:{shape:S.shape,style:S.sty,villain:S.vil,role:S.role,sound:S.snd,who:S.who,message:S.msg}});S.tok=r.tokens;if(MV.DEMO)MV.dev('finish',{order:r.order}).catch(()=>{})}catch(e){if(e.message==='sign_in'){await sync();phase='sign'}else{phase='stop';S.why=oops(e)}return box()}}else S.tok-=video();
 phase='film';box();
 const say=[t('Preparando las escenas','Setting up the scenes'),t('Animando a tus personajes','Animating your characters'),t('Poniendo voces y música','Adding voices and music'),t('Uniendo todo','Putting it all together')];
 for(let i=0;i<4;i++){$('say').textContent=say[i];await wait(60);$('bar').style.width=(i+1)*25+'%';await wait(1100)}
 phase='done';fin=false;box();
}
async function make(){
 const n=S.cast.length;S.err=!n?t('Sube al menos una foto.','Add at least one photo.'):royal()&&n<2?t('Esta historia necesita a alguien que salvar y un héroe. Sube otra foto.','This story needs someone to save and a hero. Add another photo.'):!S.perm?t('Marca que tienes permiso para usar las fotos.','Tick that you have permission to use the photos.'):'';
 foot();if(S.err){$(n&&!(royal()&&n<2)?'perm':'file').focus();return}
 if(SOON){phase='soon';box();$('dlg').showModal();return}
 if(ACC){try{await sync()}catch(e){S.err=oops(e);return foot()}if(!boss){phase='sign';box();$('dlg').showModal();return}}
 phase='pics';fin=false;box();if(!$('dlg').open)$('dlg').showModal();pictures();
}
async function files(fs){
 let bad=false;
 for(const f of [...fs].slice(0,5-S.cast.length)){try{if(f.size>25e6||!f.type.startsWith('image/'))throw 0;const b=await createImageBitmap(f),k=document.createElement('canvas'),z=Math.min(b.width,b.height);k.width=k.height=360;k.getContext('2d').drawImage(b,(b.width-z)/2,(b.height-z)/3,z,z,0,0,360,360);S.cast.push({n:'',p:k.toDataURL('image/jpeg',.85),paid:new Set(),v:0})}catch{bad=true}}
 S.err=bad?t('No se pudo abrir esa foto. Prueba con un JPG o PNG de menos de 25 MB.','That photo could not be opened. Try a JPG or PNG under 25 MB.'):'';form();
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.st)return pick(d.st);
 if(d.occ){S.occ=d.occ;chrome();grid();document.querySelector(`[data-occ=${d.occ}]`).focus();return}
 if(d.del){S.cast.splice(+d.del,1);S.err='';form();($('file')||$('make')).focus();return}
 if(d.buy){if(ACC){if(!boss){phase='sign';return box()}b.disabled=true;try{S.tok=(await MV.dev('buy',{pack:'p'+PACKS[d.buy][0]})).tokens}catch(e){phase='stop';S.why=oops(e);return box()}}else S.tok+=PACKS[d.buy][0];if(phase==='buy'){$('dlg').close();chrome();foot()}else todo().length?pictures():box();return}
 if(d.again){const c=S.cast[d.again];if(S.tok-PIC<video()){phase='buy';box();return}return pictures([c])}
 if(d.a==='shut')return $('dlg').close();if(d.a==='film'&&fin&&S.tok>=video())return film();if(d.a==='redo'){phase='pics';return box()}
 if(b.id==='make')return make();if(b.id==='close'){shut();document.querySelector(`[data-st=${S.st.id}]`)?.focus();return}
 if(b.id==='tok'){phase='buy';box();$('dlg').showModal();return}
 if(b.id==='snd'){const v=$('pv');v.muted=!v.muted;v.play();b.innerHTML=SND(!v.muted);b.setAttribute('aria-label',v.muted?t('Activar sonido','Turn sound on'):t('Quitar sonido','Turn sound off'));return}
});
document.addEventListener('input',e=>{const x=e.target;if(x.id==='who'||x.id==='msg')S[x.id]=x.value;else if(/^n\d$/.test(x.id))S.cast[x.id[1]].n=x.value});
document.addEventListener('change',e=>{const x=e.target;
 if(x.id==='file')return files(x.files);if(x.id==='perm'){S.perm=x.checked;S.err='';return foot()}if(x.id==='fin'){fin=x.checked;document.querySelector('[data-a=film]').disabled=!fin;return}
 if(x.tagName==='SELECT'){S[x.id]=x.id==='len'?+x.value:x.value;if(x.id==='role'){form();$('role').focus()}else foot()}});
$('form').addEventListener('toggle',e=>{if(e.target.id==='more')S.more=e.target.open},true);
$('dlg').addEventListener('cancel',e=>{if(phase==='film')e.preventDefault()});
$('dlg').addEventListener('close',()=>{$('dlg').querySelector('video')?.pause();chrome();foot()});
['dragover','dragleave','drop'].forEach(n=>document.addEventListener(n,e=>{const a=e.target.closest?.('.add');if(a){a.classList.toggle('drag',n==='dragover')}}));
// every clip on screen plays by itself, muted, and rests when it scrolls away
const eye=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting)v.play().catch(()=>{});else v.pause()}),{threshold:.2});
document.addEventListener('playing',e=>e.target.closest('.tile')?.classList.add('play'),true);
document.addEventListener('error',e=>{if(e.target.matches?.('.tile video'))e.target.remove();if(e.target.id==='pv'){e.target.outerHTML=`<img src="${img(S.st)}" alt="">`;$('snd')?.remove()}},true);
const q=new URLSearchParams(location.search),h=q.get('hol');if(OCC[h]){S.occ=h;S.st=ST.find(s=>s.occ===h)}
const one=ST.find(s=>s.id===q.get('story'));if(one)S.st=one;
addEventListener('resize',chrome);all();
if(ACC)sync().then(()=>{chrome();foot()}).catch(()=>{});
}
