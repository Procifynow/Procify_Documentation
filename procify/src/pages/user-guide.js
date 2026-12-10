import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './user-guide.module.css';

// Landing page of the "User Guide" menu: one picture card per guide.
// The guide list comes from docusaurus.config.js (customFields.docCatalog),
// so a new guide folder shows up here after the next restart. Pictures live in
// static/img/user-guides/<slug>.png (slug = title in lowercase, other characters -> "-");
// guides without a picture get default.png.

// Docusaurus routes use a literal & and , (percent-encoded ones give "Page Not Found")
const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const routePath = (p) => p.replace(/%26/g, '&').replace(/%2C/g, ',');

function Card({item}) {
  const src = useBaseUrl(`/img/user-guides/${slugify(item.label)}.png`);
  const fallback = useBaseUrl('/img/user-guides/default.png');
  return (
    <Link className={styles.card} to={routePath(item.path)} aria-label={`Open ${item.label} guide`}>
      <img
        className={styles.img}
        src={src}
        alt={item.label}
        loading="lazy"
        onError={(e) => {
          if (!e.currentTarget.dataset.fb) {
            e.currentTarget.dataset.fb = '1';
            e.currentTarget.src = fallback;
          }
        }}
      />
      <span className={styles.open}>
        Open guide <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

export default function UserGuide() {
  const {siteConfig} = useDocusaurusContext();
  const catalog = (siteConfig.customFields?.docCatalog || []).find((c) => c.label === 'User Guide');
  const items = useMemo(
    () => [...(catalog?.items || [])].sort((a, b) => a.label.localeCompare(b.label, undefined, {sensitivity: 'base'})),
    [catalog],
  );
  const [q, setQ] = useState('');
  const shown = items.filter((i) => i.label.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <Layout title="User Guide" description="Learn how to configure and use Procify features and functionality.">
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.eyebrow}>Procify documentation</div>
            <h1 className={styles.title}>User Guide</h1>
            <p className={styles.lead}>
              Learn how to configure and use Procify features and functionality. Pick a guide to open it.
            </p>
            <input
              className={styles.search}
              type="search"
              placeholder={`Search ${items.length} guides…`}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search guides"
            />
          </div>
        </section>
        <div className={styles.container}>
          <div className={styles.layout}>
            <aside className={styles.side} aria-label="All guides">
              <div className={styles.sideHead}>All guides <span>{shown.length}</span></div>
              <nav className={styles.sideList}>
                {shown.map((i) => (
                  <Link key={i.path} className={styles.sideLink} to={routePath(i.path)}>
                    {i.label}
                  </Link>
                ))}
                {!shown.length && <p className={styles.none}>No match</p>}
              </nav>
            </aside>
            <div className={styles.main}>
              <div className={styles.count}>
                {shown.length} {shown.length === 1 ? 'guide' : 'guides'}
                {q ? ` matching “${q}”` : ''}
              </div>
              {shown.length ? (
                <div className={styles.grid}>
                  {shown.map((i) => (
                    <Card key={i.path} item={i} />
                  ))}
                </div>
              ) : (
                <p className={styles.none}>No guide matches your search.</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
