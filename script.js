const fx=document.getElementById('fx');
const svg='<svg viewBox="0 0 40 40"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9ccb"/><stop offset="1" stop-color="#d81b7a"/></linearGradient></defs><path d="M20 20C14 4 2 6 4 16c1 6 8 7 16 4zM20 20C26 4 38 6 36 16c-1 6-8 7-16 4zM20 20C12 24 6 34 12 36c5 1 8-6 8-16zM20 20c8 4 14 14 8 16-5 1-8-6-8-16z" fill="url(#g)"/><path d="M20 12v18" stroke="#6b1d4a" stroke-width="1.5"/></svg>';
function bf(){const e=document.createElement('div');e.className='bf';e.style.left=Math.random()*90+'%';e.style.animationDuration=(12+Math.random()*10)+'s';e.style.animationDelay=(-Math.random()*12)+'s';const s=.6+Math.random()*.8;e.style.width=e.style.height=(38*s)+'px';e.innerHTML=svg;fx.appendChild(e)}
for(let i=0;i<9;i++)bf();
for(let i=0;i<28;i++){const e=document.createElement('span');e.className='sp';e.textContent=Math.random()>.5?'✦':'✧';e.style.left=Math.random()*100+'%';e.style.top=Math.random()*100+'%';e.style.fontSize=(10+Math.random()*16)+'px';e.style.animationDelay=Math.random()*3+'s';fx.appendChild(e)}
document.addEventListener('pointerdown',ev=>{if(ev.target.closest('a,button'))return;for(let i=0;i<6;i++){const e=document.createElement('span');e.className='sp';e.textContent='✦';e.style.cssText+=`left:${ev.clientX+Math.random()*50-25}px;top:${ev.clientY+Math.random()*50-25}px;font-size:${12+Math.random()*14}px;animation-iteration-count:1`;fx.appendChild(e);setTimeout(()=>e.remove(),2400)}});
const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const T=new Date('2026-12-12T20:30:00-03:00');
function tick(){let t=T-new Date();if(t<=0){['d','h','m','s'].forEach(i=>document.getElementById(i).textContent=0);document.getElementById('cdmsg').textContent='Hoje é o grande dia! 🦋';return}
const v=[Math.floor(t/864e5),Math.floor(t/36e5)%24,Math.floor(t/6e4)%60,Math.floor(t/1e3)%60];['d','h','m','s'].forEach((id,i)=>document.getElementById(id).textContent=v[i]);
document.getElementById('cdmsg').textContent=v[0]>0?'Faltam '+v[0]+' dias para a nossa festa!':'É hoje! Falta pouquinho!'}
tick();setInterval(tick,1000);
let ac,on=false,timer,step=0;
const N={C:523.25,D:587.33,E:659.25,G:783.99,A:880,c:1046.5,e:1318.5,g:392,a:440,f:349.23};
const mel=['C','E','G','c','G','E','A','c','e','c','A','E','f','A','c','A','g','D','G','D','E','G','c','G'];
function note(f,t){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+1.4);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.5)}
function play(){if(!on)return;note(N[mel[step%mel.length]],ac.currentTime);if(step%4==0)note(N[mel[step%mel.length]]/2,ac.currentTime);step++;timer=setTimeout(play,420)}
function music(s){try{if(s){ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();on=true;play()}else{on=false;clearTimeout(timer)}}catch(e){}
document.getElementById('mus').textContent=on?'♪':'🔇'}
document.getElementById('intro').onclick=function(){this.classList.add('off');music(true)};
document.getElementById('mus').onclick=()=>music(!on);

/* Confirmação de presença */
const $=id=>document.getElementById(id);
const MAX=10;let qtd=0;
const WHATS='5561984749969';
function modal(s){$('rsvp').classList.toggle('on',s);$('rsvp').setAttribute('aria-hidden',!s)}
function desenha(){
  const box=$('nomes'),vals=[...box.querySelectorAll('input')].map(i=>i.value);
  box.innerHTML='';
  for(let i=0;i<qtd;i++){
    const l=document.createElement('label');l.textContent='Nome do acompanhante '+(i+1);
    const inp=document.createElement('input');inp.type='text';inp.placeholder='Nome completo';inp.value=vals[i]||'';
    box.append(l,inp);
  }
  $('qtd').textContent=qtd;$('tot').textContent=qtd+1;
}
$('rsvpBtn').onclick=()=>modal(true);
$('rsvpX').onclick=()=>modal(false);
$('rsvp').onclick=e=>{if(e.target===$('rsvp'))modal(false)};
$('mais').onclick=()=>{if(qtd<MAX){qtd++;desenha()}};
$('menos').onclick=()=>{if(qtd>0){qtd--;desenha()}};
$('enviar').onclick=()=>{
  const nome=$('nome').value.trim();
  const acomp=[...$('nomes').querySelectorAll('input')].map(i=>i.value.trim());
  if(!nome){$('erro').textContent='Por favor, digite seu nome.';$('nome').focus();return}
  if(acomp.some(n=>!n)){$('erro').textContent='Preencha o nome de todos os acompanhantes.';return}
  $('erro').textContent='';
  let msg='Olá! Confirmo presença nos 15 anos da Isadora 🦋\n\nNome: '+nome+'\nTotal de pessoas: '+(acomp.length+1);
  if(acomp.length)msg+='\n\nAcompanhantes:\n'+acomp.map((n,i)=>(i+1)+'. '+n).join('\n');
  window.open('https://wa.me/'+WHATS+'?text='+encodeURIComponent(msg),'_blank');
  modal(false);
};
