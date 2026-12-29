// يشتغل مرة في اليوم (vercel.json) عشان قاعدة بيانات التسجيل ما توقف من قلة الاستخدام
export default async function handler(req, res) {
  const r = await fetch('https://srdyqqgfhcvronmdutfo.supabase.co/rest/v1/rpc/keepalive', {
    method: 'POST', headers: { 'Content-Type': 'application/json', apikey: 'sb_publishable_HMeAwYxpRKghyLdrs6XwZQ_gxSSvKyr' }, body: '{}'
  }).catch(() => null);
  res.status(r && r.ok ? 200 : 502).json({ ok: !!(r && r.ok) });
}
