{
const $=i=>document.getElementById(i),A=$('acc'),en=document.documentElement.lang==='en',t=(a,b)=>en?b:a,esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const TERMS='2026-12-31',P=A.dataset;let mail='',me=null,recover=false;
const next=()=>{const n=new URLSearchParams(location.search).get('next');return n==='movies'?P.movies:''};
const SAY={invalid_credentials:t('No encontramos una cuenta con ese correo y esa contraseña.','We couldn’t find an account with that email and password.'),email_not_confirmed:t('Falta confirmar tu correo. Abre el enlace que te enviamos.','Your email isn’t confirmed yet. Open the link we sent you.'),
 slow_down:t('Demasiados intentos. Espera unos minutos y prueba otra vez.','Too many tries. Wait a few minutes and try again.'),offline:t('No hay conexión. Revisa tu internet y prueba otra vez.','No connection. Check your internet and try again.'),
 weak_password:t('Esa contraseña es fácil de adivinar. Usa otra más larga.','That password is easy to guess. Use a longer one.'),same_password:t('Esa ya es tu contraseña. Escoge otra.','That is already your password. Choose a new one.'),
 sign_in:t('Tu sesión terminó. Entra otra vez.','Your session ended. Please sign in again.'),order_running:t('Espera a que termine tu película y después borra la cuenta.','Wait until your movie is finished, then delete the account.'),
 bad_name:t('Escribe tu nombre.','Enter your name.'),password_again:t('Escribe tu contraseña otra vez.','Enter your password again.')};
const say=e=>SAY[e.message]||t('Algo falló de nuestro lado. Prueba otra vez en un momento.','Something went wrong on our side. Try again in a moment.');
const EASY=/^(.)\1+$|password|contrase|12345|qwerty|mangoviral|abcdef|iloveyou|teamo/i;
const badPass=(p,m)=>p.length<10?t('Usa al menos 10 letras o números.','Use at least 10 characters.'):p.length>72?t('Usa 72 letras o menos.','Use 72 characters or fewer.'):EASY.test(p)||(m&&p.toLowerCase().includes(m.split('@')[0].toLowerCase())&&m.split('@')[0].length>3)?SAY.weak_password:'';
const f=(id,label,type,ac,x='')=>`<label class="lab" for="${id}">${label}</label><input class="f" id="${id}" name="${id}" type="${type}" autocomplete="${ac}" ${x} aria-describedby="e-${id}"><p class="bad" id="e-${id}"></p>`;
const pw=(id,label,ac,hint='')=>`<label class="lab" for="${id}">${label}</label><div class="pw"><input class="f" id="${id}" type="password" autocomplete="${ac}" maxlength="72" aria-describedby="${hint?'h-'+id+' ':''}e-${id}"><button type="button" class="eye" data-eye="${id}" aria-pressed="false">${t('Ver','Show')}</button></div>${hint?`<p class="hint" id="h-${id}">${hint}</p>`:''}<p class="bad" id="e-${id}"></p>`;
const chk=(id,h)=>`<label class="chk"><input type="checkbox" id="${id}" aria-describedby="e-${id}"><span>${h}</span></label><p class="bad" id="e-${id}"></p>`;
const go=l=>`<p class="bad top" id="e-all" role="alert"></p><button class="btn" type="submit">${l}</button>`;
const demo=()=>MV.DEMO?`<p class="demo">${t('Prueba en esta computadora: no se envía ningún correo de verdad.','Practice on this computer: no real email is sent.')} <a href="/dev/mail" target="_blank" rel="noopener">${t('Abrir el correo de prueba','Open the practice inbox')}</a></p>`:'';
const HINT=t('Al menos 10 letras o números. Una frase corta es fácil de recordar.','At least 10 characters. A short phrase is easy to remember.');
const tabs=c=>`<div class="tabs"><a href="#entrar"${c?'':' aria-current="page"'}>${t('Iniciar sesión','Log in')}</a><a href="#crear"${c?' aria-current="page"':''}>${t('Crear cuenta','Sign up')}</a></div>`;
const view={
 entrar:()=>`${tabs(0)}<h1>${t('Hola de nuevo','Welcome back')}</h1><form id="fm" novalidate>${f('mail',t('Correo','Email'),'email','username','maxlength="254" inputmode="email"')}${pw('pass',t('Contraseña','Password'),'current-password')}<div class="row">${chk('keep',t('Recordarme','Remember me'))}<a href="#olvide">${t('Olvidé mi contraseña','Forgot password?')}</a></div>${go(t('Iniciar sesión','Log in'))}</form>`,
 crear:()=>`${tabs(1)}<h1>${t('Crea tu cuenta','Create your account')}</h1><p class="lead">${t('Guarda tus tokens y tus películas en un solo lugar.','Keep your tokens and movies in one place.')}</p><form id="fm" novalidate>${f('name',t('Nombre','Name'),'text','name','maxlength="60"')}${f('mail',t('Correo','Email'),'email','username','maxlength="254" inputmode="email"')}${pw('pass',t('Contraseña','Password'),'new-password',HINT)}${chk('adult',t('Tengo 18 años o más.','I am 18 or older.'))}${chk('terms',t(`Acepto los <a href="${P.terms}" target="_blank">términos</a> y las <a href="${P.rules}" target="_blank">reglas de la cuenta</a>, y leí la <a href="${P.privacy}" target="_blank">página de privacidad</a>.`,`I accept the <a href="${P.terms}" target="_blank">terms</a> and the <a href="${P.rules}" target="_blank">account rules</a>, and I have read the <a href="${P.privacy}" target="_blank">privacy page</a>.`))}${chk('news',t('Quiero recibir historias nuevas y ofertas por correo (opcional).','Email me new stories and offers (optional).'))}${go(t('Crear cuenta','Sign up'))}</form>`,
 olvide:()=>`<h1>${t('Recupera tu contraseña','Reset your password')}</h1><p class="lead">${t('Te enviamos un enlace para escoger una nueva.','We’ll email you a link to choose a new one.')}</p><form id="fm" novalidate>${f('mail',t('Correo','Email'),'email','username','maxlength="254" inputmode="email"')}${go(t('Enviar enlace','Send the link'))}</form><p class="alt"><a href="#entrar">${t('Volver a iniciar sesión','Back to log in')}</a></p>`,
 nueva:()=>`<h1>${t('Escoge una contraseña nueva','Choose a new password')}</h1><form id="fm" novalidate>${pw('pass',t('Contraseña nueva','New password'),'new-password',HINT)}${go(t('Guardar y entrar','Save and sign in'))}</form>`,
 correo:()=>`<h1>${t('Revisa tu correo','Check your email')}</h1><p class="lead">${t(`Si <b>${esc(mail)}</b> puede abrir una cuenta, ya te enviamos un enlace. Ábrelo para activarla.`,`If <b>${esc(mail)}</b> can open an account, we’ve sent you a link. Open it to activate your account.`)}</p><p>${t('¿No llegó? Mira en correo no deseado. Si ya tenías cuenta, entra o recupera tu contraseña.','Nothing yet? Check your spam folder. If you already had an account, sign in or reset your password.')}</p>${demo()}<p class="bad top" id="e-all" role="alert"></p><button class="btn quiet" data-a="again">${t('Enviar otra vez','Send it again')}</button><p class="alt"><a href="#entrar">${t('Entrar','Sign in')}</a></p>`,
 enviado:()=>`<h1>${t('Revisa tu correo','Check your email')}</h1><p class="lead">${t(`Si hay una cuenta con <b>${esc(mail)}</b>, ya te enviamos el enlace para cambiar la contraseña.`,`If there is an account for <b>${esc(mail)}</b>, we’ve sent a link to change the password.`)}</p>${demo()}<p class="alt"><a href="#entrar">${t('Volver a iniciar sesión','Back to log in')}</a></p>`,
 vencido:()=>`<h1>${t('Ese enlace ya no sirve','That link no longer works')}</h1><p class="lead">${t('Los enlaces vencen y solo se usan una vez. Pide otro.','Links expire and work only once. Ask for a new one.')}</p><a class="btn" href="#olvide">${t('Pedir otro enlace','Get a new link')}</a><p class="alt"><a href="#entrar">${t('Entrar','Sign in')}</a></p>`,
 fuera:()=>`<h1>${t('Tu cuenta se borró','Your account is deleted')}</h1><p class="lead">${t('Borramos tu nombre, tu correo y tus películas de la página.','We removed your name, email and movies from the site.')}</p><a class="btn" href="${P.home}">${t('Ir al inicio','Go to the home page')}</a>`};
const day=d=>new Date(d).toLocaleDateString(en?'en-US':'es-US',{year:'numeric',month:'short',day:'numeric'});
const KIND={purchase:t('Compra de tokens','Token purchase'),picture:t('Imagen','Picture'),video:t('Película','Movie'),returned:t('Tokens devueltos por una falla nuestra','Tokens returned after a fault on our side'),refund:t('Devolución','Refund'),adjust:t('Ajuste','Adjustment')};
const STAT={working:t('En proceso','In progress'),done:t('Lista','Ready'),failed:t('Falló. Tokens devueltos.','Failed. Tokens returned.')};
const story=id=>{try{return JSON.parse(P.stories)[id]||id}catch{return id}};
async function dash(){
 A.className='dash';A.innerHTML=`<p class="lead" role="status">${t('Abriendo tu cuenta...','Opening your account...')}</p>`;
 let l,o;try{[me,l,o]=await Promise.all([MV.rpc('me'),MV.list('ledger'),MV.list('orders')])}catch(e){if(e.message==='sign_in'){MV.drop();return show('entrar',say(e))}A.innerHTML=`<h1>${t('Tu cuenta','Your account')}</h1><p class="bad top">${say(e)}</p><button class="btn" data-a="retry">${t('Probar otra vez','Try again')}</button>`;return}
 const mv=o.filter(x=>x.kind==='video'),tk=n=>n+(Math.abs(n)===1?' token':' tokens');
 A.innerHTML=`<div class="hi"><div><h1>${t('Hola','Hi')}, ${esc(me.name)}</h1><p>${esc(me.email)}</p></div><button class="btn quiet" data-a="out">${t('Salir','Sign out')}</button></div>
 ${me.status!=='active'?`<p class="warn" role="alert">${t('Tu cuenta está en pausa. Escríbenos a','Your account is on hold. Write to us at')} <a href="mailto:${P.mail}?subject=MANGOVIRAL.COM">${P.mail}</a></p>`:''}
 ${me.terms<TERMS?`<div class="warn"><p>${t(`Actualizamos los <a href="${P.terms}">términos</a> y las <a href="${P.rules}">reglas de la cuenta</a>.`,`We updated the <a href="${P.terms}">terms</a> and the <a href="${P.rules}">account rules</a>.`)}</p><button class="btn" data-a="terms">${t('Los acepto','I accept them')}</button></div>`:''}
 <section class="bal"><div><b class="num">${me.tokens}</b><span>tokens</span></div><p>${me.free?t('Tu primera imagen es gratis.','Your first picture is free.'):t('Una imagen cuesta 2. Un video de 1 minuto, desde 100.','A picture costs 2. A 1-minute video starts at 100.')}</p><a class="btn" href="${P.movies}">${t('Hacer una película','Make a movie')}</a></section>
 <section><h2>${t('Mis películas','My movies')}</h2>${mv.length?`<ul class="mov">${mv.map(x=>`<li><img src="/media/stories/${esc(x.story)}.jpg" alt=""><div><b>${esc(story(x.story))}</b><span>${day(x.created_at)} · ${x.options.minutes} min · ${esc(x.options.quality)}</span><span class="s ${esc(x.status)}">${STAT[x.status]}</span></div></li>`).join('')}</ul>`:`<p>${t('Todavía no tienes películas. Aquí aparecerán cuando hagas la primera.','No movies yet. They’ll show up here once you make your first one.')}</p>`}</section>
 <section><h2>${t('Movimientos de tokens','Token history')}</h2>${l.length?`<table><thead><tr><th>${t('Fecha','Date')}</th><th>${t('Qué fue','What')}</th><th class="r">Tokens</th><th class="r">${t('Saldo','Balance')}</th></tr></thead><tbody>${l.map(x=>`<tr><td>${day(x.created_at)}</td><td>${KIND[x.kind]}</td><td class="r">${x.tokens>0?'+':'−'}${Math.abs(x.tokens)}</td><td class="r">${x.balance}</td></tr>`).join('')}</tbody></table>`:`<p>${t('Cuando compres o uses tokens, lo verás aquí.','When you buy or use tokens, you’ll see it here.')}</p>`}</section>
 <section class="cols"><form id="f-me" novalidate><h2>${t('Mis datos','My details')}</h2>${f('name',t('Nombre','Name'),'text','name',`maxlength="60" value="${esc(me.name)}"`)}${chk('news',t('Recibir historias nuevas y ofertas por correo','Email me new stories and offers'))}<p class="good" id="g-me" role="status"></p><button class="btn quiet" type="submit">${t('Guardar','Save')}</button></form>
 <form id="f-pw" novalidate><h2>${t('Contraseña','Password')}</h2>${pw('old',t('Contraseña actual','Current password'),'current-password')}${pw('pass',t('Contraseña nueva','New password'),'new-password',HINT)}<p class="good" id="g-pw" role="status"></p><button class="btn quiet" type="submit">${t('Cambiar contraseña','Change password')}</button></form></section>
 <section><h2>${t('Seguridad','Security')}</h2><p>${t('¿Entraste en un teléfono o computadora que no es tuyo?','Signed in on a phone or computer that isn’t yours?')}</p><p class="bad" id="e-sec" role="alert"></p><button class="btn quiet" data-a="outall">${t('Cerrar todas las sesiones','Sign out everywhere')}</button>
 <details><summary>${t('Borrar mi cuenta','Delete my account')}</summary><form id="f-del" novalidate><p>${t('Se borran tu nombre, tu correo y tus películas. No se puede deshacer.','Your name, email and movies are deleted. This can’t be undone.')}${me.tokens?' <b>'+t(`También pierdes tus ${tk(me.tokens)}.`,`You also lose your ${tk(me.tokens)}.`)+'</b>':''}</p>${pw('dpass',t('Escribe tu contraseña para confirmar','Enter your password to confirm'),'current-password')}<button class="btn red" type="submit">${t('Borrar mi cuenta para siempre','Delete my account forever')}</button></form></details></section>`;
 $('news').checked=me.news;A.querySelector('h1').tabIndex=-1;
}
function show(v,msg){A.className='gate';A.innerHTML=view[v]();const m=v==='entrar'||v==='olvide'||v==='crear';if(m&&mail)$('mail').value=mail;if($('keep'))$('keep').checked=true;if(msg)$('e-all').textContent=msg;const h=A.querySelector('h1');h.tabIndex=-1;return h}
const lost=(id,m)=>{const e=$('e-'+id);e.textContent=m;$(id)?.setAttribute('aria-invalid','true');return id};
const clean=x=>{x.querySelectorAll('.bad,.good').forEach(e=>e.textContent='');x.querySelectorAll('[aria-invalid]').forEach(e=>e.removeAttribute('aria-invalid'))};
const okMail=m=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m);
async function send(fm){
 clean(fm);const v=i=>$(i)?.value??'',bad=[],k=location.hash.slice(1)||'entrar',b=fm.querySelector('[type=submit]');
 const need=(id,m)=>{if(m)bad.push(lost(id,m))};
 if(fm.id==='fm'){
  if($('mail')){mail=v('mail').trim();need('mail',okMail(mail)?'':t('Escribe un correo válido, como ana@correo.com.','Enter a valid email, like ana@mail.com.'))}
  if(k==='entrar')need('pass',v('pass')?'':t('Escribe tu contraseña.','Enter your password.'));
  if(k==='crear'){need('name',v('name').trim()?'':SAY.bad_name);need('pass',badPass(v('pass'),mail));need('adult',$('adult').checked?'':t('Debes tener 18 años o más.','You must be 18 or older.'));need('terms',$('terms').checked?'':t('Acepta los términos y las reglas para seguir.','Accept the terms and rules to continue.'))}
  if(k==='nueva')need('pass',badPass(v('pass')));
 }
 if(fm.id==='f-me')need('name',v('name').trim()?'':SAY.bad_name);
 if(fm.id==='f-pw'){need('old',v('old')?'':t('Escribe tu contraseña actual.','Enter your current password.'));need('pass',badPass(v('pass'),me.email))}
 if(fm.id==='f-del')need('dpass',v('dpass')?'':t('Escribe tu contraseña.','Enter your password.'));
 if(bad.length){const o=[...fm.querySelectorAll('input')].find(x=>bad.includes(x.id));o.focus();return}
 b.disabled=true;
 try{
  if(fm.id==='f-me'){await MV.rpc('save_profile',{p_name:v('name'),p_lang:en?'en':'es',p_news:$('news').checked});me.name=v('name').trim();A.querySelector('h1').textContent=t('Hola','Hi')+', '+me.name;$('g-me').textContent=t('Guardado.','Saved.')}
  else if(fm.id==='f-pw'){await check('old',v('old'));await MV.password(v('pass'));fm.reset();$('g-pw').textContent=t('Contraseña cambiada. Cerramos las otras sesiones.','Password changed. Other sessions were signed out.')}
  else if(fm.id==='f-del'){await check('dpass',v('dpass'));await MV.rpc('delete_me',{p_lose_tokens:true});MV.drop();history.replaceState(0,'',location.pathname);show('fuera').focus()}
  else if(k==='crear'){await MV.join(mail,v('pass'),{name:v('name').trim(),adult:true,terms:TERMS,lang:en?'en':'es',news:$('news').checked});show('correo').focus()}
  else if(k==='olvide'){await MV.forgot(mail,en?'en':'es');show('enviado').focus()}
  else if(k==='nueva'){await MV.password(v('pass'));recover=false;enter()}
  else{await MV.enter(mail,v('pass'),$('keep').checked);if(next())return location.assign(next());enter()}
 }catch(e){if(e.done)return;if(e.message==='email_not_confirmed'){show('correo');$('e-all').textContent=say(e);return}const w=fm.id==='fm'?'all':fm.id==='f-me'?'name':fm.id==='f-pw'?'pass':'dpass';$('e-'+w).textContent=say(e);if(k==='entrar'&&w==='all'&&e.message==='invalid_credentials')$('e-all').insertAdjacentHTML('beforeend',` <a href="#crear">${t('¿Primera vez aquí? Crea tu cuenta gratis','First time here? Sign up for free')}</a>`)}
 finally{b.disabled=false}
}
async function check(id,p){try{await MV.enter(me.email,p)}catch(e){lost(id,e.message==='invalid_credentials'?t('Esa no es tu contraseña.','That isn’t your password.'):say(e));$(id).focus();throw Object.assign(e,{done:1})}}
const enter=()=>{history.replaceState(0,'',location.pathname);dash()};
function route(){const h=location.hash.slice(1);if(h==='nueva'&&!recover)return location.replace('#olvide');if(h&&view[h]&&!['correo','enviado','fuera'].includes(h)&&(h==='nueva'||h==='vencido'||!MV.has()))return show(h);if(MV.has())return dash();show('entrar')}
document.addEventListener('submit',e=>{e.preventDefault();send(e.target)});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.eye){const i=$(d.eye),s=i.type==='password';i.type=s?'text':'password';b.textContent=s?t('Ocultar','Hide'):t('Ver','Show');b.setAttribute('aria-pressed',s);return}
 if(!d.a)return;b.disabled=true;
 try{if(d.a==='out'){await MV.leave();show('entrar').focus()}if(d.a==='outall'){await MV.leave(true);show('entrar').focus()}if(d.a==='retry')return dash();if(d.a==='terms'){await MV.rpc('accept_terms',{p_version:TERMS});return dash()}
  if(d.a==='again'){await MV.again(mail,en?'en':'es');b.textContent=t('Enviado','Sent');return}}
 catch(x){const m=$('e-all')||$('e-sec');if(m)m.textContent=say(x)}b.disabled=false});
addEventListener('hashchange',route);
// links from our emails come back with the session in the address; take it out of sight at once
const h=location.hash.slice(1);
if(h.includes('access_token=')){recover=MV.adopt(h)==='recovery';history.replaceState(0,'',location.pathname+(recover?'#nueva':''))}
else if(/error(_code)?=/.test(h))history.replaceState(0,'',location.pathname+'#vencido');
route();
}
