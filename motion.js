/* البرومو والتنقل بين الأقسام. يحتاج gsap.min.js قبله، وبدونه يبقى الموقع صفحة وحدة طويلة */
(()=>{
if(!window.gsap){document.documentElement.classList.remove('intro');return}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let fx,W,H,L=0,m=1,cur=0,tl=null;
const C={w:'#FFF0DC',o:'#E8382C',y:'#FF8F2B',p:'#1F4BFF',k:'#07080F'};
const I=n=>'img/'+n;
const T=(a,e)=>`<span class="ar">${a}</span><span class="en" lang="en">${e}</span>`;
// الجمل الست في البرومو: [الكلمة الكبيرة، بقية الجملة، الصورة]
const Q=[
[['أنا فارس','I\u2019m Faris'],['أفهم العميل ثم أبني ثم أبيع','I understand the customer then build then sell'],'faris.webp'],
[['+3,000','3,000+'],['عميل تواصلت معهم وحللت احتياجهم','customers I reached and whose needs I analyzed'],'v-booth.jpg'],
[['+50','50+'],['صفقة وشراكة في المطاعم والاستشارات والتسويق','deals and partnerships in restaurants consulting and marketing'],'pr-logos.webp'],
[['أفضل 6','Top 6'],['متحدثين بين 4,400 متقدم في زمالة متحدثي السعودية','speakers out of 4,400 applicants to the Saudi Speakers fellowship'],'p-stage.webp'],
[['4 مسابقات','4 competitions'],['الأول في EY والرابع في KPMG وأروى ومن أفضل 6 في العنود','1st at EY and 4th with KPMG and Arawa and top 6 at AlAnoud'],'p-ey.webp'],
[['7 قمم','7 summits'],['هدفي الشخصي أتسلقها كلها','My personal goal is to climb them all'],'metal.webp']];
// أسماء الأقسام في شريط التنقل وشاشة الانتقال، بنفس ترتيبها في الصفحة
const N=[['الرئيسية','Home'],['الخبرات','Experience'],['المشاريع','Projects'],['الإلقاء والكتابة','Speaking and writing'],['القيادة','Leadership'],['تواصل معي','Contact']];

/* ---------- المسمى الوظيفي يتبدل تحت الاسم ---------- */
const RL=[['مطور أعمال','Business developer','y'],['محلل أعمال','Business analyst','w'],['مدير منتجات','Product manager','p'],['مدير مشاريع تقنية','Tech project manager','o']],rl=$('#rl');
rl.innerHTML=`<span class="sr">${T(RL.map(x=>x[0]).join('، '),RL.map(x=>x[1]).join(', '))}</span><span class="rb" aria-hidden="true">${RL.map(x=>`<b class="r${x[2]}">${T(x[0],x[1])}</b>`).join('')}</span>`;
{const b=[...rl.querySelectorAll('b')],box=rl.querySelector('.rb');let k=0;
 const size=t=>{const w=b[k].offsetWidth;w&&gsap.to(box,{width:w,duration:calm?0:t,ease:'expo.out',overwrite:'auto'})};
 b.forEach((e,i)=>gsap.set(e,{yPercent:i?110:0,autoAlpha:i?0:1}));
 const step=()=>{if(document.hidden)return;const a=b[k];k=(k+1)%b.length;const n=b[k];
  if(calm){gsap.set(a,{autoAlpha:0});gsap.set(n,{yPercent:0,autoAlpha:1})}
  else{gsap.to(a,{yPercent:-110,duration:.5,ease:'expo.inOut',onComplete:()=>gsap.set(a,{autoAlpha:0})});gsap.fromTo(n,{yPercent:110,autoAlpha:1},{yPercent:0,duration:.5,ease:'expo.inOut'})}
  size(.5)};
 size(0);document.fonts&&document.fonts.ready.then(()=>size(0));new MutationObserver(()=>size(0)).observe(root,{attributes:true,attributeFilter:['lang']});setInterval(step,calm?4000:2400)}

/* ---------- الأقسام ---------- */
// كل قسم في الشريط يجمع أقسام متقاربة: الخبرات والشهادات، المنتجات والمسابقات، الإلقاء والمقالات
const Z=$$('#secs>.sec'),CH=[[$('#top'),$('#orgs')],[Z[0],Z[1]],[Z[2],Z[3]],[Z[4],Z[5]],[Z[6]],[$('#book'),$('#out')]];
const top1=i=>CH[i].find(e=>!e.hidden)||CH[i][0];
CH.forEach((g,i)=>g.forEach(e=>e.dataset.ch=i));
const col=i=>i==0?'k':i==CH.length-1?'w':['w','y','k','p'].find(c=>top1(i).classList.contains(c));
const open=i=>CH[i].some(e=>!e.hidden);
const near=(i,d)=>{for(let n=1;n<=CH.length;n++){const j=(i+d*n+CH.length*n)%CH.length;if(open(j))return j}return 0};
const nv=document.createElement('nav');nv.id='nv';nv.setAttribute('aria-label','الأقسام Sections');nv.innerHTML=N.map((n,i)=>`<button type="button" data-i="${i}">${T(...n)}</button>`).join('');
const hop=document.createElement('button');hop.id='hop';hop.type='button';hop.innerHTML='<span class="hx"></span>';window.Metal&&Metal(hop,.9);
$('main').after(hop,nv);root.classList.add('ch');
/* شريط الأقسام في الجوال: عجلة دائرية تدور بالإصبع، والقسم الحالي في النص */
const WH={on:false,o:0,T:0,m:[]};let spun=false;
function meas(){let p=0;WH.m=[...nv.children].filter(b=>!b.hidden).map(b=>{const w=b.offsetWidth+4,c={b,i:+b.dataset.i,c:p+w/2,w};p+=w;return c});WH.T=p;return WH.m.length&&p>=innerWidth-24+Math.max(...WH.m.map(x=>x.w))}
const wrap=v=>((v+WH.T/2)%WH.T+WH.T)%WH.T-WH.T/2;
const turn=()=>{const d=root.dir=='rtl'?-1:1;WH.m.forEach(x=>{x.b.style.transform=`translateX(${(wrap(x.c-WH.o)*d-(x.w-4)/2).toFixed(1)}px)`})};
const spinTo=(i,t=.55)=>{const x=WH.m.find(x=>x.i==i);if(!x)return;gsap.killTweensOf(WH,'o');const to=WH.o+wrap(x.c-WH.o);calm||!t?(WH.o=to,turn()):gsap.to(WH,{o:to,duration:t,ease:'power3.out',onUpdate:turn})};
function wheel(now){
 const on=meas(),first=on&&!WH.on;WH.on=on;nv.classList.toggle('whl',on);
 if(on){turn();spinTo(cur,first||now===1?0:.55);return}
 [...nv.children].forEach(b=>b.style.transform='');
 const b=nv.children[cur],x=b.getBoundingClientRect(),n=nv.getBoundingClientRect();nv.scrollBy({left:x.left+x.width/2-n.left-n.width/2,behavior:calm?'auto':'smooth'});
}
// دورة وحدة أول ما يفتح الموقع عشان يبان إنه يتحرك
function spinOnce(){if(spun||calm)return;wheel(1);if(!WH.on)return;spun=true;const x=WH.m.find(x=>x.i==cur);gsap.fromTo(WH,{o:x.c-WH.T},{o:x.c,duration:1.7,delay:.5,ease:'power2.inOut',onUpdate:turn})}
const vis=e=>e&&[...e.querySelectorAll('.ar,.en')].find(x=>x.offsetWidth);
function mark(){
 CH.forEach((g,i)=>g.forEach(e=>e.classList.toggle('cur',i==cur)));
 [...nv.children].forEach((b,i)=>{b.hidden=!open(i);b.setAttribute('aria-current',i==cur)});wheel();
 const j=near(cur,1);hop.dataset.i=j;hop.querySelector('.hx').innerHTML=`<small>${j?T('القسم التالي','Next section'):T('ارجع للبداية','Back to start')}</small><b>${T(...N[j])}</b>`;
}
// بطاقات القسم الظاهرة على الشاشة تنرص وحدة ورا الثانية مثل البلاط
function enter(){
 spinOnce();
 const h=innerHeight,g=CH[cur],q=g.flatMap(e=>[...e.querySelectorAll('.tile,.card,.slot,.list li')]).filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.top<h}),t=top1(cur).querySelector('h2.st,#book h2');
 if(calm)return;
 q.forEach(e=>e.style.transition='none');
 if(t)gsap.from(t,{y:40,autoAlpha:0,duration:.5,ease:'expo.out',clearProps:'all'});
 gsap.from(q,{scale:.3,opacity:0,duration:.65,stagger:Math.min(.07,.4/q.length),ease:'back.out(1.4)',clearProps:'transform,opacity,transition,translate,rotate,scale'});
}
const show=i=>{cur=i;mark();scrollTo({top:0,behavior:'instant'})};
function layer(){fx=document.createElement('div');fx.id='fx';fx.setAttribute('aria-hidden','true');document.body.append(fx);W=fx.clientWidth;H=fx.clientHeight;L=root.lang=='en'?1:0;m=L?-1:1}
function done(){tl=null;fx&&fx.remove();fx=null}

