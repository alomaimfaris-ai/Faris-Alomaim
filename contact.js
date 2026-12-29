/* بطاقة التواصل: النقطة تصير بطاقة وتوصل لاسم فارس. بدونها تبقى قائمة التواصل العادية */
(()=>{
const out=document.querySelector('#out');if(!window.gsap||!window.MO||!out)return;
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,st=document.createElement('div');st.id='ps';out.append(st);root.classList.add('pc');
let L,W,H,po,tl,cx;
const C={w:'#FFF0DC',y:'#FF8F2B',r:'#E8382C',p:'#1F4BFF',k:'#07080F'},on=c=>'kpr'.includes(c)?C.w:C.k;
const G=d=>`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={cal:G('<rect x="4" y="6" width="24" height="22" rx="4"/><path d="M4 13H28M11 3V8M21 3V8M11 20L15 24L22 17"/>'),mail:G('<rect x="3" y="6" width="26" height="20" rx="4"/><path d="M4 9L16 18L28 9"/>'),tel:G('<path d="M9 4L13 11L10 14Q12 19 18 22L21 19L28 23Q28 28 23 28Q6 26 4 9Q4 4 9 4Z"/>'),
in:G('<rect x="3" y="3" width="26" height="26" rx="5"/><path d="M10 14V23M10 9V9.1M15.5 23V14M15.5 18Q16 14 19.5 14Q23 14 23 18V23"/>'),wa:G('<path d="M4 28L6 21.5A12 12 0 1 1 10.5 26Z"/><path d="M12 11.5L14 14.5L13 16Q14 18.5 16.5 19.5L18 18L21 20"/>'),x:G('<path d="M5 5L27 27M27 5L5 27"/>'),m:G('<path d="M4 25V8L16 22L28 8V25"/>')};
// القنوات: الأيقونة، الاسم، النص الظاهر، الرابط
const K=[
['cal',['احجز مكالمة','Book a call'],['15 دقيقة','15 min'],'https://cal.com/faris.al/15min'],
['mail',['الإيميل','Email'],'alomaim.faris@gmail.com','mailto:alomaim.faris@gmail.com'],
['tel',['الجوال','Phone'],'+966 55 769 8474','tel:+966557698474'],
['wa',['واتساب','WhatsApp'],['راسلني مباشرة','Message me'],'https://wa.me/966557698474'],
['in',['لينكدإن','LinkedIn'],'faris-alomaim','https://www.linkedin.com/in/faris-alomaim/'],
['x',['إكس','X'],'@alomaimfaris','https://x.com/alomaimfaris'],
['m',['ميديم','Medium'],'@alomaim.faris','https://medium.com/@alomaim.faris']];
const el=(cls,css={},html='',tag='div',par=st)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;for(const k in css)e.style[k]=typeof css[k]=='number'&&k!='zIndex'&&k!='opacity'?css[k]+'px':css[k];par.append(e);return e};
const link=(i,par)=>{const k=K[i],e=el('c0',{},`${IC[k[0]]}<span><b>${k[1][L]}</b><i>${Array.isArray(k[2])?k[2][L]:k[2]}</i></span>`,'a',par);e.href=k[3];if(/^http/.test(k[3])){e.target='_blank';e.rel='noopener'}return e};
const title=(a,e,c)=>{const h=el('',{color:c},L?e:a,'h2');tl.from(h,{y:-50,autoAlpha:0,duration:.6,ease:'expo.out'},.1);return h};
const hov=(e,on,off)=>{e.addEventListener('pointerenter',on);e.addEventListener('focus',on);if(off){e.addEventListener('pointerleave',off);e.addEventListener('blur',off)}};

const cv=document.createElement('canvas'),c2=cv.getContext('2d',{willReadFrequently:true});
// يلقى نقطة الحرف داخل النص (أو فراغ الصفر) ويرجع مكانها على المسرح
function dotOf(e){
 const r=e.getBoundingClientRect(),o=st.getBoundingClientRect(),cs=getComputedStyle(e),f=parseFloat(cs.fontSize),k=90/f,pad=8,s=e.textContent;
 const pr=document.createElement('span');pr.style.cssText='display:inline-block;width:0;height:0;position:static';e.append(pr);const base=(pr.getBoundingClientRect().bottom-r.top)*k;pr.remove();
 const w=cv.width=Math.ceil(r.width*k)+pad*2,h=cv.height=Math.ceil(r.height*k)+pad*2;c2.font=`${cs.fontWeight} ${f*k}px ${cs.fontFamily}`;c2.direction=L?'ltr':'rtl';c2.textAlign='left';c2.fillText(s,pad,base+pad);
 const d=c2.getImageData(0,0,w,h).data,ink=new Uint8Array(w*h);for(let i=0;i<w*h;i++)ink[i]=d[i*4+3]>110?1:0;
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

function passdot(){
 st.style.background=C.w;
 const h=title('نقطة وتبدأ رحلتك معي','One dot and your trip begins',C.k);
 const cs=['k','p','y','r','k','p'],dm=(ic,c,z)=>`<em class="dm" style="--z:${z}px;color:${on(c)}"><s style="background:${C[c]}"></s>${ic}</em>`;
 const b=el('bp',{left:'50%',top:po?'48%':'54%',translate:'-50% -50%',zIndex:3},`<div class="bm"><div class="rt"><span>${L?'You':'أنت'}</span><u></u><span class="fa" style="line-height:1.4">${L?'Faris':'فارس'}</span></div><div class="f0"></div></div>`);
 const mn=b.firstChild,f=b.querySelector('.f0'),u=b.querySelector('.rt u'),fa=b.querySelector('.fa');
 [1,2,3,4,5,6].forEach((k,n)=>{const a=link(k,f);a.querySelector('svg').outerHTML=dm(IC[K[k][0]],cs[n],po?34:42)});
 const s=el('sb',{},`${dm(IC.cal,'w',po?52:84)}<div class="a1">${L?'Your seat is ready':'مقعدك جاهز'}</div><div class="a2">${L?'15 minutes on a call':'15 دقيقة مكالمة تعارف'}</div><span class="g0">${L?'Book a call':'احجز مكالمة'}</span>`,'a',b);s.href=K[0][3];s.target='_blank';s.rel='noopener';
 const o=st.getBoundingClientRect(),box=e=>{const q=e.getBoundingClientRect();return{left:q.left-o.left,top:q.top-o.top,width:q.width,height:q.height,x:q.left-o.left+q.width/2,y:q.top-o.top+q.height/2}};
 const R=box(mn),U=box(u),p=dotOf(fa),d=L?1:-1,c=[W/2,H*.5],Q=Math.min(W,H)*.24;
 // خرم التذكرة صف نقاط على خط الفصل
 const B=box(s),n=po?13:9,hl=Array.from({length:n},(_,i)=>{const t=(i+.5)/n,X=po?B.left+B.width*t:(L?B.left:B.left+B.width),Y=po?B.top:B.top+B.height*t,e=el('',{left:X-5,top:Y-5,width:10,height:10,background:C.y,rotate:'45deg',zIndex:4,pointerEvents:'none'});return e});
 const pt=el('',{left:p.x-(p.bw||0)/2-2,top:p.y-(p.bh||0)/2-2,width:(p.bw||0)+4,height:(p.bh||0)+4,background:C.w,zIndex:4,pointerEvents:'none'});
 // المشهد الأول: النقطة تنزل وتلوّن المكان
 const q=el('',{left:-Q/2,top:-Q/2,width:Q,height:Q,background:C.y,zIndex:1}),w=el('',{left:c[0]-Q/2,top:c[1]-Q/2,width:Q,height:Q,background:C.w,borderRadius:'8px',zIndex:2});
 gsap.set(w,{rotation:45,scale:0});
 tl.fromTo(q,{x:c[0],rotation:-225},{rotation:45,duration:.8,ease:'power2.out'},.1).fromTo(q,{y:-Q},{y:c[1],duration:.8,ease:'bounce.out'},.1)
  .to(q,{scale:.7,duration:.12},.95).to(q,{scale:2.1*Math.hypot(W,H)/2/Q*1.05,duration:.5,ease:'expo.in'},1.07)
  .to(w,{scale:1,duration:.4,ease:'back.out(1.8)'},1.5).to(w,{left:R.left,top:R.top,width:R.width,height:R.height,rotation:0,borderRadius:'30px',duration:.6,ease:'expo.inOut'},1.85);
 gsap.set(b,{autoAlpha:0});tl.set(b,{autoAlpha:1},2.45).set(w,{autoAlpha:0},2.47);
 const sp=b.querySelectorAll('.rt span');gsap.set([sp,u,f.children,pt,hl,s],{autoAlpha:0});
 tl.set(pt,{autoAlpha:1},2.45).to(sp,{autoAlpha:1,duration:.3},2.45);
 // المشهد الثاني: الرحلة من أنت إلى فارس
 const z=p.d*1.25,t=el('',{left:-z/2,top:-z/2,width:z,height:z,background:C.p,zIndex:6,pointerEvents:'none'}),x0=d>0?U.left:U.left+U.width,x1=p.x,g0=2.6,N=4,st2=.24;
 gsap.set(t,{autoAlpha:0,rotation:45,scale:po?1.7:2.3});tl.to(t,{scale:1,duration:.4,ease:'power2.in'},g0+.3+N*st2);tl.set(t,{autoAlpha:1},g0).fromTo(t,{x:x0,y:R.top-60},{y:U.y,duration:.3,ease:'power2.in'},g0);
 gsap.set(u,{clipPath:d>0?'inset(-9px 100% -9px 0)':'inset(-9px 0 -9px 100%)'});
 tl.set(u,{autoAlpha:1},g0).to(u,{clipPath:'inset(-9px 0% -9px 0%)',duration:N*st2,ease:'none'},g0+.3).to(t,{x:d>0?U.left+U.width:U.left,duration:N*st2,ease:'none'},g0+.3).to(t,{rotation:45+d*360,duration:N*st2,ease:'none'},g0+.3);
 for(let i=0;i<N;i++)tl.to(t,{y:U.y-24,duration:st2/2,ease:'power2.out',yoyo:true,repeat:1},g0+.3+i*st2);
 const e=g0+.3+N*st2;tl.to(t,{x:x1,duration:.42,ease:'none'},e).to(t,{y:p.y-14,duration:.2,ease:'power2.out'},e).to(t,{y:p.y,duration:.22,ease:'power2.in'},e+.2).fromTo(t,{scale:1},{scale:1.7,duration:.09,yoyo:true,repeat:1,immediateRender:false},e+.43);
 // المشهد الثالث: تتفرع للقنوات وتلصق تذكرة الحجز
 [...f.children].forEach((a,i)=>{const m=a.querySelector('.dm'),r=box(m);tl.set(a,{autoAlpha:1},e+.5).fromTo(m,{x:p.x-r.x,y:p.y-r.y,scale:.25,rotation:-180},{x:0,y:0,scale:1,rotation:0,duration:.65,ease:'back.out(1.3)'},e+.5+i*.07).fromTo(a.querySelector('span'),{autoAlpha:0,x:-16*d},{autoAlpha:1,x:0,duration:.35,ease:'power2.out'},e+.85+i*.07);
  hov(a,()=>gsap.to(a.querySelector('.dm s'),{rotation:135,scale:1.18,duration:.45,ease:'back.out(2)'}),()=>gsap.to(a.querySelector('.dm s'),{rotation:45,scale:1,duration:.35}))});
 gsap.set(b.querySelectorAll('.dm s'),{rotation:45});
 s.style.transformOrigin=po?'50% 0':d>0?'0 100%':'100% 100%';
 tl.fromTo(s,{autoAlpha:0,x:po?0:d*140,y:po?90:0,rotation:po?0:d*16},{autoAlpha:1,x:0,y:0,rotation:0,duration:.6,ease:'back.out(1.4)'},e+.75).fromTo(hl,{autoAlpha:0,scale:0},{autoAlpha:1,scale:1,duration:.25,stagger:.03,ease:'back.out(3)'},e+1.2);
 const bd=s.querySelector('.dm s');
 hov(s,()=>{gsap.to(s,po?{y:12}:{rotation:d*4.5,x:d*16,duration:.3,ease:'back.out(3)'});gsap.to(bd,{rotation:135,scale:1.12,duration:.5,ease:'back.out(2)'})},()=>{gsap.to(s,{rotation:0,x:0,y:0,duration:.35});gsap.to(bd,{rotation:45,scale:1,duration:.35})});
}
function play(){
 cx&&cx.revert();st.innerHTML='';gsap.set(st,{clearProps:'all'});L=root.lang=='en'?1:0;W=st.clientWidth;H=st.clientHeight;if(!W)return;po=W<=700;
 cx=gsap.context(()=>{tl=gsap.timeline();passdot();const n=el('ln',{},L?'I love hiking, and my personal goal is to climb 7 summits.':'أحب الهايكنج، وهدفي الشخصي أتسلق 7 قمم.','p');tl.from(n,{autoAlpha:0,duration:.5},'-=.4');const v=el('btn cvb',{},L?'Open my CV':'افتح سيرتي الذاتية','a');v.href='Faris-Alomaim-CV.pdf';v.target='_blank';v.rel='noopener';v.dataset.cv='contact';tl.from(v,{autoAlpha:0,y:20,duration:.4,ease:'back.out(1.6)'},'<');if(calm)tl.progress(1)});window.PS=tl}
let seen=false;new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!seen){seen=true;play()}if(!v&&!st.offsetWidth)seen=false},{threshold:.35}).observe(st);
new MutationObserver(()=>seen&&play()).observe(root,{attributes:true,attributeFilter:['lang']});
let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth!=w0){w0=innerWidth;seen&&play()}});
})();
