import React from 'react';
import ChatWidget from '@site/src/components/ChatWidget';
import BlogsFab from '@site/src/components/BlogsFab';
import GuideHomeFab from '@site/src/components/GuideHomeFab';

// Docusaurus wraps the whole site in <Root>: the chat widget, the Blogs / Community shortcuts and the guide-home button appear on every page.
export default function Root({children}) {
  return (
    <>
      {children}
      <ChatWidget />
      <BlogsFab />
      <GuideHomeFab />
    </>
  );
}