/* ---------- أدوات ---------- */
const el=(cls,css={},html='',tag='div',par=fx)=>{const e=document.createElement(tag);e.className=cls;if(tag=='img')e.src=html,e.alt='';else e.innerHTML=html;Object.assign(e.style,css);par.append(e);return e};
const px=n=>n+'px',dark=c=>c=='k'||c=='p',on=c=>dark(c)?C.w:C.k;
// يكبّر النص لين يملأ العرض المتاح
const fit=(e,w,max)=>{e.style.fontSize='100px';const s=Math.min(max,100*w/e.offsetWidth);e.style.fontSize=px(s);return s};
const words=s=>s.split(' ').map(x=>`<span class="w1">${x}</span>`).join(' ');
const pick=(...x)=>['y','p','o'].find(c=>!x.includes(c)); // لون انتقال يختلف عن الصفحتين

/* ---------- البرومو: البلاط ---------- */
const LY=[ // [البطل، الباقي] على شبكة 12×6
[[4,0,8,6],[[0,0,2,2],[2,0,2,2],[0,2,4,2],[0,4,2,2],[2,4,2,2]]],
[[0,0,8,4],[[8,0,4,2],[8,2,4,2],[0,4,4,2],[4,4,4,2],[8,4,4,2]]],
[[0,2,9,4],[[0,0,3,2],[3,0,3,2],[6,0,3,2],[9,0,3,3],[9,3,3,3]]],
[[0,0,8,6],[[8,0,2,2],[10,0,2,2],[8,2,4,2],[8,4,2,2],[10,4,2,2]]],
[[4,2,8,4],[[0,0,4,2],[4,0,4,2],[8,0,4,2],[0,2,4,2],[0,4,4,2]]],
[[0,0,12,4],[[0,4,3,2],[3,4,2,2],[5,4,2,2],[7,4,2,2],[9,4,3,2]]]];
function promo1(b) { // mixd: آخر جملة تنتهي بنقطة تفتح الموقع بدل جدار البلاط
 const G=W>700?16:10,po=W<=700,cw=(W-G)/(po?6:12),ch=(H-G)/(po?12:6);
 const R=r=>{let[x,y,w,h]=po?[r[1],r[0],r[3],r[2]]:r;if(L&&!po)x=12-x-w;return{left:G+x*cw,top:G+y*ch,width:w*cw-G,height:h*ch-G}};
 const cs=['p','y','w','o','w','p'];let dp;const bg=el('',{inset:0,background:C.k});window.Metal&&Metal(bg,2.3);
 const T=Q.map((q,i)=>{const c=cs[i],hr=R(LY[i][0]),d=el(c,{borderRadius:'28px',overflow:'hidden'}),pd=Math.min(48,hr.width*.08),cov=i!=0&&i!=2,tw=(hr.width-pd*2)*(cov&&!po?.56:1);
  const im=el('',{objectFit:cov?'cover':'contain',objectPosition:i==4?'50% 25%':'50% 40%'},I(q[2]),'img',d),tx=el('',{width:px(tw),top:px(pd*.7),[L?'left':'right']:px(pd),textAlign:'start'},`<div class="sn"><span class="ky">${q[0][L]}</span><div class="rs">${words(q[1][L])}</div></div>`,'div',d);
  fit(tx.querySelector('.ky'),tw*(cov?1:.92),Math.min(150,hr.height*.27));tx.querySelector('.rs').style.cssText=`font-size:${px(Math.max(19,Math.min(38,hr.width*.052)))};max-width:${po?'100%':'15em'}`;
  if(i==5){Object.assign(d.style,{left:px(hr.left),top:px(hr.top),width:px(hr.width),height:px(hr.height)});dp=dotOf(tx.querySelector('.ky'));if(dp.bw&&!dp.hole)el('',{left:px(dp.x-hr.left-dp.bw/2-2),top:px(dp.y-hr.top-dp.bh/2-2),width:px(dp.bw+4),height:px(dp.bh+4),background:C[c]},'','div',d)}
  return{d,im,tx,hr,cov}});
 // الصور تملأ البلاطة وهي صغيرة، وتاخذ جهة وحدة لما تكبر
 const ico=(r,h,c)=>{if(c){if(!h)return{width:r.width,height:r.height,left:0,top:0,borderRadius:0};const g=po?12:18,w=po?r.width-g*2:r.width*.4,v=po?r.height*.46:r.height-g*2;return{width:w,height:v,left:po||!L?g:r.width-w-g,top:r.height-v-g,borderRadius:18}}if(h){const s=Math.min(r.height*(po?.5:.62),r.width*(po?.6:.42));return{width:s,height:s,left:L?r.width-s-r.width*.04:r.width*.04,top:r.height-s-(0)-r.height*.03}}const s=Math.min(r.width,r.height)*.74;return{width:s,height:s,left:(r.width-s)/2,top:(r.height-s)/2}};
 const D=2.3;
 LY.forEach((l,k)=>{let j=0;const t=k?k*D:0;
  T.forEach((o,i)=>{const h=i==k,r=R(h?l[0]:l[1][j++]);
   if(!k){gsap.set(o.d,r);gsap.set(o.im,ico(r,h,o.cov));tl.from(o.d,{scale:0,duration:.7,ease:'back.out(1.3)'},.1+i*.07)}
   else{tl.to(o.d,{...r,duration:.85,ease:'expo.inOut'},t+(h?0:.03*i));tl.to(o.im,{...ico(r,h,o.cov),duration:.85,ease:'expo.inOut'},t+(h?0:.03*i))}
   if(h){const w=o.tx.querySelectorAll('.w1');tl.from(o.tx.querySelector('.ky'),{y:70,autoAlpha:0,duration:.6,ease:'expo.out'},t+.5).from(w,{y:26,autoAlpha:0,duration:.45,stagger:.045,ease:'expo.out'},t+.62)
     .from(o.im,{scale:o.cov?1.12:.85,duration:.9,ease:'power3.out'},t+.4);
    if(k<5)tl.to(o.tx,{autoAlpha:0,duration:.2},t+D-.02)}})});
 const e=6*D,z=T[5];
 const q=ball('k',9),s=dp.d/BIG;gsap.set(q,{autoAlpha:0});drop(q,dp,5*D+.85,m>0?W*.35:W*.65);
  tl.to(q,{scale:s*.5,duration:.16,ease:'power2.out'},e-.1).to(q,{scale:cover(dp.x,dp.y),duration:.6,ease:'expo.in'},e+.06);
  tl.call(()=>{fx.style.pointerEvents='none';fx.style.visibility='hidden';document.documentElement.classList.remove('intro');enter()},null,e+.68).to({},{duration:.1},e+.7);
}

