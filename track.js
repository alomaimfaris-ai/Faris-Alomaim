/* قياس الزيارات (datacub): الأقسام والتواصل والحجز والفيديوهات واللغة. لو ما اشتغل السكربت يبقى الموقع عادي */
(()=>{
const OFF='no_track',off=()=>{try{return localStorage.getItem(OFF)==='1'}catch(e){return false}};
const send=(n,p)=>{if(!off())window.datacub?.track(n,p)};
const stop=()=>{try{window.datacub?.consent?.revoke?.()}catch(e){}};
if(off())addEventListener('DOMContentLoaded',stop);
const SEC=['home','experience','projects','speaking_writing','leadership','contact'];
const lang=()=>document.documentElement.lang;
// اللي يدخل من الباركود ينحسب، وبعدها يرجع الرابط نظيف
if(/[?&]qr\b/.test(location.search))addEventListener('load',()=>{send('qr_opened',{lang:lang()});setTimeout(()=>history.replaceState(null,'',location.pathname+location.hash),1500)});
addEventListener('interest',e=>send('interest_registered',{product:e.detail}));
// كل قسم ينحسب مرة وحدة في الزيارة
const seen=new Set(),nv=document.querySelector('#nv');
if(nv)new MutationObserver(()=>{const i=[...nv.children].findIndex(b=>b.getAttribute('aria-current')==='true');if(i>0&&!seen.has(i)){seen.add(i);send('section_viewed',{section:SEC[i],lang:lang()})}}).observe(nv,{subtree:true,attributes:true,attributeFilter:['aria-current']});
const HOST=[['wa.me','whatsapp'],['linkedin.com/in/','linkedin'],['x.com','x'],['medium.com/@alomaim.faris','medium']];
document.addEventListener('click',e=>{
 const o=e.target.closest('[data-optout]');
 if(o){try{localStorage.setItem(OFF,'1')}catch(x){}stop();o.textContent=lang()==='en'?'Turned off':'توقف القياس';o.disabled=true;return}
 if(e.target.closest('#lang'))return send('language_changed',{to:lang()});
 const v=e.target.closest('button[data-v]');if(v)return send('video_opened',{video:v.dataset.v});
 const a=e.target.closest('a[href]');if(!a)return;if(a.dataset.cv)return send('cv_opened',{place:a.dataset.cv,lang:lang()});const h=a.href;
 if(h.includes('cal.com/'))return send('booking_clicked',{type:h.split('/').pop()});
 if(h.startsWith('mailto:'))return send('contact_clicked',{channel:'email'});
 if(h.startsWith('tel:'))return send('contact_clicked',{channel:'phone'});
 if(h.includes('medium.com/')&&a.closest('.card'))return send('article_opened',{article:h.split('/').pop().slice(0,60)});
 if(h.includes('youtube.com'))return send('video_opened',{video:'guest_of_the_week'});
 const c=HOST.find(x=>h.includes(x[0])&&!h.includes('/posts/'));if(c)send('contact_clicked',{channel:c[1]});
});
})();
