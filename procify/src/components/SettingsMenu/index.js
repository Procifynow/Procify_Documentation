import React, {useEffect, useRef, useState} from 'react';
import {useColorMode} from '@docusaurus/theme-common';
import styles from './styles.module.css';

const KEY = 'procify-appearance';
const OPTIONS = [
  {id: 'light', label: 'Light'},
  {id: 'dark', label: 'Dark'},
  {id: 'hcb', label: 'High Contrast Black'},
  {id: 'hcw', label: 'High Contrast White'},
  {id: 'auto', label: 'Auto (Depending on the OS Settings)'},
];
const LANGUAGES = [{id: 'en', label: 'English'}];

function stored() {
  try {
    const v = localStorage.getItem(KEY);
    return OPTIONS.some((o) => o.id === v) ? v : 'light';
  } catch (e) {
    return 'light';
  }
}

const Icon = ({d, children}) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export default function SettingsMenu() {
  const {setColorMode} = useColorMode();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null); // 'appearance' | 'language'
  const [about, setAbout] = useState(false);
  const [pref, setPref] = useState('light');
  const ref = useRef(null);

  useEffect(() => setPref(stored()), []);

  // Apply the chosen appearance (and follow the OS when "Auto" is chosen).
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const osDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      let mode = 'light';
      let hc = '';
      if (pref === 'dark') mode = 'dark';
      else if (pref === 'hcb') {
        mode = 'dark';
        hc = 'black';
      } else if (pref === 'hcw') hc = 'white';
      else if (pref === 'auto') mode = osDark ? 'dark' : 'light';
      if (hc) root.setAttribute('data-hc', hc);
      else root.removeAttribute('data-hc');
      setColorMode(mode, {persist: false});
    };
    apply();
    if (pref !== 'auto') return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [pref, setColorMode]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && (setOpen(false), setSub(null));
    const onKey = (e) => e.key === 'Escape' && (setOpen(false), setSub(null), setAbout(false));
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (id) => {
    setPref(id);
    try {
      localStorage.setItem(KEY, id);
    } catch (e) {}
    setOpen(false);
    setSub(null);
  };

  return (
    <div className={styles.wrap} ref={ref}>
      <button type="button" className={styles.gear} aria-label="Settings" aria-expanded={open} onClick={() => { setOpen(!open); setSub(null); }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      </button>

      {open && (
        <div className={styles.menu} role="menu">
          <button type="button" className={styles.row} onClick={() => { setAbout(true); setOpen(false); }}>
            <Icon><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></Icon>
            <span>About</span>
          </button>
          <button type="button" className={styles.row + (sub === 'appearance' ? ' ' + styles.active : '')} onClick={() => setSub(sub === 'appearance' ? null : 'appearance')}>
            <Icon><circle cx="12" cy="12" r="10" /><circle cx="8" cy="10" r="1" /><circle cx="12" cy="7" r="1" /><circle cx="16" cy="10" r="1" /></Icon>
            <span>Appearance</span>
            <span className={styles.chev}>›</span>
          </button>
          <button type="button" className={styles.row + (sub === 'language' ? ' ' + styles.active : '')} onClick={() => setSub(sub === 'language' ? null : 'language')}>
            <Icon><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></Icon>
            <span>Language</span>
            <span className={styles.chev}>›</span>
          </button>

          {sub === 'appearance' && (
            <div className={styles.sub} role="menu">
              {OPTIONS.map((o) => (
                <button key={o.id} type="button" className={styles.subRow + (pref === o.id ? ' ' + styles.selected : '')} onClick={() => choose(o.id)}>
                  {o.label}
                </button>
              ))}
            </div>
          )}
          {sub === 'language' && (
            <div className={styles.sub} role="menu">
              {LANGUAGES.map((l) => (
                <button key={l.id} type="button" className={styles.subRow + ' ' + styles.selected} onClick={() => { setOpen(false); setSub(null); }}>
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {about && (
        <div className={styles.overlay} onClick={() => setAbout(false)}>
          <div className={styles.dialog} role="dialog" aria-label="About" onClick={(e) => e.stopPropagation()}>
            <h3>About</h3>
            <p><strong>Procify Documentation</strong></p>
            <p>The official knowledge hub for the Procify platform. Everything you need to build, deploy and run your applications:</p>
            <ul className={styles.aboutList}>
              <li><strong>User Guides:</strong> step-by-step guidance for every Procify module</li>
              <li><strong>Installation Guides:</strong> setup and configuration for each environment</li>
              <li><strong>Training Guide:</strong> structured sessions with videos, quizzes and hands-on practice</li>
              <li><strong>Release Notes:</strong> what is new, improved and fixed in every version</li>
              <li><strong>Blogs:</strong> product updates, technical articles and tips from the application teams</li>
              <li><strong>Community:</strong> ask questions, share solutions and learn from other users</li>
            </ul>
            <button type="button" className={styles.close} onClick={() => setAbout(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