/* ---------- النقطة ---------- */
const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
// يلقى نقطة الحرف داخل النص (أو فراغ الصفر) ويرجع مكانها على المسرح
function dotOf(e){
 const r=e.getBoundingClientRect(),o=fx.getBoundingClientRect(),cs=getComputedStyle(e),f=parseFloat(cs.fontSize),k=90/f,pad=8,s=e.textContent;
 const pr=document.createElement('span');pr.style.cssText='display:inline-block;width:0;height:0;position:static';e.append(pr);const base=(pr.getBoundingClientRect().bottom-r.top)*k;pr.remove();
 const w=cv.width=Math.ceil(r.width*k)+pad*2,h=cv.height=Math.ceil(r.height*k)+pad*2;cx.font=`${cs.fontWeight} ${f*k}px ${cs.fontFamily}`;cx.direction=L?'ltr':'rtl';cx.textAlign='left';cx.fillText(s,pad,base+pad);
 const d=cx.getImageData(0,0,w,h).data,ink=new Uint8Array(w*h);for(let i=0;i<w*h;i++)ink[i]=d[i*4+3]>110?1:0;
 const sym=(a,b,c,d)=>{let n=0,k=0;for(let y=c;y<=d;y++)for(let x=a;x<=b;x++)if(ink[y*w+x]){n++;ink[y*w+a+b-x]&&ink[(c+d-y)*w+x]&&k++}return k/n>.86};
 const seen=new Uint8Array(w*h),fs=f*k,A=[],B=[];
 for(let i=0;i<w*h;i++)if(!seen[i]){const v=ink[i],q=[i];seen[i]=1;let x0=w,x1=0,y0=h,y1=0,n=0;while(q.length){const p=q.pop(),x=p%w,y=p/w|0;n++;x<x0&&(x0=x);x>x1&&(x1=x);y<y0&&(y0=y);y>y1&&(y1=y);
   for(const z of[x&&p-1,x<w-1&&p+1,p-w,p+w])if(z>0&&z<w*h&&!seen[z]&&ink[z]==v){seen[z]=1;q.push(z)}}
  const bw=x1-x0+1,bh=y1-y0+1,o={x:(x0+x1+1)/2,y:(y0+y1+1)/2,bw,bh,n};
  if(v){if(bw>fs*.06&&bw<fs*.26&&bh<fs*.26&&bw/bh>.7&&bw/bh<1.4&&n/(bw*bh)>.4&&sym(x0,x1,y0,y1))A.push(o)}else if(x0>0&&bw>fs*.08&&bh>fs*.15&&bw<fs*.6)B.push(o)}
 const c=A.sort((a,b)=>b.n-a.n)[0]||B.sort((a,b)=>b.n-a.n)[0],hole=!A.length;
 if(!c)return{x:L?r.right-o.left+f*.14:r.left-o.left-f*.14,y:r.top-o.top+(base/k)-f*.08,d:f*.18,end:1};
 return{x:r.left-o.left+(c.x-pad)/k,y:r.top-o.top+(c.y-pad)/k,d:hole?Math.min(c.bw,c.bh)/k*.62:Math.max(c.bw,c.bh)/k*.76,bw:c.bw/k,bh:c.bh/k,hole};
}
const BIG=1200,ball=(c,z)=>el('',{left:px(-BIG/2),top:px(-BIG/2),width:px(BIG),height:px(BIG),background:C[c],zIndex:z,transform:'rotate(45deg)'});
const cover=(x,y)=>2.06*Math.hypot(Math.max(x,W-x),Math.max(y,H-y))/BIG;
const patch=(p,c)=>p.bw&&!p.hole&&el('',{left:px(p.x-p.bw/2-2),top:px(p.y-p.bh/2-2),width:px(p.bw+4),height:px(p.bh+4),background:C[c],zIndex:3});
function drop(q,p,t,x0,d=.75){ // تنزل النقطة وتنط لين تستقر في مكانها
 const s=p.d/BIG;tl.set(q,{autoAlpha:1},t).fromTo(q,{x:x0},{x:p.x,duration:d,ease:'power1.out'},t).fromTo(q,{y:-p.d*2},{y:p.y,duration:d,ease:'bounce.out'},t).fromTo(q,{scale:s,rotation:45-270*m},{rotation:45,duration:d,ease:'power2.out'},t);
}

