// Inline training clips: a playlist at the top of each Part page, a clip under the matching heading,
// watched-progress, and an "all clips" view on the Session Objectives page. Data: /videos/clips/manifest.json
const BASE = '/Procify_Documentation/videos/clips/';
const KEY = 'pv-clips-watched';
const fmt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const norm = (p) => decodeURIComponent(p).replace(/\/$/, '');
let manifest = null;
const load = () => manifest ? Promise.resolve(manifest) : fetch(BASE + 'manifest.json').then((r) => r.json()).then((m) => (manifest = m)).catch(() => []);
const getW = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
const setW = (f) => { try { const w = getW(); w[f] = 1; localStorage.setItem(KEY, JSON.stringify(w)); } catch (e) {} };
const el = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function css() {
  if (document.getElementById('pv-clips-css')) return;
  const s = document.createElement('style'); s.id = 'pv-clips-css';
  s.textContent = `
.pvc{margin:1.2rem 0;border:1px solid var(--ifm-color-emphasis-300);border-radius:14px;overflow:hidden;background:var(--ifm-background-surface-color)}
.pvc-h{display:flex;align-items:center;gap:10px;padding:12px 16px;background:#0A0808;color:#fff;font-weight:700;font-size:15px}
.pvc-h b{color:#EE6266;letter-spacing:.08em;font-size:12px;text-transform:uppercase}
.pvc-h .sp{flex:1}.pvc-bar{height:5px;background:rgba(255,255,255,.18);border-radius:3px;width:130px;overflow:hidden}
.pvc-bar i{display:block;height:100%;background:#E61E25;width:0;transition:width .3s}
.pvc-n{font-size:12px;font-weight:600;opacity:.85}
.pvc-body{display:flex;gap:0;flex-wrap:wrap}
.pvc-main{flex:1 1 520px;min-width:0;background:#000}
.pvc-main video{display:block;width:100%;aspect-ratio:16/9;background:#000}
.pvc-list{flex:0 0 300px;max-height:420px;overflow:auto;border-left:1px solid var(--ifm-color-emphasis-300)}
@media(max-width:900px){.pvc-list{flex:1 1 100%;border-left:0;border-top:1px solid var(--ifm-color-emphasis-300)}}
.pvc-it{display:flex;gap:10px;align-items:center;padding:9px 12px;cursor:pointer;border-bottom:1px solid var(--ifm-color-emphasis-200);font-size:14px;line-height:1.3}
.pvc-it:hover{background:var(--ifm-color-emphasis-100)}
.pvc-it.on{background:rgba(230,30,37,.09);box-shadow:inset 3px 0 #E61E25;font-weight:600}
.pvc-it img{width:76px;height:43px;object-fit:cover;border-radius:6px;flex:none;background:#222}
.pvc-it .t{flex:1;min-width:0}.pvc-it small{display:block;opacity:.65;font-weight:400}
.pvc-ck{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid var(--ifm-color-emphasis-400);font-size:12px;line-height:16px;text-align:center;color:#fff}
.pvc-it.w .pvc-ck{background:#2E9E5B;border-color:#2E9E5B}
.pvc-ft{display:flex;align-items:center;gap:14px;padding:9px 14px;font-size:13px;border-top:1px solid var(--ifm-color-emphasis-200)}
.pvc-ft label{cursor:pointer;display:flex;gap:6px;align-items:center}
.pvc-ft a{margin-left:auto;font-weight:600}
.pvi{display:flex;gap:14px;align-items:center;margin:.6rem 0 1rem;padding:10px;border:1px solid var(--ifm-color-emphasis-300);border-radius:12px;cursor:pointer;background:var(--ifm-background-surface-color)}
.pvi:hover{border-color:#E61E25}
.pvi .th{position:relative;flex:none}.pvi img{display:block;width:176px;height:99px;object-fit:cover;border-radius:8px;background:#222}
.pvi .th:after{content:'▶';position:absolute;inset:0;margin:auto;width:38px;height:38px;border-radius:50%;background:#E61E25;color:#fff;font-size:15px;line-height:38px;text-align:center;padding-left:3px;box-sizing:border-box}
.pvi b{display:block;font-size:15px}.pvi span{font-size:13px;opacity:.7}
.pvi.w b:after{content:' ✓';color:#2E9E5B}
.pvi.open{display:block;cursor:default;padding:0;overflow:hidden}.pvi.open video{display:block;width:100%;aspect-ratio:16/9;background:#000}
@media(max-width:600px){.pvi img{width:120px;height:68px}}
.pvk{padding:12px 16px;border-top:1px solid var(--ifm-color-emphasis-200);background:var(--ifm-background-surface-color);text-align:left}
.pvk-h{font-weight:700;font-size:14px;margin-bottom:6px}.pvk-r{display:flex;gap:9px;align-items:flex-start;padding:4px 0;font-size:14px;cursor:pointer;line-height:1.35}
.pvk-r input{margin-top:3px;accent-color:#E61E25;width:16px;height:16px;flex:none}.pvk-r input:checked+span{opacity:.6;text-decoration:line-through}
.pvk-n{font-size:12px;font-weight:600;opacity:.75;margin-top:4px}.pvk-n.ok{color:#2E9E5B;opacity:1}
.pvq{padding:12px 16px;border-top:1px solid var(--ifm-color-emphasis-200);background:var(--ifm-background-surface-color);text-align:left}
.pvq-h{font-weight:700;font-size:14px;margin-bottom:6px;color:#E61E25}.pvq-q{font-weight:600;font-size:15px;margin-bottom:8px}
.pvq-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;border:1.5px solid var(--ifm-color-emphasis-300);border-radius:9px;background:transparent;color:inherit;font:inherit;font-size:14px;cursor:pointer}
.pvq-o:hover:not(:disabled){border-color:#E61E25}.pvq-o.ok{border-color:#2E9E5B;background:rgba(46,158,91,.12)}.pvq-o.no{border-color:#E61E25;background:rgba(230,30,37,.1)}
.pvq-f{font-size:14px;margin-top:6px;line-height:1.4}.pvq-b2{margin-top:8px;padding:7px 14px;border:0;border-radius:8px;background:#E61E25;color:#fff;font-weight:600;cursor:pointer}.pvq-r{font-weight:700;margin:4px 0}
.pva details{border:1px solid var(--ifm-color-emphasis-300);border-radius:12px;margin:.6rem 0;overflow:hidden}
.pva summary{cursor:pointer;padding:12px 16px;font-weight:700;background:var(--ifm-color-emphasis-100)}
.pva summary small{font-weight:500;opacity:.7;margin-left:8px}.pva details>.pvc{margin:0;border:0;border-radius:0}`;
  document.head.appendChild(s);
}

