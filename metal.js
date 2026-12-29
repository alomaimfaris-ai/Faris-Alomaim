/* معدن سائل متحرك بألوان الهوية. Metal(عنصر) يحط خلفية حية داخله، وبدون WebGL تظهر صورة ثابتة من motion.css */
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=document.createElement('canvas'),g=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'low-power'});
const list=[];let U;
if(g){
 const F=`precision highp float;uniform vec2 r;uniform float t,s;
 vec3 ramp(float x){vec3 k=vec3(.027,.031,.059),b=vec3(.122,.294,1.),c=vec3(1.,.941,.863),o=vec3(1.,.561,.169),e=vec3(.91,.22,.173);
  vec3 q=mix(k,b,smoothstep(.20,.30,x));q=mix(q,c,smoothstep(.29,.355,x));q=mix(q,o,smoothstep(.40,.50,x));q=mix(q,e,smoothstep(.51,.66,x));return mix(q,k,smoothstep(.64,.88,x));}
 void main(){vec2 p=(gl_FragCoord.xy*2.-r)/max(r.x,r.y)*1.55;p.y=-p.y;p+=s;
  for(int i=1;i<5;i++){float f=float(i);p.x+=.62/f*sin(f*1.35*p.y+t*.35+s*2.);p.y+=.46/f*cos(f*1.2*p.x+t*.28+f);}
  float v=p.y*.52+p.x*.14+t*.03;float d=.5+.5*sin(p.x*1.3-p.y*.8+t*.2);
  gl_FragColor=vec4(mix(vec3(.027,.031,.059),ramp(fract(v)),smoothstep(.05,.5,d)),1.);}`;
 const sh=(k,c)=>{const o=g.createShader(k);g.shaderSource(o,c);g.compileShader(o);return o},P=g.createProgram();
 g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,F));g.linkProgram(P);
 if(g.getProgramParameter(P,g.LINK_STATUS)){g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');const a=g.getAttribLocation(P,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);U={r:g.getUniformLocation(P,'r'),t:g.getUniformLocation(P,'t'),s:g.getUniformLocation(P,'s')}}
}
const draw=(o,t)=>{const w=o.c.clientWidth,h=o.c.clientHeight;if(!w||!h)return;const k=Math.min(.5,520/Math.max(w,h)),W=Math.max(2,w*k|0),H=Math.max(2,h*k|0);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}if(o.c.width!=W||o.c.height!=H){o.c.width=W;o.c.height=H}
 g.viewport(0,0,W,H);g.uniform2f(U.r,W,H);g.uniform1f(U.t,t);g.uniform1f(U.s,o.s);g.drawArrays(g.TRIANGLES,0,3);o.x.drawImage(cv,0,0)};
let last=0;const tick=n=>{for(let i=list.length;i--;)if(!list[i].c.isConnected)list.splice(i,1);
 if(n-last>32&&!document.hidden){last=n;for(const o of list)if(o.on&&(!calm||!o.d)){draw(o,calm?8:n/1000+6);o.d=1}}requestAnimationFrame(tick)};
const io=new IntersectionObserver(es=>es.forEach(e=>{const o=list.find(q=>q.c===e.target);if(o){o.on=e.isIntersecting;o.d=0}}));
window.Metal=(e,seed=0)=>{const c=document.createElement('canvas');c.className='mtl';c.setAttribute('aria-hidden','true');e.prepend(c);if(U){list.push({c,x:c.getContext('2d'),s:seed,on:true});io.observe(c)}return c};
if(U)requestAnimationFrame(tick);
document.querySelectorAll('.tile.big,.sec.k').forEach((e,i)=>Metal(e,i*1.7));
})();