// من نقطة الكلمة اللي ضغطها الزائر، إلى اسم القسم، إلى القسم نفسه
function go(to,src){
 if(tl||to==cur||!open(to))return;
 if(calm){show(to);return}
 layer();
 let sp=vis(src),r=sp&&sp.getBoundingClientRect();
 const p0=r&&r.bottom>0&&r.top<H?dotOf(sp):{x:W/2,y:H/2,d:20},b=col(to),c=pick('k',b),q=ball(c,1),lb=el('lb',{color:on(c),zIndex:2},N[to][L]);
 fit(lb,W*.84,Math.min(230,H*.32));gsap.set(lb,{left:(W-lb.offsetWidth)/2,top:(H-lb.offsetHeight)/2});
 const p=dotOf(lb),pa=patch(p,c),e=ball(b,4),g=[lb,pa].filter(Boolean),s0=Math.max(p0.d,7)/BIG;gsap.set([...g,e],{autoAlpha:0});gsap.set(q,{x:p0.x,y:p0.y,scale:s0});
 tl=gsap.timeline({onComplete:done});tl.timeScale(1.45);
 tl.to(q,{y:p0.y-34,scale:s0*1.8,duration:.13,ease:'power2.out'},0).to(q,{y:p0.y,scale:s0*1.4,duration:.09,ease:'power2.in'},.13).to(q,{scale:cover(p0.x,p0.y),duration:.34,ease:'expo.in'},.22)
  .set(g,{autoAlpha:1},.56).from(g,{y:H*.12,duration:.3,ease:'expo.out'},.56);
 drop(e,p,.56,m>0?W*.8:W*.2,.5);
 tl.call(()=>show(to),null,.8).to(e,{scale:p.d/BIG*.55,duration:.08},1.14).to(e,{scale:cover(p.x,p.y),duration:.36,ease:'expo.in'},1.22)
  .call(()=>{fx.style.visibility='hidden';enter();const h=top1(cur).querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}},null,1.59);
}

