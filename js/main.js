const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const h=$('#hd'),m=$('#mb'),n=$('#nv'),pg=$('#pg');
m.onclick=()=>{n.classList.toggle('o');m.classList.toggle('x')};
n.onclick=e=>{if(e.target.closest('a')){n.classList.remove('o');m.classList.remove('x')}};
addEventListener('scroll',()=>{h.classList.toggle('sc',scrollY>10);pg.style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.rv').forEach((e,i)=>{e.style.transitionDelay=(i%3)*.09+'s';io.observe(e)});
const p=$('.ph');
if(p&&matchMedia('(hover:hover)').matches){p.onmousemove=e=>{const r=p.getBoundingClientRect();p.style.transform=`perspective(1000px) rotateY(${((e.clientX-r.left)/r.width-.5)*9}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*9}deg)`};p.onmouseleave=()=>p.style.transform=''}
let f='All';
function ap(){const q=($('#q').value||'').trim();let c=0;$$('.nc').forEach(e=>{const s=ST[+e.dataset.s],ok=(f=='All'||s.c==f)&&(!q||(s.t+s.h+s.x+s.p).includes(q));e.style.display=ok?'':'none';c+=ok});$('#none').hidden=c>0}
if($('#q')){$('#q').oninput=ap;$$('.tab').forEach(t=>t.onclick=()=>{$$('.tab').forEach(x=>x.classList.remove('on'));t.classList.add('on');f=t.dataset.f;ap()})}
const md=$('#md');
function op(i){const s=ST[i];$('#mimg').src=s.i;$('#mc').textContent=s.c;$('#mh').textContent=s.h;$('#mp').textContent=s.x;$('#ml').textContent=s.p+' · '+s.t;$('#mw').href='https://wa.me/?text='+encodeURIComponent(s.h+' — Nitish Kumar, News Bharosa Sach Ka');md.hidden=false;document.body.style.overflow='hidden'}
function cl(){md.hidden=true;document.body.style.overflow=''}
if(md){document.addEventListener('click',e=>{const c=e.target.closest('[data-s]');if(c)op(+c.dataset.s);else if(e.target==md||e.target.closest('#mx'))cl()});document.addEventListener('keydown',e=>{if(e.key=='Escape')cl();if(e.key=='Enter'&&document.activeElement.dataset.s)op(+document.activeElement.dataset.s)})}
const fm=$('#fm');
if(fm)fm.onsubmit=e=>{e.preventDefault();const d=new FormData(fm);open('https://wa.me/919608603559?text='+encodeURIComponent('Hello Nitish ji,\nName: '+d.get('n')+'\nMobile: '+(d.get('m')||'-')+'\n'+d.get('t')),'_blank')};
