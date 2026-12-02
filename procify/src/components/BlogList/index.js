import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

import styles from './styles.module.css';

// "App Teams – Blogs" list page (/blogs): a simple list, newest first.
// Each row: team (front matter `team:`), date, title, short description, Read More.
// Registered in docusaurus.config.js (blog option blogListComponent).

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function BlogList({ items, metadata }) {
  return (
    <Layout title={metadata.blogTitle} description={metadata.blogDescription}>
      <div className={styles.page}>
        <header className={styles.head}>
          <div className={styles.container}>
            <h1 className={styles.title}>{metadata.blogTitle}</h1>
            <p className={styles.lead}>{metadata.blogDescription}</p>
          </div>
        </header>

        <main className={styles.container}>
          <ul className={styles.list}>
            {items.map(({ content }) => {
              const m = content.metadata;
              const team = content.frontMatter.team || 'App Teams';
              return (
                <li key={m.permalink} className={styles.row}>
                  <div className={styles.meta}>
                    <span className={styles.team}>{team}</span>
                    <time className={styles.date} dateTime={m.date}>
                      {formatDate(m.date)}
                    </time>
                  </div>

                  <h2 className={styles.rowTitle}>
                    <Link to={m.permalink}>{m.title}</Link>
                  </h2>

                  {m.description && <p className={styles.text}>{m.description}</p>}

                  <Link className={styles.more} to={m.permalink}>
                    Read More →
                  </Link>
                </li>
              );
            })}
          </ul>
        </main>
      </div>
    </Layout>
  );
}
