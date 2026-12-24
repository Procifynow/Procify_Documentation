import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import siteConfig from '@generated/docusaurus.config';
import './guideLanding';

// Makes breadcrumb items that are plain text (folders without their own page) clickable:
//  - "Training Guide" / "User Guide" open their landing pages,
//  - any other folder (e.g. "Session 3 — Entity Configuration") opens the first page
//    listed under it in the left sidebar.
if (ExecutionEnvironment.canUseDOM) {
  const BASE = siteConfig.baseUrl.replace(/\/$/, '');
  const SPECIAL = {
    'Training Guide': '/training-guide',
    'User Guide': '/user-guide',
    Documentation: '/documentation',
  };

  const target = (label) => {
    if (SPECIAL[label]) return BASE + SPECIAL[label];
    for (const a of document.querySelectorAll('.menu__link--sublist')) {
      if (a.textContent.trim() !== label) continue;
      const li = a.closest('li');
      const first = li && li.querySelector('ul a.menu__link[href]');
      if (first) return first.getAttribute('href');
    }
    return null;
  };

  const go = (href) => {
    window.history.pushState({}, '', href);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo(0, 0);
  };

  const mark = () => {
    document.querySelectorAll('.breadcrumbs__link').forEach((el) => {
      if (el.tagName === 'A' || el.dataset.bc) return;
      const href = target(el.textContent.trim());
      if (!href) return;
      el.dataset.bc = href;
      el.setAttribute('role', 'link');
      el.setAttribute('tabindex', '0');
    });
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest && e.target.closest('.breadcrumbs__link[data-bc]');
    if (el) go(el.dataset.bc);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const el = e.target.closest && e.target.closest('.breadcrumbs__link[data-bc]');
    if (el) go(el.dataset.bc);
  });

  // Breadcrumbs re-render on every page change, so mark them again after each change.
  new MutationObserver(mark).observe(document.body, {childList: true, subtree: true});
  mark();
}
