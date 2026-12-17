/* ============================================================
   /api/share?z=… — personalised share preview.

   WhatsApp / Facebook crawlers do not run the film page's JS,
   so a ?z= link always previews with the same generic title.
   This endpoint decodes the ?z= payload (same packing as
   birthday.js), serves OG tags with the recipient's name, and
   immediately redirects real visitors to the film at /?z=…

   Privacy: only the recipient name + occasion are read here;
   the secret message is never put into the preview.
   ============================================================ */

function unpack(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) {
    const x = bytes[i];
    if (x === 1) { s += String.fromCharCode((bytes[i + 1] << 8) | bytes[i + 2]); i += 2; }
    else if (x >= 0x80) s += String.fromCharCode(0x980 + (x - 0x80));
    else s += String.fromCharCode(x);
  }
  return s;
}

function esc(v) {
  return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const TITLES = {
  bd:  n => n ? `🎂 ${n}-এর জন্য একটা Birthday Film!` : 'Happy Birthday ♥ — a little film',
};

export default function handler(req, res) {
  const host = req.headers.host || 'shuvo-hbd.vercel.app';
  const origin = 'https://' + host;
  try {
    const url = new URL(req.url, origin);
    const z = url.searchParams.get('z') || '';
    if (!z) throw new Error('no z');
    const bytes = Buffer.from(z.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
    const o = JSON.parse(unpack(bytes));
    const name = String(o.to || '').slice(0, 60);
    const title = TITLES.bd(name);
    const desc = name
      ? `${name}, তোমার জন্য একটা ছোট্ট film অপেক্ষা করছে — খুলে দেখো! 🎬✨`
      : 'একটা ছোট্ট cinematic film — খুলে দেখো! 🎬✨';
    const target = origin + '/?z=' + encodeURIComponent(z);
    const img = origin + '/preview.jpg';
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.status(200).send(
      '<!doctype html><html lang="bn"><head><meta charset="utf-8">' +
      '<title>' + esc(title) + '</title>' +
      '<meta property="og:type" content="website">' +
      '<meta property="og:title" content="' + esc(title) + '">' +
      '<meta property="og:description" content="' + esc(desc) + '">' +
      '<meta property="og:url" content="' + esc(target) + '">' +
      '<meta property="og:image" content="' + esc(img) + '">' +
      '<meta property="og:image:width" content="720">' +
      '<meta property="og:image:height" content="1280">' +
      '<meta name="twitter:card" content="summary_large_image">' +
      '<meta name="twitter:title" content="' + esc(title) + '">' +
      '<meta name="twitter:description" content="' + esc(desc) + '">' +
      '<meta name="twitter:image" content="' + esc(img) + '">' +
      '<meta http-equiv="refresh" content="0; url=' + esc(target) + '">' +
      '<script>location.replace(' + JSON.stringify(target) + ')</script>' +
      '</head><body>খুলছে… <a href="' + esc(target) + '">এখানে ট্যাপ করো</a></body></html>'
    );
  } catch (_) {
    res.setHeader('Location', '/');
    res.status(302).end();
  }
}
