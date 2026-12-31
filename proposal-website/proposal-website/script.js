// Put her name here
const NAME = "my angel";

const traits=[
 ['Like an angel','You look like an angel who forgot to fly back.'],
 ['Beauty with brain','Pretty is easy to notice. The way you think is what keeps me there.'],
 ['That attitude','High attitude, and you wear it like a crown. It suits you.'],
 ['No means no','You have an ego that says a clear “no” to anything wrong. I respect that so much.'],
 ['Wise about life','You think seriously about money and every situation. You know what life asks of us.'],
 ['And so much more','All these stars, and I still haven’t finished describing you.']];
const spots=[[12,10],[84,8],[8,32],[90,30],[18,52],[82,52]];
const $=id=>document.getElementById(id),seen=new Set();
let hearts=false;

function picture(name){const i=$('pic');i.hidden=!name;if(name)i.src='assets/images/'+name+'.jpg'}
function show(h,t,btns=[]){picture();$('h').textContent=h;const p=$('t').cloneNode();p.textContent=t;$('t').replaceWith(p);
 $('b').replaceChildren(...btns.map(([l,f])=>{const e=document.createElement('button');e.textContent=l;e.onclick=f;return e}))}

function start(){hearts=false;seen.clear();show(`Hey, ${NAME}`,'Every star here holds something about you. Tap them all.');
 $('stars').replaceChildren(...traits.map(([h,t],i)=>{const s=document.createElement('button');s.textContent='✦';s.setAttribute('aria-label','Star '+(i+1));
  s.style.left=spots[i][0]+'%';s.style.top=spots[i][1]+'%';s.style.animationDelay=i*.3+'s';
  s.onclick=()=>{seen.add(i);s.className='seen';show(h,t,seen.size===6?[['There’s something else',before]]:[])};return s}))}

function before(){$('stars').replaceChildren();
 show('Before I ask…','Can I be honest? Talking to you has become my favourite part of the day. I don’t want to impress you with big promises. I just want to know you more, stand by you, and see you smile.',[['Ask me',ask]]);picture('memories')}

function ask(){hearts=false;show('Will you be mine?','Out of all the stars, you’re the one I keep looking at.',[
 ['Yes, I will',()=>{hearts=true;show('You said yes!','The moon is jealous tonight. I promise to respect your “no”, admire your brain, handle your attitude with a smile, and choose you every day. Now come and tell me!',[['Watch again',start]]);picture('rose')}],
 ['Give me time',()=>show('Take your time','Someone who thinks as deeply as you shouldn’t be rushed. The stars aren’t going anywhere, and there’s no pressure.',[['Back to the question',ask]])],
 ['Let’s stay friends',()=>show('Friends, then','Thank you for being honest. I respect your answer, and I’m still glad I got to know you.',[['Start over',start]])]])}

const cv=$('c'),x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,R=Math.random;
let W,H,S,F=[],shoot;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;S=Array.from({length:160},()=>({x:R()*W,y:R()*H,r:R()*1.6+.3,p:R()*7}))}
function draw(t){x.clearRect(0,0,W,H);x.fillStyle='#fff';
 for(const s of S){x.globalAlpha=still?.7:.5+.5*Math.sin(t/600+s.p);x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()}
 x.globalAlpha=1;
 if(!still){if(!shoot&&R()<.008)shoot={x:R()*W,y:R()*H*.3,l:50};
  if(shoot){const s=shoot;x.strokeStyle='#cfe0ff';x.lineWidth=2;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x-70,s.y-28);x.stroke();s.x+=11;s.y+=4.4;if(!s.l--)shoot=null}
  if(R()<(hearts?.35:.04))F.push({x:R()*W,y:H+20,v:.6+R()*2,s:12+R()*22,h:hearts})}
 F=F.filter(f=>f.y>-30);
 for(const f of F){f.y-=f.v;x.font=(f.h?f.s:8)+'px serif';x.fillStyle=f.h?'#ff7fab':'#ffe29a';x.fillText(f.h?'♥':'●',f.x+Math.sin(f.y/30)*14,f.y)}
 requestAnimationFrame(draw)}
addEventListener('resize',size);size();start();requestAnimationFrame(draw);

const music=$('music'),mute=$('mute');music.volume=.6;
const label=()=>mute.textContent=music.paused?'Play music':'Pause music';
music.onplay=music.onpause=label;
mute.onclick=()=>music.paused?music.play():music.pause();
// browsers only allow sound after a tap
addEventListener('click',e=>{if(e.target!==mute)music.play().catch(()=>{})},{once:true});
