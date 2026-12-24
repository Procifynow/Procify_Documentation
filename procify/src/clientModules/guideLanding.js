import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

// Fills the "Topics" panel on a guide front page (<div class="gh-auto">) from the guide's left-sidebar links,
// so the list always matches the guide and new pages appear without editing the front page.
if (ExecutionEnvironment.canUseDOM) {
  const ICONS = [
    '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h9"/>',
    '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    '<path d="M4 6h16M4 12h16M4 18h10"/>',
  ];
  const fill = () => {
    const panel = document.querySelector('.gh-auto:not([data-filled])');
    if (!panel) return;
    // The guide's own folder link is also "active" and sits in the parent list (all guides), so use the leaf page link instead.
    const actives = Array.from(document.querySelectorAll('nav.menu a.menu__link--active, .theme-doc-sidebar-menu a.menu__link--active'));
    // On the Introduction page the guide's folder link is the only active link (the Introduction itself is hidden in the sidebar).
    const folder = actives.filter((a) => a.classList.contains('menu__link--sublist')).pop();
    const li = folder && folder.closest('li');
    const list = li && li.querySelector('ul.menu__list');
    const active = folder;
    if (!list) return;
    const links = Array.from(list.querySelectorAll('a.menu__link[href]')).filter((a) => a !== active);
    if (!links.length) return;
    panel.textContent = '';
    if (links.length > 10) panel.classList.add('gh-many');
    links.forEach((a, i) => {
      const t = document.createElement('a');
      t.className = 'gh-tile';
      t.href = a.getAttribute('href');
      const n = document.createElement('span');
      n.className = 'gh-tn';
      n.textContent = String(i + 2);
      const ic = document.createElement('span');
      ic.className = 'gh-ti';
      ic.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[i % ICONS.length] + '</svg>';
      const s = document.createElement('strong');
      s.textContent = a.textContent.trim();
      const go = document.createElement('span');
      go.className = 'gh-go';
      go.textContent = 'Open \u2192';
      t.append(n, ic, s, go);
      panel.appendChild(t);
    });
    const btn = document.querySelector('.gh .gh-btn');
    if (btn) btn.setAttribute('href', links[0].getAttribute('href'));
    panel.dataset.filled = '1';
  };

  const go = (href) => {
    window.history.pushState({}, '', href);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo(0, 0);
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('.gh a[href]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const href = a.getAttribute('href');
    if (!href || href.charAt(0) !== '/') return;
    e.preventDefault();
    go(href);
  });

  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; fill(); });
  }).observe(document.body, {childList: true, subtree: true});
  fill();
}