/* ---------- تشغيل البرومو: مرة في الزيارة، وضغطة الاسم تعيده ---------- */
const sk=document.createElement('button');sk.id='sk';sk.type='button';sk.innerHTML=T('تخطي','Skip');sk.hidden=true;document.body.append(sk);
const lock=v=>{[$('header'),$('main'),hop,nv].forEach(e=>e.inert=v)};
function endIntro(){sk.hidden=true;lock(false);root.classList.remove('intro')}
function promo(){
 if(tl||calm)return;show(0);layer();lock(true);sk.hidden=false;
 tl=gsap.timeline({onComplete(){done();endIntro()}});
 try{promo1()}catch(e){tl.kill();done();endIntro();console.warn(e);return}
 try{sessionStorage.setItem('intro','1')}catch(e){}
}
function skip(){if(sk.hidden)return;tl.kill();done();endIntro();enter()}
sk.onclick=skip;
const lg=$('.logo');lg.innerHTML=`<button type="button" title="شغّل البرومو Replay intro">${lg.innerHTML}</button>`;lg.firstChild.onclick=promo;

/* ---------- التنقل ---------- */
let dr=null,mv=false;
nv.onclick=e=>{if(mv){mv=false;return}const b=e.target.closest('button');b&&go(+b.dataset.i,b)};
nv.addEventListener('pointerdown',e=>{mv=false;if(!WH.on||tl)return;gsap.killTweensOf(WH,'o');dr={x:e.clientX,o:WH.o,v:0,px:e.clientX,t:e.timeStamp,id:e.pointerId}});
addEventListener('pointermove',e=>{if(!dr||e.pointerId!=dr.id)return;const d=e.clientX-dr.x;if(!mv&&Math.abs(d)<7)return;mv=true;const k=root.dir=='rtl'?1:-1,dt=Math.max(1,e.timeStamp-dr.t);dr.v=dr.v*.6+(e.clientX-dr.px)/dt*.4;dr.px=e.clientX;dr.t=e.timeStamp;WH.o=dr.o+d*k;turn()});
const letGo=e=>{if(!dr||e.pointerId!=dr.id)return;const q=dr;dr=null;if(!mv){spinTo(cur);return}
 const k=root.dir=='rtl'?1:-1,v=e.timeStamp-q.t>90?0:q.v,to=WH.o+Math.max(-120,Math.min(120,v*110))*k,x=WH.m.reduce((a,b)=>Math.abs(wrap(b.c-to))<Math.abs(wrap(a.c-to))?b:a);
 setTimeout(()=>mv=false,60);if(e.type=='pointercancel'||x.i==cur){spinTo(cur);return}
 if(calm){spinTo(x.i,0);go(x.i,x.b);return}
 gsap.to(WH,{o:to+wrap(x.c-to),duration:.4,ease:'power3.out',onUpdate:turn,onComplete:()=>go(x.i,x.b)})};