const CK = 'pv-clips-checks';
const getC = () => { try { return JSON.parse(localStorage.getItem(CK) || '{}'); } catch (e) { return {}; } };
function checklist(c) {
  if (!c.check || !c.check.length) return null;
  const steps = c.kind === 'steps';
  const box = el(`<div class="pvk"><div class="pvk-h">${steps ? 'Try it yourself — tick each step as you do it in the app' : 'Check yourself — can you explain each point?'}</div><div class="pvk-l"></div><div class="pvk-n"></div></div>`);
  const l = box.querySelector('.pvk-l'), n = box.querySelector('.pvk-n');
  const sync = () => { const st = getC()[c.file] || []; const k = c.check.filter((_, i) => st[i]).length; n.textContent = k === c.check.length ? '✓ All done — well done!' : k + ' of ' + c.check.length + ' done'; n.className = 'pvk-n' + (k === c.check.length ? ' ok' : ''); };
  c.check.forEach((t, i) => {
    const row = el(`<label class="pvk-r"><input type="checkbox"><span>${esc(t)}</span></label>`);
    const cb = row.querySelector('input'); cb.checked = !!(getC()[c.file] || [])[i];
    cb.onchange = () => { try { const a = getC(); const st = a[c.file] || []; st[i] = cb.checked ? 1 : 0; a[c.file] = st; localStorage.setItem(CK, JSON.stringify(a)); } catch (e) {} sync(); };
    l.appendChild(row);
  });
  sync(); return box;
}

