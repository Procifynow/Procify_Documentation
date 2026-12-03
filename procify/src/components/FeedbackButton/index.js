import React, {useEffect, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

const FACES = [
  {v: 1, e: '😞', t: 'Very poor'},
  {v: 2, e: '😕', t: 'Poor'},
  {v: 3, e: '😐', t: 'Okay'},
  {v: 4, e: '🙂', t: 'Good'},
  {v: 5, e: '😍', t: 'Excellent'},
];
const TOPICS = ['Content is unclear', 'Something is missing or wrong', 'Site problem or bug', 'Suggestion', 'Compliment', 'Other'];

export default function FeedbackButton() {
  const {siteConfig} = useDocusaurusContext();
  const endpoint = siteConfig.customFields?.feedbackEndpoint || '';
  const configured = endpoint && !endpoint.includes('YOUR_FORM_ID');
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | done | error

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const reset = () => {
    setRating(0);
    setTopic(TOPICS[0]);
    setMessage('');
    setEmail('');
    setState('idle');
  };
  const close = () => {
    setOpen(false);
    if (state === 'done') reset();
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!configured) {
      setState('error');
      return;
    }
    setState('sending');
    try {
      const data = {
        rating: rating ? `${rating}/5 (${FACES[rating - 1].t})` : 'not rated',
        topic,
        message,
        email,
        page: window.location.href,
        title: document.title,
        browser: navigator.userAgent,
      };
      if (endpoint.includes('script.google.com')) {
        // Google Sheet (Apps Script web app): plain-text POST avoids the browser's CORS pre-check.
        const body = JSON.stringify(data);
        try {
          await fetch(endpoint, {method: 'POST', mode: 'no-cors', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body});
          setState('done');
        } catch (err2) {
          // Fallback: browser beacon (also a plain-text POST)
          const ok = navigator.sendBeacon && navigator.sendBeacon(endpoint, new Blob([body], {type: 'text/plain;charset=utf-8'}));
          setState(ok ? 'done' : 'error');
        }
      } else {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {'Content-Type': 'application/json', Accept: 'application/json'},
          body: JSON.stringify(data),
        });
        setState(res.ok ? 'done' : 'error');
      }
    } catch (err) {
      setState('error');
    }
  };

  return (
    <div className={styles.wrap}>
      <button type="button" className={styles.btn} aria-label="Send feedback" title="Send feedback" onClick={() => setOpen(true)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <path d="M8.5 9.5a3.5 3.5 0 0 0 7 0" />
          <path d="M9 8h.01M15 8h.01" />
        </svg>
      </button>
      {open && (
        <div className={styles.overlay} onClick={close}>
          <div className={styles.dialog} role="dialog" aria-label="Feedback" onClick={(e) => e.stopPropagation()}>
            <div className={styles.head}>
              <h3>Send feedback</h3>
              <button type="button" className={styles.x} aria-label="Close" onClick={close}>×</button>
            </div>
            {state === 'done' ? (
              <div className={styles.done}>
                <div className={styles.big}>🎉</div>
                <p><strong>Thank you!</strong> Your feedback was sent.</p>
                <button type="button" className={styles.primary} onClick={close}>Close</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <label className={styles.label}>How was your experience?</label>
                <div className={styles.faces} role="radiogroup" aria-label="Rating">
                  {FACES.map((f) => (
                    <button key={f.v} type="button" role="radio" aria-checked={rating === f.v} title={f.t} className={styles.face + (rating === f.v ? ' ' + styles.on : '')} onClick={() => setRating(f.v)}>
                      {f.e}
                    </button>
                  ))}
                </div>
                <label className={styles.label} htmlFor="fb-topic">What is it about?</label>
                <select id="fb-topic" className={styles.field} value={topic} onChange={(e) => setTopic(e.target.value)}>
                  {TOPICS.map((t) => <option key={t}>{t}</option>)}
                </select>
                <label className={styles.label} htmlFor="fb-msg">Your feedback</label>
                <textarea id="fb-msg" className={styles.field} rows={4} required maxLength={2000} placeholder="Tell us what worked and what did not…" value={message} onChange={(e) => setMessage(e.target.value)} />
                <label className={styles.label} htmlFor="fb-mail">Email (optional, if you want a reply)</label>
                <input id="fb-mail" type="email" className={styles.field} value={email} onChange={(e) => setEmail(e.target.value)} />
                <div className={styles.page}>Page: {location.pathname}</div>
                {state === 'error' && (
                  <div className={styles.err}>
                    {configured ? 'Could not send. Please try again.' : 'Feedback sending is not set up yet. Please contact the documentation team.'}
                  </div>
                )}
                <div className={styles.actions}>
                  <button type="button" className={styles.ghost} onClick={close}>Cancel</button>
                  <button type="submit" className={styles.primary} disabled={state === 'sending' || !message.trim()}>
                    {state === 'sending' ? 'Sending…' : 'Send'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