addEventListener('pointerup',letGo);addEventListener('pointercancel',letGo);
nv.addEventListener('focusin',e=>{const b=e.target.closest('button');b&&WH.on&&!dr&&b.matches(':focus-visible')&&spinTo(+b.dataset.i,.3)});
addEventListener('resize',()=>wheel(1));new MutationObserver(()=>wheel(1)).observe(root,{attributes:true,attributeFilter:['lang','dir']});document.fonts&&document.fonts.ready.then(()=>spun||wheel(1));
hop.onclick=()=>go(+hop.dataset.i,hop.querySelector('b'));
$('#bk').onclick=e=>{e.preventDefault();go(CH.length-1,e.currentTarget)};
$('#pills').addEventListener('click',e=>{if(!e.target.closest('button'))return;if(!open(cur)){show(near(cur,1));enter()}else mark()});
const end=()=>innerHeight+scrollY>=document.documentElement.scrollHeight-3,next=()=>{const j=+hop.dataset.i;j&&go(j,hop.querySelector('b'))},prev=()=>{const j=near(cur,-1);cur&&j<cur&&go(j,nv.children[j])};
// السحب ينقلك فقط إذا بدأ وأنت واصل آخر القسم، عشان ما ينقلك بالغلط
let last=0,at=0,sum=0;
addEventListener('wheel',e=>{if(tl){e.preventDefault();last=e.timeStamp;at=0;return}if(e.ctrlKey||$('dialog[open]'))return;
 if(e.timeStamp-last>180){at=end()&&e.deltaY>0?1:scrollY<2&&e.deltaY<0?-1:0;sum=0}last=e.timeStamp;
 if(at&&Math.sign(e.deltaY)==at&&(sum+=Math.abs(e.deltaY))>90){const d=at;at=0;d>0?next():prev()}},{passive:false});
