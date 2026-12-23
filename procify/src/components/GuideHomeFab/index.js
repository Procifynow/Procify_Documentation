import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import styles from './styles.module.css';

// Matches a topic page inside a guide, e.g. /docs/Docs/User%20Guide/AWS%20Automation/How%20to%20run%20A%20Pipeline
const TOPIC = /^(.*\/docs\/Docs\/(?:User(?:%20| )Guide|Installation(?:%20| )Guide)\/[^/]+)\/(.+?)\/?$/;

// Round "guide front page" button: shows on every topic page of a guide and returns to that guide's front page.
export default function GuideHomeFab() {
  const {pathname} = useLocation();
  const m = TOPIC.exec(pathname);
  if (!m || m[2].toLowerCase() === 'introduction') return null;
  return (
    <Link className={styles.fab} to={`${m[1]}/Introduction`} aria-label="Back to the guide front page" title="Back to the guide front page">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 11l9-8 9 8" /><path d="M5 10v10h5v-6h4v6h5V10" />
      </svg>
      <span>Guide home</span>
    </Link>
  );
}
