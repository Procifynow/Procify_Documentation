import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';

// Landing page of the "Training Guide" menu: shows the My Training dashboard
// (static/training/index.html): modules, learning objectives, step-by-step topics and progress.
export default function TrainingGuide() {
  const src = useBaseUrl('/training/index.html') + '?v=3';
  return (
    <Layout title="Training Guide" description="My Training: modules, learning objectives, step-by-step topics and progress.">
      <iframe
        src={src}
        title="My Training"
        allowFullScreen
        style={{display: 'block', width: '100%', height: 'calc(100vh - 60px)', minHeight: 640, border: 0}}
      />
    </Layout>
  );
}
