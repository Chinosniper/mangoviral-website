// shows "My account" instead of "Log in" when this browser has a saved session
{const KEY='mv-session';let on=0;for(const s of [localStorage,sessionStorage])try{on|=!!JSON.parse(s.getItem(KEY))}catch{}
const a=document.getElementById('me');if(a&&on){a.querySelector('span').textContent=a.dataset.in;a.setAttribute('aria-label',a.dataset.in);a.href=a.dataset.to;document.getElementById('up').hidden=true;a.parentNode.classList.add('in')}}
