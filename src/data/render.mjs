import fs from 'node:fs';
const BASE = '/naqsh-astro/';
const ORIGIN = 'https://mahmoudazmy2050-ui.github.io/naqsh-astro/';
const raw = fs.readFileSync(process.cwd()+'/src/data/page.html', 'utf8');
const i18n = fs.readFileSync(process.cwd()+'/public/js/i18n.js', 'utf8');
const dict = new Function('return ' + i18n.match(/var EN=(\{[\s\S]*?\n\});/)[1])();
export function render(lang) {
  let h = raw;
  h = h.replace(/(href|src|poster)="(css|js|vendor|fonts|img|vid|brand|favicon\.svg)/g, `$1="${BASE}$2`);
  h = h.replace(/l=localStorage\.getItem\('nq-lang'\)\|\|l;/, '');
  h = h.replace("var d=document.documentElement,l='ar'", `window.BASE='${BASE}';var d=document.documentElement,l='${lang}'`);
  if (lang === 'en') {
    h = h.replace(/>([^<>]+)</g, (m, t) => {
      const k = t.trim();
      if (!k || dict[k] === undefined) return m;
      return '>' + t.replace(k, dict[k]) + '<';
    });
    h = h.replace(/<title>[\s\S]*?<\/title>/, '<title>Naqsh | Cinematic websites that move like film</title>');
    h = h.replace(/(<meta name="description" content=")[^"]*/, '$1Naqsh Integrated Solutions: cinematic websites with smooth motion, showcase videos, logo and identity, and IT and security. Alexandria, Egypt.');
  }
  const alt = lang === 'en' ? ORIGIN : ORIGIN + 'en/';
  const links = `<link rel="canonical" href="${lang === 'en' ? ORIGIN + 'en/' : ORIGIN}"><link rel="alternate" hreflang="ar" href="${ORIGIN}"><link rel="alternate" hreflang="en" href="${ORIGIN}en/"><link rel="alternate" hreflang="x-default" href="${ORIGIN}">`;
  h = h.replace('</body>', `<script src="${BASE}js/lottie-star.js" defer></script></body>`);
  h = h.replace('</head>', links + '</head>');
  h = h.replace('id="tglang"', `id="tglang" data-href="${lang==='en'?BASE:BASE+'en/'}"`);
  return h;
}
