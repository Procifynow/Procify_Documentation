// News shown in the bell menu at the top of the site.
// To add news: copy one block, give it a NEW unique id, and put it at the top.
// Fields: id (unique), title, text, date (YYYY-MM-DD), link (optional page path or full URL).
// Visitors who dismissed an item will not see it again (kept in their browser).
export default [
  {
    id: 'release-7.2.381',
    title: 'Hotfix: 7.2.381',
    text: 'Hotfix released on 18 December 2026. It adds a dedicated Access Management role in Procify Workspace Hub, improves Business AI chatbot querying and record creation, and adds a scheduler that deboards users with more than 4,000 records in the Mobile Sync Queue. No adoption required.',
    date: '2026-12-18',
    link: '/docs/Docs/Release Notes/7.2.381 Klobase Release Note',
  },
  {
    id: 'release-7.2.380',
    title: 'Hotfix: 7.2.380',
    text: 'Hotfix released on 4 December 2026. It fixes value help creation in Procify Data Studio, the pushUser() additional field in ADM, an OpenUI5 404, OTP delivery and a Planning Board filter issue. No adoption required.',
    date: '2026-12-04',
    link: '/docs/Docs/Release Notes/7.2.380 Klobase Release Note',
  },
  {
    id: 'business-ai-guide',
    title: 'New guide: Business AI',
    text: 'The Business AI User Guide is now in the User Guide menu. It explains how to enable and configure the Business AI chatbot, use natural-language and navigation features, generate charts and use Embedded AI.',
    date: '2026-12-23',
    link: '/docs/Docs/User Guide/Business AI/Introduction',
  },
  {
    id: 'sample-code-repository-guide',
    title: 'New guide: Sample Code Repository',
    text: 'The Sample Code Repository is now in the Documentation menu. It has ready-to-use code samples for entities, transnodes, queries, UI lists, message boxes and hook methods.',
    date: '2026-12-03',
    link: '/docs/Docs/Sample Code Repository/Introduction',
  },
  {
    id: 'private-node-setup-developer-guide-guide',
    title: 'New in Downloads: Private Node Setup Developer Guide',
    text: 'The Private Node Setup Developer Guide is now in the Documentation menu under Downloads. It covers installing and using the Procifynow IDE private node, and you can also download it as a Word file.',
    date: '2026-12-02',
    link: '/docs/Docs/Downloads/Private Node Setup Developer Guide/Introduction',
  },
  {
    id: 'release-7.2.379',
    title: 'New release: 7.2.379',
    text: 'Sprint 26/Nov release (26 Nov 2026): SSL for MySQL connections, Developer AI and Business AI improvements, Mermaid on demand for apps, and 13 bug fixes. Server restart and EAR update required.',
    date: '2026-11-26',
    link: '/docs/Docs/Release Notes/7.2.379 Klobase Release Note',
  },
  {
    id: 'release-7.2.377',
    title: 'Hotfix: 7.2.377',
    text: 'Hotfix released on 20 Nov 2026: fixes a "session expired" error for newly created users (KloTouch), SAP ONLINE flavor status entries saved on the SAP server, a SaaS server-add message failure (ADM), and a null date after Excel download in PO Invoice Match.',
    date: '2026-11-20',
    link: '/docs/Docs/Release Notes/7.2.377 Klobase Release Note',
  },
  {
    id: 'mermaid-package-guide',
    title: 'New guide: Mermaid Package',
    text: 'The Mermaid Package User Guide is now in the User Guide menu. It explains how to draw diagrams in Procify, including offline rendering.',
    date: '2026-12-02',
    link: '/docs/Docs/User Guide/Mermaid Package/Introduction',
  },
  {
    id: 'welcome-news',
    title: 'Welcome to Procify Documentation News',
    text: 'Here you will find highlights about new guides and important documentation updates.',
    date: '2026-12-01',
  },
];
