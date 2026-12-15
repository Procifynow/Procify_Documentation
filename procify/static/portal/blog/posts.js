/* App Teams Blogs: add a post by copying one block below.
   status: 'published' (shown) | 'review' | 'draft' (hidden until published)
   body is Markdown: headings, lists, tables, code blocks, links, images.
   Required: slug (unique, no spaces), title, team, category, date (YYYY-MM-DD), author, summary, body.
   Optional: version, tags, featured, image, attachments [{name,url}], reviewer, approver, status. */
window.BLOG = {
  teams: ['KloBase', 'BOL', 'ADM', 'UI Controls', 'EAM', 'Procify AI', 'Procify Portal'],
  categories: ['Product Update', 'Technical Article', 'Tips & Tricks', 'Announcement'],
  posts: [
    {
      slug: 'blogs-and-community-are-open',
      title: 'Blogs and Community are now open on the portal',
      team: 'Procify Portal', category: 'Announcement', date: '2026-12-15', featured: true, status: 'published',
      author: { name: 'Procify Team', designation: 'App Teams', team: 'Procify Portal' },
      tags: ['portal', 'blogs', 'community'],
      summary: 'Application teams can now publish articles here, and anyone can ask and answer questions in the Community.',
      body: `## What is new

The portal now has two separate areas:

- **Blogs**: application teams publish product updates, technical articles, tips and announcements.
- **Community**: employees and users ask questions, share solutions and talk to other application teams.

## How a post gets published

1. The author writes the post and picks the application team and category.
2. A reviewer checks the content.
3. An approver signs it off and sets the publication date.
4. The post appears on the Blogs page, newest first.

## Categories

| Category | Use it for |
| --- | --- |
| Product Update | What changed in a release |
| Technical Article | How something works in depth |
| Tips & Tricks | Short, practical advice |
| Announcement | News for all teams |

Use the filters on the left of the Blogs page to narrow by team, category or version, or search by title, tag or content.`
    },
    {
      slug: 'my-training-dashboard',
      title: 'My Training: the eight Beginner Training sessions in one place',
      team: 'Procify Portal', category: 'Announcement', date: '2026-12-14', featured: true, status: 'published',
      author: { name: 'Procify Team', designation: 'App Teams', team: 'Procify Portal' },
      tags: ['training', 'my-training'],
      summary: 'Each session is one training video with a topic list, learning objectives, a quiz and a slideshow.',
      body: `## What you get

**My Training** (top menu) lists the eight Beginner Training sessions. Open a session to see:

- one continuous training video for the whole session;
- a **Step by step** list of every topic, with its start time and length;
- the learning objectives for the session;
- a quiz and a slideshow.

## Completion status

A topic is marked done when you watch it to the end. You can also tick topics yourself, or mark the whole module complete. Progress is saved in your browser.

## Next topic

When a topic ends, the video pauses and offers **Next topic**, so you move on with one click.`
    },
    {
      slug: 'video-to-guide-topic',
      title: 'Tip: jump from a training video to the exact guide topic',
      team: 'Procify Portal', category: 'Tips & Tricks', date: '2026-12-14', status: 'published',
      author: { name: 'Procify Team', designation: 'App Teams', team: 'Procify Portal' },
      tags: ['training', 'tips'],
      summary: 'Three ways to open the matching section of the guide while a training video plays.',
      body: `## Three ways

1. Click **Read ↗** next to any topic in the Step by step list.
2. In the last seconds of a topic, click **Open this part in the guide** on the video.
3. When a topic ends, click **Open this part in the guide** under Next topic.

Each link opens the guide in a new tab, scrolled to that topic's heading.

## Full screen

Use the **Full screen** button on the video in My Training. The browser's own full screen button hides these links.`
    },
    {
      slug: 'klobase-welcome',
      title: 'Welcome to the KloBase team blog',
      team: 'KloBase', category: 'Announcement', date: '2026-12-02', status: 'published',
      author: { name: 'Procify Team', designation: 'App Teams', team: 'KloBase' },
      tags: ['klobase'],
      summary: 'Tips, how-tos and release highlights from the KloBase team will be published here.',
      body: `The KloBase team will share tips, how-tos and release highlights here.

To publish a post, add a block to \`posts.js\` with \`team: 'KloBase'\`. Replace this post with your first article.`
    },
    {
      slug: 'eam-welcome',
      title: 'Welcome to the EAM team blog',
      team: 'EAM', category: 'Announcement', date: '2026-12-02', status: 'published',
      author: { name: 'Procify Team', designation: 'App Teams', team: 'EAM' },
      tags: ['eam'],
      summary: 'Posts from the EAM team will be published here.',
      body: `The EAM team will share tips, how-tos and release highlights here.

To publish a post, add a block to \`posts.js\` with \`team: 'EAM'\`. Replace this post with your first article.`
    },
    {
      slug: 'procify-ai-welcome',
      title: 'Welcome to the Procify AI team blog',
      team: 'Procify AI', category: 'Announcement', date: '2026-12-02', status: 'published',
      author: { name: 'Procify Team', designation: 'App Teams', team: 'Procify AI' },
      tags: ['procify-ai'],
      summary: 'Posts from the Procify AI team will be published here.',
      body: `The Procify AI team will share tips, how-tos and release highlights here.

To publish a post, add a block to \`posts.js\` with \`team: 'Procify AI'\`. Replace this post with your first article.`
    }
  ]
};
