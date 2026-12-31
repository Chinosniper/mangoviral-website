{
const box=[...document.querySelectorAll('.vid')],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,vs=box.map(b=>b.querySelector('video')),bs=box.map(b=>document.getElementById(b.dataset.b));
const on=bs.map(b=>b.textContent),off=document.documentElement.lang=='en'?'Turn sound off':'Quitar sonido';
const quiet=i=>{vs[i].muted=true;bs[i].textContent=on[i]};
vs.forEach((v,i)=>{v.muted=true;bs[i].onclick=()=>{if(!v.muted){quiet(i);if(calm)v.pause();return}vs.forEach((o,j)=>j!==i&&quiet(j));v.muted=false;v.currentTime=0;bs[i].textContent=off;v.play().catch(()=>quiet(i))}});
// the logo waits a moment before it plays again, so it can be read
vs.forEach((v,i)=>{if(!v.loop)v.onended=()=>{quiet(i);setTimeout(()=>{const r=box[i].getBoundingClientRect();if(!calm&&v.ended&&r.bottom>0&&r.top<innerHeight){v.currentTime=0;v.play().catch(()=>{})}},4000)}});
const io=new IntersectionObserver(es=>es.forEach(e=>{const i=box.indexOf(e.target);if(e.isIntersecting){if(!calm)vs[i].play().catch(()=>{})}else{vs[i].pause();quiet(i)}}),{threshold:.35});box.forEach(b=>io.observe(b));
}
