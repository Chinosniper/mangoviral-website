{
// ===== CONTACT: fill these in before publishing =====
const EMAIL = 'hola@mangoviral.com';
const FORM=true, SB='https://xobkqpjehubncpvrgflz.supabase.co', KEY='sb_publishable_sO6eRL3VynfKzo24p5Y4Bw_uTmRk8_M';  // where the questions are sent
const INSTAGRAM = 'mangoviralnyc';  // name without the @
// ====================================================
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
$('#contact').innerHTML=[['Instagram','https://www.instagram.com/',INSTAGRAM],['Facebook','https://www.facebook.com/','mangoviralnyc'],['TikTok','https://www.tiktok.com/@','mangoviralnyc']].filter(x=>x[2]).map(x=>`<a class="btn" href="${x[1]+x[2]}" target="_blank" rel="noopener">${x[0]}</a>`).join('');

// ===== TOP SLIDES: the teacher ad, the billboard ad, the walking mango, then from the start again =====
const stage=$('#stage'), vids=[$('#ad'),$('#sign'),$('#walk')], again=$('#again'), pz=$('#pz');
const tall=matchMedia('(max-width:800px) and (orientation:portrait)'), en=document.documentElement.lang==='en'?'-en':'', src=()=>[(tall.matches?'/media/mango-tall-v3':'/media/mango-wide-v2')+en+'.mp4',(tall.matches?'/media/letrero-tall':'/media/letrero-wide')+en+'.mp4',tall.matches?'/media/walk-tall.mp4':'/media/walk2.mp4'], after=i=>(i+1)%vids.length;
let cur=0, held=matchMedia('(prefers-reduced-motion:reduce)').matches, seen=true, next=0;
const load=n=>{const s=src()[n];if(vids[n].dataset.s!==s){vids[n].dataset.s=s;vids[n].src=s;vids[n].classList.remove('ok')}};
const ui=()=>{const v=vids[cur];again.classList.toggle('live',!v.muted&&!v.paused);again.classList.toggle('snd',!v.muted);again.setAttribute('aria-pressed',!v.muted);pz.classList.toggle('held',held);pz.setAttribute('aria-pressed',held)};
const play=async()=>{const v=vids[cur];if(held||!seen||document.hidden)return ui();
 try{await v.play()}catch(e){if(e.name==='NotAllowedError'){if(!v.muted){v.muted=true;return play()}held=true}}ui()};
const slideTo=(n,sound)=>{clearTimeout(next);const was=vids[cur];if(n!==cur)was.pause();cur=n;load(n);const v=vids[n];v.muted=!sound;v.volume=1;if(v.readyState)v.currentTime=0;
 all('.slide').forEach((s,i)=>s.classList.toggle('on',i===n));all('.dot').forEach((d,i)=>i===n?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'));return play()};
vids.forEach((v,i)=>{v.onplaying=()=>{v.classList.add('ok');ui();if(i<2)setTimeout(()=>{if(i===cur)load(after(i))},i?9000:12000)};v.onpause=ui;
 // with sound on, all play once with sound and then it goes quiet again
 v.onended=()=>{if(i!==cur)return;const s=!v.muted&&i<2;next=setTimeout(()=>slideTo(after(i),s),i===2?1400:250)};
 v.onerror=()=>{if(i===cur&&v.dataset.s)next=setTimeout(()=>{const n=[1,2].map(k=>(i+k)%3).find(k=>!vids[k].error);if(n!==undefined)slideTo(n)},1500)};
 v.onclick=()=>pz.click()});
all('.dot').forEach(d=>d.onclick=()=>{held=false;slideTo(+d.dataset.go,!vids[cur].muted)});
pz.onclick=()=>{held=!held;if(held){clearTimeout(next);vids[cur].pause();ui()}else{const v=vids[cur];load(cur);v.ended?slideTo(after(cur),!v.muted):play()}};
again.onclick=()=>{if(!vids[cur].muted&&!vids[cur].paused){vids[cur].muted=true;return ui()}
 held=false;all('.shot video').forEach(v=>v.pause());stage.scrollIntoView({block:'center'});slideTo(0,true)};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)play();else{const v=vids[cur];v.muted=true;v.pause()}},{threshold:.15}).observe(stage);
