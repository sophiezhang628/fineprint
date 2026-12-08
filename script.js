const nav=document.querySelector('.nav');
const reveal=()=>document.querySelectorAll('.reveal').forEach((el)=>{if(el.getBoundingClientRect().top<window.innerHeight*.9)el.classList.add('visible')});
window.addEventListener('scroll',()=>{nav?.classList.toggle('scrolled',window.scrollY>24);reveal()},{passive:true});
reveal();
document.querySelectorAll('details').forEach((item)=>item.addEventListener('toggle',()=>{if(!item.open)return;document.querySelectorAll('details[open]').forEach((other)=>{if(other!==item)other.open=false})}));
const scan=document.getElementById('scanButton');
scan?.addEventListener('click',()=>{scan.textContent='Scanning page…';scan.style.color='#aeeeff';setTimeout(()=>{scan.innerHTML='<span>✓</span> Page scanned';scan.style.color=''},900)});

const steps=document.getElementById('install-steps');
const showSteps=()=>{steps?.classList.add('show','visible');setTimeout(()=>steps?.scrollIntoView({behavior:'smooth',block:'center'}),120)};
document.querySelectorAll('[data-install]').forEach((a)=>a.addEventListener('click',showSteps));
if(location.hash==='#install')showSteps();
document.querySelectorAll('.copy').forEach((b)=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);const e=b.querySelector('em');e.textContent='Copied';setTimeout(()=>e.textContent='Copy',1600)}catch{}}));
