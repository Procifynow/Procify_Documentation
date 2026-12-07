import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

// Makes the Training Guide landing cards interactive (see .tg-grid in the Introduction pages):
// progress tracking (saved in this browser), a "continue" button, a filter box and a small celebration.
const PREFIX = 'procify-training-progress:';

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch (e) {
    return [];
  }
}
function save(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (e) {}
}

function confetti() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#c00000', '#e67e00', '#0f7a55', '#1a73e8', '#f4b400', '#8e24aa'];
  const wrap = document.createElement('div');
  wrap.className = 'tg-confetti-wrap';
  for (let i = 0; i < 60; i += 1) {
    const s = document.createElement('span');
    s.className = 'tg-confetti';
    s.style.left = Math.random() * 100 + '%';
    s.style.background = colors[i % colors.length];
    s.style.animationDelay = Math.random() * 0.6 + 's';
    s.style.animationDuration = 1.8 + Math.random() * 1.4 + 's';
    s.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
    wrap.appendChild(s);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 3600);
}

function enhance() {
  const grid = document.querySelector('.tg-grid');
  if (!grid || grid.dataset.tg) return;
  grid.dataset.tg = '1';

  const cards = Array.from(grid.querySelectorAll('.tg-card'));
  const key = PREFIX + location.pathname.replace(/\/+$/, '');
  const done = new Set(load(key));
  const total = cards.length;

  const bar = document.createElement('div');
  bar.className = 'tg-toolbar';
  bar.innerHTML =
    '<div class="tg-progress">' +
    '<div class="tg-progress__top"><strong class="tg-progress__label"></strong><span class="tg-progress__pct"></span></div>' +
    '<div class="tg-bar"><div class="tg-bar__fill"></div></div>' +
    '</div>' +
    '<div class="tg-tools">' +
    '<input class="tg-filter" type="search" placeholder="Filter sessions…" aria-label="Filter sessions" />' +
    '<a class="tg-btn tg-continue" href="#"></a>' +
    '<button type="button" class="tg-reset">Reset progress</button>' +
    '</div>';
  grid.parentNode.insertBefore(bar, grid);

  const label = bar.querySelector('.tg-progress__label');
  const pct = bar.querySelector('.tg-progress__pct');
  const fill = bar.querySelector('.tg-bar__fill');
  const cont = bar.querySelector('.tg-continue');
  const filter = bar.querySelector('.tg-filter');
  const reset = bar.querySelector('.tg-reset');

  const empty = document.createElement('p');
  empty.className = 'tg-empty';
  empty.textContent = 'No session matches your filter.';
  empty.style.display = 'none';
  grid.parentNode.insertBefore(empty, grid.nextSibling);

  function refresh() {
    const n = done.size;
    const p = total ? Math.round((n / total) * 100) : 0;
    label.textContent = n + ' of ' + total + ' sessions completed';
    pct.textContent = p + '%';
    fill.style.width = p + '%';
    fill.classList.toggle('tg-bar__fill--full', n === total && total > 0);
    cards.forEach((c, i) => {
      const on = done.has(i);
      c.classList.toggle('tg-done', on);
      const b = c.querySelector('.tg-check');
      if (b) {
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.title = on ? 'Completed. Click to undo' : 'Mark as complete';
      }
    });
    const next = cards.findIndex((_, i) => !done.has(i));
    if (n === 0) {
      cont.textContent = 'Start Session 1';
      cont.href = cards[0].getAttribute('href');
    } else if (next === -1) {
      cont.textContent = 'All done! Review Session 1';
      cont.href = cards[0].getAttribute('href');
    } else {
      cont.textContent = 'Continue with Session ' + (next + 1);
      cont.href = cards[next].getAttribute('href');
    }
    reset.style.display = n ? '' : 'none';
  }

  cards.forEach((c, i) => {
    c.style.setProperty('--i', i);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tg-check';
    b.innerHTML = '<span aria-hidden="true">&#10003;</span>';
    b.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (done.has(i)) done.delete(i);
      else done.add(i);
      save(key, Array.from(done));
      refresh();
      if (done.size === total && done.has(i)) confetti();
    });
    c.appendChild(b);
  });

  filter.addEventListener('input', () => {
    const q = filter.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach((c) => {
      const match = !q || c.textContent.toLowerCase().includes(q);
      c.style.display = match ? '' : 'none';
      if (match) shown += 1;
    });
    empty.style.display = shown ? 'none' : '';
  });

  reset.addEventListener('click', () => {
    done.clear();
    save(key, []);
    refresh();
  });

  refresh();
}

if (ExecutionEnvironment.canUseDOM) {
  // eslint-disable-next-line no-undef
  window.addEventListener('load', () => setTimeout(enhance, 100));
}

export function onRouteDidUpdate() {
  if (!ExecutionEnvironment.canUseDOM) return;
  setTimeout(enhance, 60);
  setTimeout(enhance, 400); // in case the page was still rendering
}