let ty=null;addEventListener('touchstart',e=>{ty=!tl&&e.touches.length==1&&end()&&!$('dialog[open]')&&!e.target.closest('#nv')?e.touches[0].clientY:null},{passive:true});
addEventListener('touchend',e=>{if(ty!=null&&ty-e.changedTouches[0].clientY>70)next();ty=null});
addEventListener('keydown',e=>{if(e.key=='Escape')skip();if(tl||e.repeat||$('dialog[open]')||/INPUT|TEXTAREA/.test(e.target.tagName))return;if(['ArrowDown','PageDown'].includes(e.key)&&end())next();if(['ArrowUp','PageUp'].includes(e.key)&&scrollY<2)prev()});
let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth==w0)return;w0=innerWidth;if(!sk.hidden)skip();else if(tl){tl.progress(1)}});

mark();
let seen=calm||/^#(mentor|taheelik)$/.test(location.hash);try{seen=seen||sessionStorage.getItem('intro')}catch(e){}
if(seen)root.classList.remove('intro');
else Promise.race([Promise.all([document.fonts.load('700 40px "thmanyah sans"','فارس'),...Q.map(q=>{const i=new Image;i.src=I(q[2]);return i.decode().catch(()=>{})})]),new Promise(r=>setTimeout(r,3500))]).then(promo);
window.MO={go,promo,skip,show,get tl(){return tl},get cur(){return cur}};
})();
