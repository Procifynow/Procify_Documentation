import React, {useEffect, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import news from '@site/src/data/news';
import styles from './styles.module.css';

const KEY = 'procify-news-dismissed';

function loadDismissed() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch (e) {
    return [];
  }
}
function saveDismissed(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {}
}
const fmt = (d) =>
  new Date(d + 'T00:00:00').toLocaleDateString(undefined, {year: 'numeric', month: 'short', day: 'numeric'});

function Item({item, onDismiss, dismissed}) {
  const [more, setMore] = useState(false);
  const href = useBaseUrl(item.link ? encodeURI(item.link) : '');
  const isExternal = item.link && /^https?:/i.test(item.link);
  const long = item.text.length > 110;
  return (
    <div className={styles.item + (dismissed ? ' ' + styles.dim : '')}>
      <div className={styles.body}>
        <div className={styles.title}>{item.title}</div>
        <div className={styles.text + (more ? '' : ' ' + styles.clamp)}>{item.text}</div>
        <div className={styles.meta}>
          <span>{fmt(item.date)}</span>
          {long && (
            <button type="button" className={styles.linkBtn} onClick={() => setMore(!more)}>
              {more ? 'Show Less' : 'Show More'}
            </button>
          )}
        </div>
      </div>
      <div className={styles.actions}>
        {item.link && (
          <a
            className={styles.linkBtn}
            href={isExternal ? item.link : href}
            {...(isExternal ? {target: '_blank', rel: 'noopener noreferrer'} : {})}
          >
            Visit Link
          </a>
        )}
        {!dismissed && (
          <button type="button" className={styles.x} aria-label="Dismiss" onClick={() => onDismiss(item.id)}>
            ×
          </button>
        )}
      </div>
    </div>
  );
}

export default function NewsBell() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const ref = useRef(null);

  useEffect(() => setDismissed(loadDismissed()), []);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const active = news.filter((n) => !dismissed.includes(n.id));
  const shown = showAll ? news : active;
  const dismiss = (id) => {
    const next = [...dismissed, id];
    setDismissed(next);
    saveDismissed(next);
  };
  const dismissAll = () => {
    const next = news.map((n) => n.id);
    setDismissed(next);
    saveDismissed(next);
  };

  return (
    <div className={styles.wrap} ref={ref}>
      <button
        type="button"
        className={styles.bell}
        aria-label={`News${active.length ? `, ${active.length} new` : ''}`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.7 21a2 2 0 0 1-3.4 0" />
        </svg>
        {active.length > 0 && <span className={styles.badge}>{active.length}</span>}
      </button>
      {open && (
        <div className={styles.panel} role="dialog" aria-label="News">
          <div className={styles.head}>News</div>
          <div className={styles.list}>
            {shown.length === 0 && <div className={styles.empty}>No news right now.</div>}
            {shown.map((n) => (
              <Item key={n.id} item={n} onDismiss={dismiss} dismissed={dismissed.includes(n.id)} />
            ))}
          </div>
          <div className={styles.foot}>
            {active.length > 0 && (
              <button type="button" className={styles.footBtn} onClick={dismissAll}>
                Dismiss All News Items
              </button>
            )}
            <button type="button" className={styles.footBtn} onClick={() => setShowAll(!showAll)}>
              {showAll ? 'Show New Only' : 'Show All News'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
