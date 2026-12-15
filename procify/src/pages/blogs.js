import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useLocation} from '@docusaurus/router';

// "Blogs" menu: App Teams blogs (static/portal/blog): featured slider, filters by team / category / version,
// search, article pages with related posts. Add posts in static/portal/blog/posts.js.
export default function Blogs() {
  const {hash} = useLocation();
  const src = useBaseUrl('/portal/blog/index.html') + '?v=1' + (hash || '');
  return (
    <Layout title="Blogs" description="Product updates, technical articles, tips and announcements from the application teams.">
      <iframe
        key={src}
        src={src}
        title="App Teams Blogs"
        style={{display: 'block', width: '100%', height: 'calc(100vh - 60px)', minHeight: 640, border: 0}}
      />
    </Layout>
  );
}
