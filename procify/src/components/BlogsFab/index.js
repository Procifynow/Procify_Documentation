import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useLocation} from '@docusaurus/router';
import styles from './styles.module.css';

const icon = {width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true};

// Floating shortcuts to "Blogs" and "Community", stacked above the "Ask the docs" button on every page.
export default function BlogsFab() {
  const {pathname} = useLocation();
  const blogsUrl = useBaseUrl('/blogs');
  const communityUrl = useBaseUrl('/community');
  const here = pathname.replace(/\/$/, '');
  return (
    <>
      {!here.endsWith('/community') && (
        <Link className={`${styles.fab} ${styles.second}`} to={communityUrl} aria-label="Community">
          <svg {...icon}><path d="M21 15a2 2 0 01-2 2H8l-5 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>
          <span>Community</span>
        </Link>
      )}
      {!here.endsWith('/blogs') && (
        <Link className={`${styles.fab} ${here.endsWith('/community') ? styles.second : styles.first}`} to={blogsUrl} aria-label="App Teams Blogs">
          <svg {...icon}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" /></svg>
          <span>Blogs</span>
        </Link>
      )}
    </>
  );
}
