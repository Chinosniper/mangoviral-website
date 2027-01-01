// opens the site in the visitor's language: Spanish for Spanish speakers, English for everyone else. A tap on the language button is remembered.
{const here=document.documentElement.lang,K='mv-lang',h=location.hash;let pick=null;try{pick=localStorage.getItem(K)}catch{}
const want=pick==='es'||pick==='en'?pick:(navigator.languages&&navigator.languages.length?[...navigator.languages]:[navigator.language||'es']).map(x=>x.slice(0,2).toLowerCase()).find(x=>x==='es'||x==='en')||'en';
const inside=document.referrer&&new URL(document.referrer).host===location.host,bot=/bot|crawl|spider|slurp|facebookexternalhit|whatsapp|preview|lighthouse/i.test(navigator.userAgent);
const to=document.querySelector(`link[rel=alternate][hreflang=${want}]`);
if(to&&want!==here&&!inside&&!bot&&!/access_token=|error(_code)?=/.test(h))location.replace(new URL(to.href).pathname+location.search+h);
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('#lang');if(a)try{localStorage.setItem(K,a.lang)}catch{}},true)}
