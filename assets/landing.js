{
const main=document.getElementById('main'),snd=document.getElementById('snd'),others=[...document.querySelectorAll('.three video')];
if(matchMedia('(prefers-reduced-motion:reduce)').matches){main.removeAttribute('autoplay');main.pause()}
snd.onclick=()=>{others.forEach(v=>v.pause());main.muted=false;main.currentTime=0;main.loop=false;main.controls=true;main.play().then(()=>snd.hidden=true).catch(()=>{})};
main.addEventListener('ended',()=>{main.controls=false;main.muted=true;main.load();snd.hidden=false});
others.forEach(v=>v.addEventListener('play',()=>{main.pause();others.forEach(o=>o!==v&&o.pause())}));
}
