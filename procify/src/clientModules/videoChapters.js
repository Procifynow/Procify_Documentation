import siteConfig from '@generated/docusaurus.config';
// Adds a "Read this topic" link over the video that follows the topic being explained to long walkthrough videos.
// Usage in markdown: <video data-chapters="/Procify_Documentation/videos/xyz.chapters.json" ...>
const fmt = (s) => { s = Math.floor(s); const m = Math.floor(s / 60), r = s % 60; return m + ':' + String(r).padStart(2, '0'); };
const cache = {};
function load(url) { return cache[url] || (cache[url] = fetch(url).then((r) => r.json()).catch(() => [])); }

function enhance(video) {
  if (video.dataset.pvDone) return;
  video.dataset.pvDone = '1';
  const wrap = video.closest('.proc-video') || video.parentElement;
  wrap.style.position = 'relative';
  load(video.dataset.chapters).then((ch) => {
    // chapter links are stored with the GitHub Pages path; use this site's real base path
    ch.forEach((c) => { if (c.url) c.url = c.url.replace('/Procify_Documentation/', siteConfig.baseUrl); });
    if (!ch.length) return;
    // overlay link
    const ov = document.createElement('a');
    ov.className = 'pv-open'; ov.target = '_blank'; ov.rel = 'noopener'; ov.style.display = 'none';
    wrap.appendChild(ov);
    // clickable area over the "Open Part X in the guide" button that appears at the end of each clip
    const hs = document.createElement('a');
    hs.className = 'pv-hs'; hs.target = '_blank'; hs.rel = 'noopener'; hs.title = 'Open this part in the guide';
    hs.style.cssText = 'position:absolute;left:16.6%;top:73%;width:22%;height:8%;z-index:3;border-radius:40px;cursor:pointer;display:none';
    wrap.appendChild(hs);
    const updHs = () => {
      const t = video.currentTime; let k = -1;
      for (let i = 0; i < ch.length; i++) if (!ch[i].part && ch[i].t <= t + 0.05) k = i;
      if (k < 0) { hs.style.display = 'none'; return; }
      let e = video.duration || 0;
      for (let i = k + 1; i < ch.length; i++) if (!ch[i].part && ch[i].t > ch[k].t) { e = ch[i].t; break; }
      const on = e && t >= e - 6.5 && t < e + 0.3 && ch[k].url;
      if (on) hs.href = ch[k].url;
      hs.style.display = on ? 'block' : 'none';
    };
    video.addEventListener('timeupdate', updHs); video.addEventListener('seeked', updHs);
    const rows = [], list = { scrollTo() {} };
    let cur = -1;
    const upd = () => {
      const t = video.currentTime; let k = -1;
      for (let i = 0; i < ch.length; i++) if (!ch[i].part && ch[i].t <= t + 0.05) k = i;
      if (k < 0) for (let i = 0; i < ch.length; i++) if (ch[i].t <= t + 0.05) k = i;
      if (k === cur) return; cur = k;
      if (k >= 0) {
        ov.href = ch[k].url; ov.textContent = 'Read this topic ↗'; ov.title = ch[k].label; ov.style.display = '';
      }
    };
    video.addEventListener('timeupdate', upd); video.addEventListener('seeked', upd); upd();
  });
}
function scan() { document.querySelectorAll('video[data-chapters]').forEach(enhance); }
// Jump to the topic heading named in the link (#anchor). Docusaurus does not always do this for links opened in a new tab.
let userMoved = false;
if (typeof window !== 'undefined') ['wheel', 'touchstart', 'keydown'].forEach((ev) => window.addEventListener(ev, () => { userMoved = true; }, { passive: true }));
function toHash() {
  const h = decodeURIComponent((location.hash || '').slice(1));
  if (!h) return;
  userMoved = false;
  [150, 600, 1400, 2800].forEach((ms) => setTimeout(() => {
    if (userMoved) return;
    const el = document.getElementById(h);
    if (el) el.scrollIntoView({ block: 'start' });
  }, ms));
}
export function onRouteDidUpdate() { setTimeout(scan, 50); setTimeout(scan, 600); toHash(); }
if (typeof window !== 'undefined') window.addEventListener('load', scan);
