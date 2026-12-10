import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './training-guide.module.css';

// Landing page of the "Training Guide" menu: every course with a picture card per
// session. Data comes from docusaurus.config.js (customFields.trainingCatalog).
// Pictures: static/img/training-guide/<course>-<n>.png ("beginner" / "level2").

// Docusaurus routes use a literal & and , (percent-encoded ones give "Page Not Found")
const routePath = (p) => p.replace(/%26/g, '&').replace(/%2C/g, ',');
const courseKey = (title) => (/beginner/i.test(title) ? 'beginner' : /level\s*2/i.test(title) ? 'level2' : null);
const courseBlurb = (title) =>
  /beginner/i.test(title)
    ? 'A training manual for application creation, knowledge and work reference. Eight hands-on sessions.'
    : /level\s*2/i.test(title)
    ? 'Enhancing the Customer Complaints application. Eight advanced sessions after Developer Level 1.'
    : 'Structured training for Procify development and configuration.';

function SessionCard({course, s}) {
  const key = courseKey(course.title);
  const src = useBaseUrl(key ? `/img/training-guide/${key}-${s.n}.png` : '/img/user-guides/default.png');
  const fallback = useBaseUrl('/img/user-guides/default.png');
  return (
    <Link className={styles.card} to={routePath(s.path)} aria-label={`Open ${s.label}`}>
      <img
        className={styles.img}
        src={src}
        alt={s.label}
        loading="lazy"
        onError={(e) => {
          if (!e.currentTarget.dataset.fb) {
            e.currentTarget.dataset.fb = '1';
            e.currentTarget.src = fallback;
          }
        }}
      />
      <span className={styles.open}>
        Open session <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

function SideGroup({course, shown}) {
  const [open, setOpen] = useState(true);
  const first = course.pages[0] || course.sessions[0];
  return (
    <div className={styles.sGroup}>
      <div className={styles.sHead}>
        <a className={styles.sTitle} href={`#${courseKey(course.title) || course.title}`}>{course.title}</a>
        <button type="button" className={`${styles.sToggle} ${open ? styles.sOpen : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={`${open ? 'Collapse' : 'Expand'} ${course.title}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </button>
      </div>
      {open && (
        <div className={styles.sList}>
          {course.pages.map((p) => (
            <Link key={p.path} className={styles.sLink} to={routePath(p.path)}>{p.label}</Link>
          ))}
          {shown.map((s) => (
            <Link key={s.path} className={styles.sLink} to={routePath(s.path)}>{s.label}</Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function TrainingGuide() {
  const {siteConfig} = useDocusaurusContext();
  const courses = siteConfig.customFields?.trainingCatalog || [];
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const filtered = useMemo(
    () => courses.map((c) => ({c, shown: c.sessions.filter((s) => s.label.toLowerCase().includes(term))})),
    [courses, term],
  );
  const total = courses.reduce((n, c) => n + c.sessions.length, 0);
  const found = filtered.reduce((n, f) => n + f.shown.length, 0);

  return (
    <Layout title="Training Guide" description="Structured training material for Procify development and configuration.">
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.eyebrow}>Procify documentation</div>
            <h1 className={styles.title}>Training Guide</h1>
            <p className={styles.lead}>Structured training material for Procify development and configuration. Pick a course, then a session.</p>
            <input className={styles.search} type="search" placeholder={`Search ${total} sessions…`} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search sessions" />
          </div>
        </section>
        <div className={styles.container}>
          <div className={styles.layout}>
            <aside className={styles.side} aria-label="Courses">
              <div className={styles.sideHead}>Courses</div>
              <div className={styles.sideScroll}>
                {filtered.map(({c, shown}) => (
                  <SideGroup key={c.title} course={c} shown={shown} />
                ))}
              </div>
            </aside>
            <div className={styles.main}>
              {filtered.map(({c, shown}) => (
                <section key={c.title} id={courseKey(c.title) || c.title} className={styles.course}>
                  <div className={styles.courseHead}>
                    <div>
                      <h2 className={styles.courseTitle}>{c.title}</h2>
                      <p className={styles.courseText}>{courseBlurb(c.title)}</p>
                    </div>
                    {c.pages[0] && (
                      <Link className={styles.start} to={routePath(c.pages[0].path)}>Start course →</Link>
                    )}
                  </div>
                  {shown.length ? (
                    <div className={styles.grid}>
                      {shown.map((s) => (
                        <SessionCard key={s.path} course={c} s={s} />
                      ))}
                    </div>
                  ) : (
                    <p className={styles.none}>{term ? 'No session matches your search.' : 'No sessions yet.'}</p>
                  )}
                </section>
              ))}
              {term && !found && <p className={styles.none}>No session matches “{q}”.</p>}
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
