import React from 'react';
import ChatWidget from '@site/src/components/ChatWidget';
import BlogsFab from '@site/src/components/BlogsFab';

// Docusaurus wraps the whole site in <Root>: the chat widget and the Blogs / Community shortcuts appear on every page.
export default function Root({children}) {
  return (
    <>
      {children}
      <ChatWidget />
      <BlogsFab />
    </>
  );
}