document.addEventListener('visibilitychange',()=>document.hidden?vids[cur].pause():play());
tall.addEventListener('change',()=>{if(vids[0].dataset.s)slideTo(cur)});
if(!held)slideTo(0);else ui();
all('.shot').forEach(s=>{const v=s.querySelector('video');
 s.querySelector('.play').onclick=()=>{s.classList.add('on');v.controls=true;v.play();v.focus()};
 v.onplay=()=>{vids.forEach(x=>{x.muted=true});ui();all('.shot video').forEach(o=>o!==v&&o.pause())};
 // paused: show the still picture again, and pick up where it stopped on the next play
 let at=0;const rest=()=>{s.classList.remove('on');v.controls=false;v.load()};
 v.onpause=()=>setTimeout(()=>{if(v.paused&&!v.ended&&!v.seeking&&v.currentTime>.3){at=v.currentTime;rest()}},350);
 v.onloadedmetadata=()=>{if(at){v.currentTime=at;at=0}};
 v.onended=()=>{at=0;rest()}});

// ===== SEASON CARDS: each plays its sample clips one after another while it is on screen =====
{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{v.dataset.in=on?1:'';if(on&&!calm)v.play().catch(()=>{});else v.pause()}),{threshold:.3});
all('.mov video').forEach(v=>{const c=v.dataset.c.split(',');let i=0;v.muted=true;
 v.onended=()=>{i=(i+1)%c.length;const p=new Image(),go=()=>{v.poster=p.src;v.src='/media/stories/'+c[i]+'.mp4';if(v.dataset.in)v.play().catch(()=>{})};p.onload=p.onerror=go;p.src='/media/stories/'+c[i]+'.jpg'};
 io.observe(v)})}

// ===== SURVEY =====
const icon=n=>all('.get li .ic')[n].outerHTML;
const biz={k:'biz',q:['¿Qué tipo de negocio tienes?','What kind of business do you have?'],o:[['Restaurante o comida','Restaurant or food'],['Bienes raíces','Real estate'],['Villa, hotel o eventos','Villa, hotel or events'],['Tienda o productos','Shop or products'],['Servicios profesionales','Professional services'],['Otro','Something else']]};
const where={k:'where',multi:1,q:['¿Dónde lo vas a usar?','Where will you use it?'],o:[['Instagram','Instagram'],['TikTok','TikTok'],['WhatsApp','WhatsApp'],['Facebook','Facebook'],['YouTube','YouTube'],['Mi página web','My website']]};
const have={k:'have',multi:1,q:['¿Qué tienes ya?','What do you already have?'],o:[['Logo','Logo'],['Fotos','Photos'],['Videos','Videos'],['Nada todavía','Nothing yet']],none:3};
const when={k:'when',q:['¿Para cuándo lo necesitas?','When do you need it?'],o:[['Esta semana','This week'],['Este mes','This month'],['Tengo una fecha especial','I have a specific date'],['Sin prisa','No rush']]};
const lang={k:'lang',q:['¿En qué idioma?','Which language?'],o:[['Español','Spanish'],['Inglés','English'],['Los dos','Both']]};
const want={k:'want',q:['¿Qué quieres?','What do you want?'],ids:['ad','logo','pop','web','invite','movie','unsure'],o:[['Un anuncio para redes','A social media ad'],['Mi logo animado','My logo animated'],['Que mi producto salte de la pantalla','My product popping out'],['Una página para mi negocio','A landing page for my business'],['Una invitación para un evento','An event invitation'],['Una película 3D con mis fotos','A 3D movie with my photos'],['No sé, ayúdenme','Not sure, help me']]};
const paths={
 ad:[biz,{k:'star',q:['¿Quién sale en el anuncio?','Who appears in the ad?'],o:[['Yo o mi equipo','Me or my team'],['Un personaje inventado','A made-up character'],['Solo el producto o el lugar','Just the product or place'],['No sé todavía','Not sure yet']]},where,lang,have,when],
 logo:[{k:'file',q:['¿Tienes tu logo?','Do you have your logo?'],o:[['Sí, en buena calidad','Yes, in good quality'],['Solo una foto o captura','Only a photo or screenshot'],['Todavía no tengo','I don\'t have one yet']]},{k:'style',q:['¿Cómo te lo imaginas?','How do you picture it?'],o:[['Un personaje lo presenta','A character presents it'],['Las letras saltan','The letters pop out'],['Algo elegante y sencillo','Something simple and elegant'],['Sorpréndanme','Surprise me']]},where,when],
 pop:[{k:'thing',q:['¿Qué quieres mostrar?','What do you want to show?'],o:[['Un producto','A product'],['Mi local o propiedad','My place or property'],['Comida','Food'],['Un vehículo','A vehicle'],['Otra cosa','Something else']]},{k:'many',q:['¿Cuántas cosas quieres mostrar?','How many things do you want to show?'],o:[['Una','One'],['De 2 a 5','2 to 5'],['Más de 5','More than 5']]},{...have,o:[['Logo','Logo'],['Fotos claras','Clear photos'],['Videos','Videos'],['Nada todavía','Nothing yet']]},where,when],
 web:[biz,{k:'goalw',q:['¿Para qué la necesitas?','What do you need it for?'],o:[['Que me contacten','Get people to contact me'],['Recibir reservas','Get bookings'],['Mostrar mis productos','Show my products'],['Un evento o una oferta','An event or an offer']]},{k:'dom',q:['¿Ya tienes un dominio (.com)?','Do you already have a domain (.com)?'],o:[['Sí','Yes'],['No','No'],['No sé qué es','Not sure what that is']]},lang,have,when],
 invite:[{k:'party',q:['¿Qué vas a celebrar?','What are you celebrating?'],o:[['Cumpleaños','Birthday'],['Quinceañera','Quinceañera'],['Boda','Wedding'],['Baby shower','Baby shower'],['Graduación','Graduation'],['Otro evento','Another event']]},{k:'day',q:['¿Cuándo es el evento?','When is the event?'],o:[['En menos de 2 semanas','In less than 2 weeks'],['En 2 a 6 semanas','In 2 to 6 weeks'],['Más adelante','Later than that']]},{k:'cast',q:['¿Quién sale en la invitación?','Who appears in the invitation?'],o:[['El festejado como personaje 3D','The guest of honor as a 3D character'],['Fotos reales','Real photos'],['Solo la decoración','Just the decorations'],['No sé todavía','Not sure yet']]},{k:'rsvp',q:['¿Quieres también una página del evento?','Would you like an event page too?'],o:[['Sí, con mapa y para confirmar','Yes, with a map and RSVP'],['No, solo el video','No, just the video'],['No sé todavía','Not sure yet']]},lang],
 unsure:[biz,{k:'goal',q:['¿Qué quieres lograr?','What do you want to achieve?'],o:[['Que me escriban más clientes','Get more customers to message me'],['Lanzar algo nuevo','Launch something new'],['Que me conozcan','Get known'],['Verme más profesional','Look more professional']]},have,when]};