const QK = 'pv-clips-quiz';
const getQ = () => { try { return JSON.parse(localStorage.getItem(QK) || '{}'); } catch (e) { return {}; } };
function quiz(c) {
  if (!c.quiz || !c.quiz.length) return null;
  const box = el('<div class="pvq"><div class="pvq-h">Quick quiz</div><div class="pvq-b"></div></div>');
  const body = box.querySelector('.pvq-b'); let qi = 0, score = 0;
  const done = () => { try { const a = getQ(); a[c.file] = score; localStorage.setItem(QK, JSON.stringify(a)); } catch (e) {} };
  const show = () => {
    body.innerHTML = '';
    if (qi >= c.quiz.length) { done(); const r = el('<div class="pvq-r"></div>'); r.textContent = 'Score: ' + score + ' of ' + c.quiz.length + (score === c.quiz.length ? ' — great, you are ready for the next clip.' : ' — replay the clip and try again.'); const b = el('<button class="pvq-b2">Try again</button>'); b.onclick = () => { qi = 0; score = 0; show(); }; body.appendChild(r); body.appendChild(b); return; }
    const q = c.quiz[qi]; const h = el('<div class="pvq-q"></div>'); h.textContent = (qi + 1) + '/' + c.quiz.length + '  ' + q.q; body.appendChild(h);
    const fb = el('<div class="pvq-f"></div>');
    q.o.forEach((t, i) => { const b = el('<button class="pvq-o"></button>'); b.textContent = t; b.onclick = () => {
      body.querySelectorAll('.pvq-o').forEach((x, k) => { x.disabled = true; if (k === q.a) x.classList.add('ok'); });
      if (i === q.a) score++; else b.classList.add('no');
      fb.textContent = (i === q.a ? 'Correct. ' : 'Not quite. ') + q.e;
      const nx = el('<button class="pvq-b2"></button>'); nx.textContent = qi + 1 < c.quiz.length ? 'Next question' : 'See score'; nx.onclick = () => { qi++; show(); }; fb.appendChild(document.createElement('br')); fb.appendChild(nx);
    }; body.appendChild(b); });
    body.appendChild(fb);
  };
  show(); return box;
}

function playlist(clips, opts) {
  const w0 = getW(); let cur = 0, auto = true;
  const root = el(`<div class="pvc"><div class="pvc-h"><b>${esc(opts.label || 'Watch this part')}</b><span>${clips.length} short clip${clips.length > 1 ? 's' : ''}</span><span class="sp"></span><span class="pvc-n"></span><div class="pvc-bar"><i></i></div></div>
<div class="pvc-body"><div class="pvc-main"><video controls preload="metadata" playsinline></video></div><div class="pvc-list"></div></div>
<div class="pvc-ft"><label><input type="checkbox" checked> Play next clip automatically</label><span>Clips are mock screens; follow the written steps in the real app.</span></div></div>`);
  const v = root.querySelector('video'), list = root.querySelector('.pvc-list');
  const ckSlot = el('<div class="pvk-slot"></div>'); root.querySelector('.pvc-ft').insertAdjacentElement('beforebegin', ckSlot);
  const upd = () => {
    const w = getW(); const n = clips.filter((c) => w[c.file]).length;
    root.querySelector('.pvc-n').textContent = n + ' of ' + clips.length + ' watched';
    root.querySelector('.pvc-bar i').style.width = (100 * n / clips.length) + '%';
    list.querySelectorAll('.pvc-it').forEach((r, i) => { r.classList.toggle('w', !!w[clips[i].file]); r.classList.toggle('on', i === cur); r.querySelector('.pvc-ck').textContent = w[clips[i].file] ? '✓' : ''; });
  };
  clips.forEach((c, i) => {
    const r = el(`<div class="pvc-it"><img loading="lazy" src="${BASE + c.poster}" alt=""><div class="t">${esc(c.title)}<small>${fmt(c.dur)}</small></div><div class="pvc-ck"></div></div>`);
    r.onclick = () => { play(i, true); }; list.appendChild(r);
  });
  function play(i, go) { cur = i; ckSlot.innerHTML = ''; v.poster = BASE + clips[i].poster; v.src = BASE + clips[i].file; if (go) v.play().catch(() => {}); upd(); }
  v.addEventListener('timeupdate', () => { if (v.duration && v.currentTime / v.duration > 0.85 && !getW()[clips[cur].file]) { setW(clips[cur].file); upd(); } });
  v.addEventListener('ended', () => { setW(clips[cur].file); upd(); if (auto && cur < clips.length - 1) play(cur + 1, true); });
  root.querySelector('input').onchange = (e) => { auto = e.target.checked; };
  const first = clips.findIndex((c) => !w0[c.file]);
  play(first < 0 ? 0 : first, false);
  root.pvPlay = play;
  return root;
}

