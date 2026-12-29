import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

// When a page opens (for example from the search box), make sure the left sidebar shows where you are:
// the guide is expanded (Docusaurus does that), the guide title / topic is highlighted (see custom.css),
// the sidebar scrolls to it, and the guide title pulses once when you arrive in a different guide.
const guideKey = (pathname) =>
  decodeURIComponent(pathname || '').split('/').filter(Boolean).slice(0, 4).join('/');

function scrollParent(el) {
  let p = el && el.parentElement;
  while (p && p !== document.body) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight) return p;
    p = p.parentElement;
  }
  return null;
}

function focusSidebar(pulse) {
  const menu = document.querySelector('.theme-doc-sidebar-menu');
  if (!menu) return false;
  const leaf = menu.querySelector('a.menu__link--active:not(.menu__link--sublist)');
  const folder = menu.querySelector(
    '.theme-doc-sidebar-item-category-level-2 > .menu__list-item-collapsible > a.menu__link--active',
  );
  const target = leaf || folder;
  if (!target) return false;
  const sc = scrollParent(target);
  if (sc) {
    const tr = target.getBoundingClientRect();
    const sr = sc.getBoundingClientRect();
    // keep the guide title visible above the active topic when there is room
    const anchor = folder && leaf ? folder : target;
    const ar = anchor.getBoundingClientRect();
    const want = Math.min(tr.top, ar.top) - sr.top - 80;
    sc.scrollTo({top: Math.max(0, sc.scrollTop + want), behavior: 'smooth'});
  }
  if (pulse) {
    [folder, leaf].forEach((el) => {
      if (!el) return;
      el.classList.remove('sb-pulse');
      void el.offsetWidth;
      el.classList.add('sb-pulse');
    });
  }
  return true;
}

if (ExecutionEnvironment.canUseDOM) {
  var lastKey = '';
}

export function onRouteDidUpdate({location}) {
  if (!ExecutionEnvironment.canUseDOM) return;
  const key = guideKey(location.pathname);
  const pulse = key !== lastKey;
  lastKey = key;
  // the sidebar renders a moment after the route changes; try a few times
  [120, 450, 1000].forEach((ms, i) => setTimeout(() => focusSidebar(pulse && i === 0 ? true : false), ms));
}