const about={k:'about',q:['¿Cómo te llamas?','What\'s your name?']};
let A={},step=0,copyText='',failed=false; const quiz=$('#quiz');
const l=()=>document.documentElement.lang=='en'?1:0, t=(e,n)=>l()?n:e;
const steps=()=>[want,...(A.want==null?[]:paths[want.ids[A.want]]),about];
const say=q=>{const v=A[q.k];return v==null?'':[].concat(v).map(i=>q.o[i][l()]).join(', ')};
const rows=()=>[...steps().slice(0,-1).map(q=>[q.q[l()],say(q)]),[t('Nombre','Name'),A.name||''],[want.ids[A.want]=='invite'?t('Festejado o evento','Guest of honor or event'):t('Negocio','Business'),A.shop||''],[t('Detalles','Details'),A.more||'']].filter(x=>x[1]);
const esc=x=>x.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
function draw(focus){
 const S=steps(), q=S[step], total=A.want==null?7:S.length;
 const pct=Math.round(100*Math.min(step,total)/total);
 let h=`<div class="bar" role="progressbar" aria-label="${t('Avance','Progress')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${Math.max(pct,4)}%"></i></div>`;
 const back=step?`<button type="button" class="btn back" data-back>${t('Atrás','Back')}</button>`:'';
 if(!q){ // summary
  h+=`<h3 tabindex="-1">${t('Listo. ¿Está todo bien?','Done. Does this look right?')}</h3><dl class="sum">${rows().map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  const msg=(want.ids[A.want]=='invite'?t('Hola MangoViral, quiero una invitación para mi evento.','Hi MangoViral, I want an invitation for my event.'):want.ids[A.want]=='web'?t('Hola MangoViral, quiero una página para mi negocio.','Hi MangoViral, I want a landing page for my business.'):t('Hola MangoViral, quiero un video.','Hi MangoViral, I want a video.'))+'\n\n'+rows().map(([a,b])=>a+' '+b).map((x,i)=>'• '+x).join('\n');
  if(FORM&&!failed)h+=`<div class="foot">${back}<button type="button" class="btn next" id="send">${t('Enviar','Send')}</button></div>`;
  else{if(failed)h+=`<p class="err" role="alert">${t('No se pudo enviar. Mándalo por correo y nos llega igual.','It could not be sent. Email it instead and we still get it.')}</p>`;
  h+=`<p class="tip">${t('Se abre tu correo con todo escrito. Solo dale a enviar.','Your email opens with everything filled in. Just hit send.')}</p><div class="foot">${back}<a class="btn next" href="mailto:${EMAIL}?subject=${encodeURIComponent('🥭 MANGOVIRAL.COM | '+t('NUEVO PEDIDO','NEW REQUEST')+': '+say(want).toUpperCase()+' | '+(A.shop||A.name||''))}&body=${encodeURIComponent(msg.replace(/\n/g,'\r\n'))}">${t('Enviar por correo','Send by email')}</a></div><p class="tip">${t('¿No se abrió? Copia tus respuestas y envíalas a','Didn’t open? Copy your answers and send them to')} <b>${EMAIL}</b></p><button type="button" class="btn back" id="copy">${t('Copiar respuestas','Copy answers')}</button>`;}
  copyText=msg;
 }else if(q===about){
  h+=`<h3 tabindex="-1">${q.q[l()]}</h3><label for="qn">${t('Tu nombre','Your name')}</label><input id="qn" autocomplete="given-name" maxlength="60" value="${esc(A.name||'')}"><p class="err" id="qe" role="alert" hidden>${t('Escribe tu nombre para seguir.','Enter your name to continue.')}</p>${FORM?`<label for="qc">${t('Tu correo','Your email')}</label><input id="qc" type="email" inputmode="email" autocomplete="email" maxlength="120" value="${esc(A.mail||'')}"><p class="err" id="qx" role="alert" hidden>${t('Escribe un correo válido para responderte.','Enter a valid email so we can reply.')}</p><input id="qt" tabindex="-1" autocomplete="off" aria-hidden="true" class="trap">`:''}<label for="qs">${want.ids[A.want]=='invite'?t('Nombre del festejado o del evento (opcional)','Name of the guest of honor or event (optional)'):t('Nombre del negocio (opcional)','Business name (optional)')}</label><input id="qs" autocomplete="${want.ids[A.want]=='invite'?'off':'organization'}" maxlength="80" value="${esc(A.shop||'')}"><label for="qm">${t('¿Algo más? (opcional)','Anything else? (optional)')}</label><textarea id="qm" maxlength="400">${esc(A.more||'')}</textarea><div class="foot">${back}<button class="btn next">${t('Ver mis respuestas','Review my answers')}</button></div>`;
 }else{
  const on=i=>[].concat(A[q.k]??[]).includes(i);
  h+=`<h3 tabindex="-1">${q.q[l()]}</h3>${q.multi?`<p class="tip">${t('Puedes elegir varias.','Choose as many as you like.')}</p>`:''}<div class="opts">${q.o.map((o,i)=>`<button type="button" class="opt" data-i="${i}" aria-pressed="${on(i)}">${q===want?(i<5?icon(i):$(i==5?'nav a.mv .ic':'nav a:last-child .ic').outerHTML):''}<span>${o[l()]}</span></button>`).join('')}</div><div class="foot">${back}${q.multi?`<button class="btn next">${t('Seguir','Next')}</button>`:''}</div>`;
 }
 quiz.innerHTML=h; if(focus)quiz.querySelector('h3').focus({preventScroll:true});
}
const keep=()=>{if($('#qn')){A.name=$('#qn').value.trim();A.shop=$('#qs').value.trim();A.more=$('#qm').value.trim();if(FORM){A.mail=$('#qc').value.trim();A.trap=$('#qt').value}}};
const choose=i=>{if(A.want!==i)A={want:i,mail:A.mail,name:A.name,shop:A.shop,more:A.more}};
const go=n=>{step=n;draw(true);if(quiz.getBoundingClientRect().top<0)quiz.scrollIntoView()};
quiz.onclick=async e=>{const cp=e.target.closest('#copy');if(cp){try{await navigator.clipboard.writeText(copyText);cp.textContent=t('Copiado','Copied')}catch{cp.textContent=t('No se pudo copiar','Could not copy')}return}
 const sb=e.target.closest('#send');if(sb){sb.disabled=true;sb.textContent=t('Enviando…','Sending…');try{const c=new AbortController();setTimeout(()=>c.abort(),15000);
  const r=await fetch(SB+'/rest/v1/rpc/send_request',{method:'POST',signal:c.signal,headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({p_name:A.name,p_email:A.mail,p_kind:say(want),p_body:copyText.slice(0,3000),p_lang:t('es','en'),p_trap:A.trap||''})});if(!r.ok)throw 0;
  const n=esc(A.name);A={};step=0;quiz.innerHTML=`<h3 tabindex="-1">${t('¡Ya nos llegó','We got it')}, ${n}!</h3><p>${t('El mango lo va a leer y te contestamos por correo.','The mango is on it. We’ll answer you by email.')}</p><div class="foot"><button type="button" class="btn back" id="more">${t('Pedir otra cosa','Ask for something else')}</button></div>`;quiz.querySelector('h3').focus({preventScroll:true})}
  catch{failed=true;draw(true)}return}
 if(e.target.closest('#more')){failed=false;draw(true);return}
 const o=e.target.closest('.opt');
 if(e.target.closest('[data-back]')){keep();return go(step-1)}
 if(!o)return; const q=steps()[step], i=+o.dataset.i;
 if(q===want&&want.ids[i]=='movie'){location.href=$('nav a.mv').href;return}
 if(!q.multi){q===want?choose(i):A[q.k]=i;return go(step+1)}
 let v=A[q.k]||[]; v=v.includes(i)?v.filter(x=>x!==i):i===q.none?[i]:[...v.filter(x=>x!==q.none),i];
 A[q.k]=v.sort((a,b)=>a-b); all('#quiz .opt').forEach((b,j)=>b.setAttribute('aria-pressed',v.includes(j)))};
quiz.onsubmit=e=>{e.preventDefault();const q=steps()[step];if(!q)return;keep();
 if(q===about&&!A.name){$('#qe').hidden=false;$('#qn').focus();return}
 if(q===about&&FORM&&!/^[^@\s<>",;]+@[^@\s<>",;]+\.[a-z]{2,}$/i.test(A.mail)){$('#qx').hidden=false;$('#qc').focus();return}
 if(q===about||q.multi)go(step+1)};
all('.want').forEach(b=>b.onclick=()=>{keep();choose(want.ids.indexOf(b.dataset.want));step=1;draw();$('#talk').scrollIntoView();quiz.querySelector('h3').focus({preventScroll:true})});
{const w=want.ids.indexOf(new URLSearchParams(location.search).get('want'));if(w>=0&&want.ids[w]!='movie'){choose(w);step=1}}
draw();

const tabs=all('nav a'), secs=tabs.map(a=>(a.dataset.sec=='#get'&&$('#ideas'))||$(a.dataset.sec||a.hash||'#season'));
const mark=()=>{let k=0;secs.forEach((x,i)=>{if(x.getBoundingClientRect().top<innerHeight*.45)k=i});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)k=secs.length-1;
 tabs.forEach((a,i)=>{a.classList.toggle('on',i==k);i==k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})};
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();

// ===== SAMPLE ADS: the typed business name goes up on the billboard; clips play only while they are on screen =====
if($('#ideas')){const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, inp=$('#bn'), a=$('.sign .l1'), b=$('.sign .l2'), pa=a.firstElementChild, pb=b.firstElementChild;
const fit=(x,w,max)=>{x.style.fontSize='100px';const n=x.getComputedTextLength();x.style.fontSize=Math.min(max,n?w/n*100:max)+'px'};
const put=()=>{const s=(inp.value.trim().replace(/\s+/g,' ')||t('Tu negocio aquí','Your name here')).toLocaleUpperCase(), w=s.split(' ');let one=s,two='';
 if(s.length>10&&w.length>1){let best=99;for(let i=1;i<w.length;i++){const p=w.slice(0,i).join(' '),q=w.slice(i).join(' '),d=Math.abs(p.length-q.length*1.3)+(/ (LA|EL|LOS|LAS|DE|DEL|Y|THE|OF|AND|&)$/.test(p)?6:0);if(d<best){best=d;one=p;two=q}}}
 pa.setAttribute('href',two?'#arcA':'#arc1');pa.textContent=one;pb.textContent=two;fit(a,366,two?78:92);if(two)fit(b,two.length<5?150:205,74)};
inp.oninput=put;put();document.fonts&&document.fonts.ready.then(put);
$('#name').onsubmit=e=>{e.preventDefault();keep();choose(want.ids.indexOf('ad'));if(inp.value.trim())A.shop=inp.value.trim();step=1;draw();$('#talk').scrollIntoView();quiz.querySelector('h3').focus({preventScroll:true})};
const io=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on&&!calm)v.play().then(()=>v.classList.add('ok')).catch(()=>{});else v.pause()}),{threshold:.35});
all('#ideas video').forEach(v=>{v.muted=true;io.observe(v)})}
}
