/* تسجيل المهتمين بالمرشد المهني وتأهيلك. الروابط المباشرة: /#mentor و /#taheelik
   المفتاح هنا عام ويسمح بالإضافة فقط، وقراءة الأسماء من لوحة Supabase */
(()=>{
const API='https://srdyqqgfhcvronmdutfo.supabase.co/rest/v1/rpc/register_interest',KEY='sb_publishable_HMeAwYxpRKghyLdrs6XwZQ_gxSSvKyr';
const NM={mentor:['المرشد المهني','Career mentor'],taheelik:['تأهيلك','Taheelik']},root=document.documentElement;
const d=document.createElement('dialog');d.id='rg';d.setAttribute('aria-labelledby','rgh');document.body.append(d);
let P,back;
const t=(a,e)=>root.lang=='en'?e:a;
function draw(){
 const n=t(...NM[P]);
 d.innerHTML=`<h3 id="rgh">${t('كن أول من يجرب ','Be first to try ')}${n}</h3><p>${t('نعيد إطلاقه قريباً. سجّل ويوصلك خبر أول ما يفتح.','It is relaunching soon. Register and hear from me the day it opens.')}</p>
<form novalidate>
<label>${t('الاسم','Name')}<input name="name" autocomplete="name" maxlength="80" required></label>
<label>${t('الإيميل','Email')}<input name="email" type="email" dir="ltr" autocomplete="email" maxlength="160" required></label>
<label>${t('الجوال (اختياري)','Phone (optional)')}<input name="phone" type="tel" dir="ltr" autocomplete="tel" maxlength="25"></label>
<label>${t('وضعك الحالي (اختياري)','Where you are now (optional)')}<select name="stage"><option value="">${t('اختر','Choose')}</option><option value="student">${t('طالب أو طالبة','Student')}</option><option value="graduate">${t('حديث تخرج','New graduate')}</option><option value="employee">${t('موظف أو موظفة','Employed')}</option><option value="other">${t('غير ذلك','Other')}</option></select></label>
<label class="hp" aria-hidden="true">Website<input name="site" tabindex="-1" autocomplete="off"></label>
<p class="nt">${t('أستخدم بياناتك عشان أبلغك بالإطلاق وبس، وما أشاركها مع أحد. إذا تبي تحذفها، راسلني على alomaim.faris@gmail.com','I use your details only to tell you about the launch and never share them. To have them deleted, email alomaim.faris@gmail.com')}</p>
<div class="er" role="alert"></div>
<div class="bar"><button class="btn" type="submit">${t('سجّلني','Register')}</button><button class="x" type="button">${t('إغلاق','Close')}</button></div></form>`;
 const f=d.querySelector('form'),er=d.querySelector('.er'),b=f.querySelector('.btn');
 d.querySelector('.x').onclick=()=>d.close();
 const bad=(i,m)=>{i.setAttribute('aria-invalid','true');er.textContent=m;i.focus()};
 f.onsubmit=async e=>{e.preventDefault();er.textContent='';f.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
  const v=k=>f.elements[k].value.trim();
  if(v('name').length<2)return bad(f.elements.name,t('اكتب اسمك','Please add your name'));
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email')))return bad(f.elements.email,t('تأكد من الإيميل، مثل name@mail.com','Check your email, like name@mail.com'));
  b.disabled=true;b.textContent=t('لحظة','One moment');
  try{
   if(!v('site')){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify({p_product:P,p_name:v('name'),p_email:v('email'),p_phone:v('phone'),p_stage:v('stage'),p_lang:root.lang}),signal:AbortSignal.timeout(12000)});if(!r.ok)throw r.status}
   dispatchEvent(new CustomEvent('interest',{detail:P}));
   d.innerHTML=`<h3 id="rgh" tabindex="-1">${t('تم تسجيلك','You are on the list')}</h3><p>${t('أول ما يفتح '+n+' بتكون من أول الناس اللي يعرفون.','You will be among the first to know when '+n+' opens.')}</p><div class="bar" style="margin-top:20px"><button class="btn" type="button">${t('تمام','Done')}</button></div>`;
   d.querySelector('.btn').onclick=()=>d.close();d.querySelector('h3').focus();
  }catch(x){b.disabled=false;b.textContent=t('حاول مرة ثانية','Try again');
   const w='https://wa.me/966557698474?text='+encodeURIComponent(t('السلام عليكم فارس، أبي أسجل اهتمامي في '+n,'Hi Faris, I would like to register my interest in '+n));
   er.innerHTML=`${t('ما وصل تسجيلك. حاول مرة ثانية أو','Your registration did not go through. Try again or')} <a href="${w}" target="_blank" rel="noopener">${t('سجّل عن طريق واتساب','register on WhatsApp')}</a>`}
 };
}
function open(p){P=p;draw();if(!d.open)d.showModal()}
d.addEventListener('click',e=>{if(e.target===d&&!d.querySelector('form'))d.close()});
d.addEventListener('close',()=>{if(NM[location.hash.slice(1)])history.replaceState(null,'',location.pathname+location.search);back&&back.focus({preventScroll:true});back=null});
document.addEventListener('click',e=>{const a=e.target.closest('[data-rg]');if(a){e.preventDefault();back=a;open(a.dataset.rg)}});
// الرابط المباشر يتخطى المقدمة ويفتح التسجيل على طول
const hash=()=>{const p=location.hash.slice(1);if(!NM[p])return;const go=()=>{if(window.MO&&MO.tl){MO.skip();return setTimeout(go,120)}if(window.MO&&MO.cur!=2)MO.show(2);open(p)};go()};
addEventListener('hashchange',hash);
if(NM[location.hash.slice(1)])hash();
})();
