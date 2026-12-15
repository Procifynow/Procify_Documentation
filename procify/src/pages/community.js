import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useLocation} from '@docusaurus/router';

// "Community" menu: questions and answers (static/portal/community): ask, answer, vote, accepted answer, tags, teams.
export default function Community() {
  const {hash} = useLocation();
  const src = useBaseUrl('/portal/community/index.html') + '?v=1' + (hash || '');
  return (
    <Layout title="Community" description="Ask questions, share solutions and talk to other application teams.">
      <iframe
        key={src}
        src={src}
        title="Community"
        style={{display: 'block', width: '100%', height: 'calc(100vh - 60px)', minHeight: 640, border: 0}}
      />
    </Layout>
  );
}