function inline(c) {
  const w = getW();
  const d = el(`<div class="pvi${w[c.file] ? ' w' : ''}" data-pvc="1"><div class="th"><img loading="lazy" src="${BASE + c.poster}" alt=""></div><div><b>Watch: ${esc(c.title)}</b><span>${fmt(c.dur)} · short demo clip</span></div></div>`);
  d.onclick = () => {
    if (d.classList.contains('open')) return;
    d.classList.add('open'); d.innerHTML = `<video controls autoplay playsinline src="${BASE + c.file}" poster="${BASE + c.poster}"></video>`;
    const v = d.querySelector('video'); 
    v.addEventListener('timeupdate', () => { if (v.duration && v.currentTime / v.duration > 0.85 && !getW()[c.file]) { setW(c.file); d.classList.add('w'); } });
    v.addEventListener('ended', () => { setW(c.file); });
  };
  return d;
}

function run() {
  const path = norm(location.pathname);
  load().then((m) => {
    if (!m.length) return;
    const art = document.querySelector('.theme-doc-markdown') || document.querySelector('article');
    if (!art || art.dataset.pvc === path) return;
    // Session Objectives page → everything, grouped by Part
    if (path.includes('Session 1 —') && /Session Objectives$/.test(path)) {
      art.dataset.pvc = path; css();
      const hostEl = el('<div class="pva"><h2>Watch the clips, Part by Part</h2></div>');
      const order = []; m.forEach((c) => { if (!order.includes(c.part)) order.push(c.part); });
      order.forEach((p, k) => {
        const cl = m.filter((c) => c.part === p);
        const d = el(`<details${k === 0 ? ' open' : ''}><summary>${esc(cl[0].partTitle)}<small>${cl.length} clips</small></summary></details>`);
        let made = false; d.addEventListener('toggle', () => { if (d.open && !made) { made = true; d.appendChild(playlist(cl, { label: p })); } });
        if (d.open) { made = true; d.appendChild(playlist(cl, { label: p })); }
        hostEl.appendChild(d);
      });
      const h1 = art.querySelector('h1'); (h1 || art.firstChild).insertAdjacentElement(h1 ? 'afterend' : 'beforebegin', hostEl);
      return;
    }
    const mine = m.filter((c) => norm(c.page) === path);
    if (!mine.length) return;
    art.dataset.pvc = path; css();
    const h1 = art.querySelector('h1');
    const pl = playlist(mine, { label: mine[0].part + ' · watch' });
    if (h1) h1.insertAdjacentElement('afterend', pl);
    mine.forEach((c) => {
      if (!c.anchor) return;
      const h = document.getElementById(c.anchor);
      if (!h) return;
      let at = h; while (at.nextElementSibling && at.nextElementSibling.dataset && at.nextElementSibling.dataset.pvc) at = at.nextElementSibling;
      at.insertAdjacentElement('afterend', inline(c));
    });
  });
}
export function onRouteDidUpdate() { setTimeout(run, 80); setTimeout(run, 700); setTimeout(run, 1800); }
if (typeof window !== 'undefined') window.addEventListener('load', () => { setTimeout(run, 300); setTimeout(run, 1500); });
