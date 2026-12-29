// @ts-check
 
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {themes as prismThemes} from 'prism-react-renderer';
import {createRequire} from 'module';
import remarkNormalizeHeadings from './src/plugins/remark-normalize-headings.js';
import remarkBaseUrl from './src/plugins/remark-base-url.js';
 
// Hosting target. Default = GitHub Pages (npm run deploy).
// Custom domain build (Git Bash, PowerShell or cmd):  CUSTOM_DOMAIN=1 npm run build
// (A flag is used because Git Bash turns a value like "/" into a Windows path.)
const CUSTOM_DOMAIN = ['1', 'true', 'yes'].includes(String(process.env.CUSTOM_DOMAIN || '').toLowerCase());
const SITE_URL = CUSTOM_DOMAIN ? 'https://docs.procifynow.com' : 'https://procifynow.github.io';
const BASE_URL = CUSTOM_DOMAIN ? '/' : '/Procify_Documentation/';
const BASE_PATH = BASE_URL.replace(/\/$/, ''); // '' for '/', '/Procify_Documentation' otherwise

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
 
// Matches "Session 1", "Session 2", ... (file name, id or title)
const SESSION_RE = /^session[\s_-]*\d+/i;
 
// Matches version numbers such as 7.2.367
const VERSION_RE = /\d+(?:\.\d+)+/;
 
/** "7.2.367" -> [7, 2, 367] (no version found -> [0]) */
const parseVersion = (s) =>
  ((s || '').match(VERSION_RE)?.[0] ?? '0').split('.').map(Number);
 
/** Numeric, segment-by-segment comparison (7.2.368 > 7.2.367 > 7.2.99) */
const compareVersions = (a, b) => {
  for (let k = 0; k < Math.max(a.length, b.length); k++) {
    const d = (a[k] ?? 0) - (b[k] ?? 0);
    if (d) return d;
  }
  return 0;
};
 
/**
 * Reads every .md/.mdx file in docs/Docs/<folder> and returns doc items.
 * Order: sidebar_position (lowest first), then file name.
 *        With byVersion = true: highest version number first.
 * Label: sidebar_label, else title, else file name (surrounding ** removed).
 * Optional `exclude` (RegExp): files whose name, id or label match are skipped.
 */
/** Lists every .md/.mdx file under dir (sub-folders included), as relative paths. */
function listMarkdown(dir, rel = '') {
  let out = [];
  for (const entry of fs.readdirSync(path.join(dir, rel), {withFileTypes: true})) {
    // Docusaurus ignores files and folders that start with "_" or "."
    if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue;
    const relPath = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out = out.concat(listMarkdown(dir, relPath));
    else if (/\.mdx?$/.test(entry.name)) out.push(relPath);
  }
  return out;
}
 
// Big single-file guides that were split into "<Guide> - <n>. <Section>.md" files.
// The originals stay in the folder but are hidden from the site.
const SPLIT_ORIGINALS = [
  'User Guide/Data Studio - User Guide 7.0.md',
  'User Guide/Developer AI - User guide.md',
  'User Guide/Git Integration User Guide.md',
  'User Guide/Landing Page Settings - User Guide.md',
  'User Guide/Message monitoring 7.0 user guide.md',
  'User Guide/Middleware Message Forwarding - User Guide.md',
  'User Guide/Page Builder- User Guide 7.0.md',
  'User Guide/Query Analysis User Guide.md',
  'Installation Guide/Private Node 6.0-Setup.md',
];

// "Data Studio - 3. Editor Sections" -> {group: 'Data Studio', part: 3}
const PART_RE = /^(.+?) - (\d+)\. /;

function readDocs(folder, exclude = null, byVersion = false) {
  const dir = path.join(__dirname, 'docs', 'Docs', folder);
  if (!fs.existsSync(dir)) return [];
 
  return listMarkdown(dir)
    .filter((relPath) => !SPLIT_ORIGINALS.includes(`${folder}/${relPath}`))
    .map((relPath) => {
      const file = path.basename(relPath);
      const subDir = path.dirname(relPath) === '.' ? '' : `${path.dirname(relPath)}/`;
      const text = fs.readFileSync(path.join(dir, relPath), 'utf8');
      const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      const front = fm ? fm[1] : '';
      const clean = (m) => (m ? m[1].replace(/\*+/g, '').trim() : null);
 
      const base = file.replace(/\.mdx?$/, '');
      // Docusaurus drops a leading "1. " / "02 - " from file names when it builds
      // doc ids (but not version numbers like "7.2.104 ..."), so do the same here.
      const id =
        clean(front.match(/^id:\s*["']?(.+?)["']?\s*$/m)) ||
        base.replace(/^\d+\s*[-_.]+\s*(?!\d)/, '') ||
        base;
      const pos = front.match(/^sidebar_position:\s*(-?\d+(?:\.\d+)?)/m);
      const itemLabel =
        clean(front.match(/^sidebar_label:\s*["']?(.+?)["']?\s*$/m)) ||
        clean(front.match(/^title:\s*["']?(.+?)["']?\s*$/m)) ||
        base;
 
      return {
        position: pos ? parseFloat(pos[1]) : 9999,
        sortName: subDir + base,
        // Flat "<Guide> - <n>. <Section>" files, or a sub-folder per guide
        group: (base.match(PART_RE) || [])[1] || (subDir ? subDir.split('/')[0] : null),
        part: Number((base.match(PART_RE) || [])[2] || (subDir ? (pos ? parseFloat(pos[1]) : 9999) : 0)),
        version: parseVersion(`${base} ${id} ${itemLabel}`),
        type: 'doc',
        docId: `Docs/${folder}/${subDir}${id}`,
        id: `${subDir}${id}`,
        file: path.join(dir, relPath),
        label: itemLabel,
        skip:
          exclude &&
          (exclude.test(base) || exclude.test(id) || exclude.test(itemLabel)),
      };
    })
    .filter((item) => !item.skip)
    .sort((a, b) =>
      byVersion
        ? compareVersions(b.version, a.version)
        : a.position - b.position ||
          a.sortName.localeCompare(b.sortName, undefined, {numeric: true}),
    );
}
 
// Which page each menu opens when its label is clicked.
// Value = the doc's id (front matter "id", else the file name without .md).
// Menus not listed here open their first item
// (for Release Notes that is always the newest version).
const MENU_LANDING = {
  'User Guide': 'Developer AI/Introduction',
  'Training Guide': 'Beginner Training Guide/Introduction',
  'Sample Code Repository': 'Introduction',
};
 
/** "Docs/User Guide/My Page" -> "/docs/Docs/User%20Guide/My%20Page" */
const docPath = (docId) =>
  '/docs/' + docId.split('/').map(encodeURIComponent).join('/');
 
/** Builds a navbar dropdown from the docs in docs/Docs/<folder>. */
function docsDropdown(folder, label, exclude = null, byVersion = false) {
  const docs = readDocs(folder, exclude, byVersion);
 
  // Split guides: one menu entry per guide (links to its first section)
  const items = docs
    .filter((d) => !d.group || d.part === 1)
    .map(({type, docId, label: l, group}, i) => ({
      type,
      docId,
      // With byVersion, the first item is the newest release
      label: group ? group : byVersion && i === 0 ? `${l} (Latest)` : l,
    }));
 
  // Page opened when the menu label itself is clicked
  const landing = docs.find((d) => d.id === MENU_LANDING[folder]) ?? docs[0];
 
  return {
    type: 'dropdown',
    label,
    position: 'left',
    // icon class, e.g. nav-ico--user-guide (see custom.css)
    className: `nav-ico nav-ico--${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    ...(landing && {to: docPath(landing.docId)}),
    items,
  };
}
 
// ---------------------------------------------------------------------
// Every folder inside docs/Docs becomes a navbar dropdown automatically.
// Add a folder with .md files and it shows up after the next restart/build.
// ---------------------------------------------------------------------
const DOCS_ROOT = path.join(__dirname, 'docs', 'Docs');
 
// Menu order. New folders not listed here go just before "Release Notes".
const MENU_ORDER = ['User Guide', 'Installation Guide', 'Training Guide', 'Release Notes'];
 
// Folders that need special handling
const FOLDER_OPTIONS = {
  // Session 1-8 pages are hidden from the menu (they are listed on the guide page)
  'Training Guide': {exclude: SESSION_RE},
  // Newest version first, newest marked "(Latest)"
  'Release Notes': {byVersion: true},
};
 
const menuRank = (name) => {
  const i = MENU_ORDER.indexOf(name);
  return i >= 0 ? i : MENU_ORDER.indexOf('Release Notes') - 0.5;
};
 
const guideFolders = fs.existsSync(DOCS_ROOT)
  ? fs
      .readdirSync(DOCS_ROOT, {withFileTypes: true})
      .filter(
        (d) =>
          d.isDirectory() &&
          !d.name.startsWith('.') &&
          !d.name.startsWith('_') &&
          d.name !== 'App Teams Blogs' && // removed menu (files kept on disk, hidden)
          d.name !== 'Forms' && // Forms menu removed (files kept on disk, hidden)
          d.name !== 'Videos' && // Videos stay available inside the training pages, not as a top menu
          readDocs(d.name, FOLDER_OPTIONS[d.name]?.exclude ?? null).length > 0,
      )
      .map((d) => d.name)
      .sort((a, b) => menuRank(a) - menuRank(b) || a.localeCompare(b))
  : [];
 

// Search scope per menu: searching from inside a menu returns only that menu's pages.
// Paths are relative to baseUrl and must match the page URLs exactly as the
// search plugin sees them: plain text with spaces, NOT percent-encoded.
const searchContexts = [
  ...guideFolders.map((name) => ({
    label: name,
    path: `docs/Docs/${name}`, // e.g. "docs/Docs/User Guide"
  })),
];
 
// Folders shown inside the "More" menu instead of as their own top menu,
// so the top bar stays on one line.
const MORE_FOLDERS = ['API Document Link']; // also listed in the Documentation menu

// Folders grouped under one "Documentation" menu
const DOC_GROUP = [
  'User Guide',
  'Installation Guide',
  'Training Guide',
  'Sample Code Repository',
  'Procify Certificates',
  'Release Notes',
  'API Document Link',
  'Downloads',
];

const guideDropdowns = guideFolders
  .filter((name) => !MORE_FOLDERS.includes(name) && !DOC_GROUP.includes(name))
  .map((name) =>
    docsDropdown(
      name,
      name,
      FOLDER_OPTIONS[name]?.exclude ?? null,
      !!FOLDER_OPTIONS[name]?.byVersion,
    ),
  );

// "Documentation" menu: User Guide, Installation Guide, Training Guide,
// Release Notes and API Document Link.
// Each entry opens that guide's landing page (its sidebar lists the topics).
const docGroupItems = DOC_GROUP.filter((name) => guideFolders.includes(name)).map(
  (name) => {
    const docs = readDocs(name, FOLDER_OPTIONS[name]?.exclude ?? null, !!FOLDER_OPTIONS[name]?.byVersion);
    const landing = docs.find((d) => d.id === MENU_LANDING[name]) ?? docs[0];
    // type "doc": Docusaurus resolves the real page address itself
    // User Guide opens the picture landing page (src/pages/user-guide.js)
    if (name === 'User Guide') return {label: name, to: '/user-guide'};
    if (name === 'Training Guide') return {label: name, to: '/training-guide'};
    return {type: 'doc', docId: landing.docId, label: name};
  },
);

// Plain link (no dropdown): opens the landing page with the guide cards
// (src/pages/documentation.js).
const documentationDropdown = {
  label: 'Documentation',
  position: 'left',
  className: 'nav-ico nav-ico--documentation',
  to: '/documentation',
};

// What the Documentation page (src/pages/documentation.js) shows: for every
// menu in the Documentation dropdown, the guides it contains (one link per guide).
const GUIDE_INFO = {
  'User Guide': 'Learn how to configure and use Procify features and functionality.',
  'Installation Guide': 'Step-by-step instructions to set up and install Procify components.',
  'Training Guide': 'Structured training material for Procify development and configuration.',
  'Release Notes': 'New features, enhancements and fixes introduced in each Procify release.',
  'Sample Code Repository': 'Ready-to-use code samples for entities, transnodes, queries, UI controls and hook methods.',
  'Procify Certificates': 'Procify certificates issued to employees.',
  'API Document Link': 'Browse the Procify BOL API reference: one page per module.',
  'Downloads': 'Developer guides you can read here or download as Word files.',
};

const docCatalog = DOC_GROUP.filter((name) => guideFolders.includes(name)).map((name) => {
  const opts = FOLDER_OPTIONS[name] || {};
  const docs = readDocs(name, opts.exclude ?? null, !!opts.byVersion);
  const seen = new Set();
  const items = [];
  for (const d of docs) {
    // split guides appear once (their first page)
    if (d.group) {
      if (seen.has(d.group)) continue;
      seen.add(d.group);
    }
    items.push({label: d.group || d.label, path: docPath(d.docId)});
  }
  const landing = docs.find((d) => d.id === MENU_LANDING[name]) ?? docs[0];
  return {
    label: name,
    description: GUIDE_INFO[name] || `Browse the ${name}.`,
    path: name === 'User Guide' ? '/user-guide' : name === 'Training Guide' ? '/training-guide' : landing ? docPath(landing.docId) : '/docs',
    items,
  };
});

// What the Training Guide page (src/pages/training-guide.js) shows: every course
// (folder in docs/Docs/Training Guide) with its intro pages and its sessions.
// Beginner sessions open their "Session Objectives" page; Level 2 sessions are single pages.
const trainingCatalog = (() => {
  const courses = {};
  for (const d of readDocs('Training Guide', null)) {
    const parts = d.id.split('/');
    if (parts.length < 2) continue;
    if (!courses[parts[0]]) courses[parts[0]] = {title: parts[0], pages: [], sessions: []};
    const c = courses[parts[0]];
    const sm = parts[1].match(/^Session (\d+)/);
    if (sm && ((parts.length === 3 && parts[2] === 'Session Objectives') || parts.length === 2)) {
      c.sessions.push({
        n: Number(sm[1]),
        label: parts[1],
        title: parts[1].replace(/^Session \d+\s*[—-]\s*/, ''),
        path: docPath(d.docId),
      });
    } else if (parts.length === 2) {
      c.pages.push({label: d.label, path: docPath(d.docId), position: d.position});
    }
  }
  return Object.values(courses)
    .map((c) => ({
      ...c,
      pages: c.pages.sort((x, y) => x.position - y.position),
      sessions: c.sessions.sort((x, y) => x.n - y.n),
    }))
    .sort((x, y) => x.title.localeCompare(y.title));
})();

// "Legal" menu (own menu in the top bar, right after Home)
// Plain link (no dropdown): opens the Legal landing page (src/pages/legal.js),
// which links to Copyright and Disclaimer.
const legalDropdown = {
  label: 'Legal',
  to: '/legal',
  position: 'left',
  className: 'nav-ico nav-ico--legal',
};
 
// Folders beyond the three main guides: shown as extra cards on the home page
// and extra links in the footer (label + link to the first page)
const MAIN_GUIDES = ['User Guide', 'Training Guide', 'Release Notes'];
const extraGuides = guideFolders
  .filter((name) => !MAIN_GUIDES.includes(name))
  .map((name) => {
    const first = readDocs(name, FOLDER_OPTIONS[name]?.exclude ?? null)[0];
    return {
      label: name,
      path: docPath(first.docId),
    };
  });
 
// Page the "User Guide" card on the Documentation / home page opens
const userGuideDocs = readDocs('User Guide', null);
const userGuideLanding =
  userGuideDocs.find((d) => d.id === MENU_LANDING['User Guide']) ?? userGuideDocs[0];

// Newest release note, used for the footer link (highest version number)
const latestRelease = readDocs('Release Notes', null, true)[0];
 
// Release date / type / scope, read from the "| Release Date | ... |" table
// at the top of the newest release note
const facts = {};
if (latestRelease) {
  const text = fs.readFileSync(latestRelease.file, 'utf8');
  for (const m of text.matchAll(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*$/gm)) {
    facts[m[1].replace(/\*+/g, '').trim().toLowerCase()] = m[2]
      .replace(/\*+/g, '')
      .trim();
  }
}

// Hotfix release? Banner shows a "Hotfix" tag instead of "New release".
// True when the "Release Type" row says Hotfix, or the front matter has
// release_category: hotfix, or the note carries a hotfix pill.
const latestIsHotfix = latestRelease
  ? (() => {
      const text = fs.readFileSync(latestRelease.file, 'utf8');
      return (
        /hotfix/i.test(facts['release type'] || '') ||
        /^release_category:\s*["']?hotfix/im.test(text) ||
        /hotfix-pill/.test(text)
      );
    })()
  : false;
 
// Shared legal pages (docs/Legal/Copyright.md and docs/Legal/Disclaimer.md).
// They are added to the top of every menu's sidebar (see sidebarItemsGenerator).
const LEGAL_LINKS = [
  {type: 'link', label: 'Copyright', href: '/docs/Legal/Copyright'},
  {type: 'link', label: 'Disclaimer', href: '/docs/Legal/Disclaimer'},
];
 
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Procify Technical Documentation',
 
  tagline:
    'An enterprise-class low-code platform for transforming business ideas into outcomes',
 
  favicon: 'img/favicon.ico',
 
  // SEO metadata
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'keywords',
        content:
          'Procify, documentation, user guide, training guide, release notes',
      },
    },
  ],
 
  // GitHub Pages configuration (Procifynow repo)
  url: SITE_URL,
  baseUrl: BASE_URL,
  organizationName: 'Procifynow',
  projectName: 'Procify_Documentation',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,
 
  // Read by src/pages/index.js (home page): always the highest release version
  customFields: {
    // Feedback form (bell/gear row in the top bar). Create a free form at formspree.io and
    // replace YOUR_FORM_ID with its id (the part after /f/), or set FEEDBACK_ENDPOINT when building.
    feedbackEndpoint: process.env.FEEDBACK_ENDPOINT || 'https://script.google.com/macros/s/AKfycbzfP11urue6ra5vqbC_f8FMe1tOhcMuhX4woVvRvmuKrefJuF0QyCNgjWWU1ErTajcuZw/exec',
    docCatalog,
    userGuidePath: '/user-guide',
    trainingGuidePath: '/training-guide',
    trainingCatalog,
    latestRelease: latestRelease
      ? {
          version: latestRelease.version.join('.'),
          path: `/docs/Docs/Release%20Notes/${encodeURIComponent(latestRelease.id)}`,
          date: facts['release date'],
          type: facts['release type'],
          scope: facts['scope'],
        }
      : null,
    extraGuides,
  },
 
  // Floating "Back to top" button (see src/clientModules/backToTop.js)
  clientModules: [
    require.resolve('./src/clientModules/backToTop.js'),
    require.resolve('./src/clientModules/apiLinks.js'),
    require.resolve('./src/clientModules/appearance.js'),
    require.resolve('./src/clientModules/trainingLanding.js'),
    require.resolve('./src/clientModules/breadcrumbLinks.js'),
    require.resolve('./src/clientModules/videoChapters.js'),
    require.resolve('./src/clientModules/sidebarFocus.js'),
  ],
 
  onBrokenLinks: 'warn',
  onBrokenAnchors: 'warn',
 
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
 
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            ...SPLIT_ORIGINALS.map((f) => `Docs/${f}`),
            'Docs/App Teams Blogs/**',
          ],
          breadcrumbs: true,
 
          // "# Section" headings (Word exports) become "## Section" so every
          // section appears in the "On this page" panel.
          // Must run BEFORE the default plugins, because they build that panel.
          beforeDefaultRemarkPlugins: [remarkNormalizeHeadings, [remarkBaseUrl, {baseUrl: BASE_URL}]],
 
          // Release Notes sidebar: newest version on top, tagged with the
          // "latest-release" class (styled as a LATEST badge in custom.css).
          // Works for autogenerated sidebars; no manual front matter needed.
          sidebarItemsGenerator: async ({
            defaultSidebarItemsGenerator,
            ...args
          }) => {
            let items = await defaultSidebarItemsGenerator(args);
            const dirName = args.item.dirName || '';
 
            // Release Notes: newest version first, tagged as latest
            if (/release notes/i.test(dirName)) {
              const versionOf = (i) =>
                parseVersion(`${i.id || ''} ${i.label || ''} ${i.href || ''}`);
 
              items = [...items].sort((a, b) =>
                compareVersions(versionOf(b), versionOf(a)),
              );
 
              if (items[0] && items[0].type === 'doc') {
                items[0] = {...items[0], className: 'latest-release'};
              }
            }
 
            // Split guides: group "<Guide> - <n>. <Section>" files into one
            // collapsible category per guide (flat files, grouped sidebar)
            if (/^Docs\/[^/]+$/.test(dirName)) {
              const grouped = new Map();
              const rest = [];
              for (const it of items) {
                const m =
                  it.type === 'doc' && (it.id || '').split('/').pop().match(PART_RE);
                if (!m) {
                  rest.push(it);
                  continue;
                }
                if (!grouped.has(m[1])) {
                  const cat = {
                    type: 'category',
                    label: m[1],
                    collapsible: true,
                    collapsed: true,
                    items: [],
                  };
                  grouped.set(m[1], cat);
                  rest.push(cat);
                }
                grouped.get(m[1]).items.push(it);
              }
              items = rest;
            }

            // Copyright + Disclaimer at the top of every menu's sidebar.
            // Case 1: one autogenerated folder per menu (docs/Docs/<menu>)
            if (/^Docs\/[^/]+$/.test(dirName)) {
              return [...LEGAL_LINKS, ...items];
            }
            // Case 2: the whole docs/Docs folder is autogenerated at once
            if (dirName === 'Docs') {
              return items.map((i) =>
                i.type === 'category'
                  ? {...i, items: [...LEGAL_LINKS, ...i.items]}
                  : i,
              );
            }
            return items;
          },
        },
        // The old date-based blog is off: App Teams Blogs is now a normal docs menu
        // (docs/Docs/App Teams Blogs), like the User Guide and Training Guide.
        blog: false,
        theme: {
          customCss: ['./src/css/custom.css', './src/css/appearance.css'],
        },
      },
    ],
  ],
 
  plugins: [
    // Click-to-zoom on screenshots (npm install docusaurus-plugin-image-zoom)
    'docusaurus-plugin-image-zoom',
 
    // Local documentation search (works fully in a production build)
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        indexDocs: true,
        indexPages: true,
        indexBlog: false,
        blogRouteBasePath: '/blogs',
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        // Scope search to the current menu (User Guide, Training Guide, ...)
        searchContextByPaths: searchContexts,
        // Home page and Legal pages: search all menus
        useAllContextsWithNoSearchContext: true,
      },
    ],
  ],
 
  themeConfig: {
    // Image zoom settings (used by docusaurus-plugin-image-zoom)
    zoom: {
      selector: '.markdown img',
      background: {
        light: 'rgb(255, 255, 255)',
        dark: 'rgb(50, 50, 50)',
      },
    },
 
    // Light by default; the gear menu (Settings > Appearance) switches Dark / High Contrast / Auto
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
 
    // "On this page" panel: only ## headings (Session 1, Session 2, ...) are listed
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
 
    // Announcement bar: always shows the newest release
    ...(latestRelease
      ? {
          announcementBar: {
            // new id per release, so people who closed the bar see the next one
            id: `release-${latestRelease.version.join('.')}${latestIsHotfix ? '-hotfix' : ''}`,
            content:
              (latestIsHotfix
                ? `<span class="ann-tag ann-tag--hotfix">Hotfix</span> `
                : `<span class="ann-tag">New release</span> `) +
              `${latestRelease.version.join('.')} is live. ` +
              `<a href="${BASE_PATH}/docs/Docs/Release%20Notes/${encodeURIComponent(latestRelease.id)}">Read the release notes</a>`,
            backgroundColor: '#211E1D',
            textColor: 'rgba(255,255,255,0.78)',
            isCloseable: true,
          },
        }
      : {}),
 
    // Top navigation
    navbar: {
      logo: {
        alt: 'Procify Logo',
        src: 'img/procify-logo.png',
      },
 
      items: [
        {
          to: '/',
          label: 'Home',
          position: 'left',
          exact: true,
          className: 'nav-ico nav-ico--home',
        },
 

        // Documentation menu (User Guide, Installation Guide, ...) and any
        // other folder in docs/Docs (built automatically, see above).
        // Clicking a menu label opens its landing page (see MENU_LANDING).
        documentationDropdown,

        ...guideDropdowns,

        // Learning dashboard: modules, objectives, step-by-step topics and completion status (static/training)
        // pathname:// makes this a normal page load (not a site route), so it opens at once instead of "Page Not Found"
        {href: 'pathname://' + BASE_PATH + '/training/index.html?v=3', label: 'My Training', position: 'left'},

        // App Teams blogs and the Community (questions and answers): two separate sections
        {to: '/blogs', label: 'Blogs', position: 'left'},
        {to: '/community', label: 'Community', position: 'left'},
 
        // Logout (shown only behind Cloudflare Access, see src/components/AccessNavItem.js)
        {type: 'custom-newsBell', position: 'right'},
        {type: 'custom-feedback', position: 'right'},
        {type: 'custom-settings', position: 'right'},
        {type: 'custom-accessLogout', position: 'right'},
        {
          type: 'search',
          position: 'right',
        },
        // GitHub as an icon only (saves space in the top bar)
        {
          href: 'https://github.com/Procifynow/Procify_Documentation',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
      ],
    },
 
    // Documentation sidebar
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
 
    // Footer
    footer: {
      style: 'light',
 
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'User Guide',
              to: '/user-guide',
            },
            {
              label: 'Beginner Training',
              to: '/docs/Docs/Training Guide/Beginner Training Guide/Introduction',
            },
            {
              label: 'Developer Level 2 Training',
              to: '/docs/Docs/Training Guide/Developer Level 2 Training Guide/Introduction',
            },
            {
              // Always points to the highest-numbered release note
              label: 'Release Notes',
              to: latestRelease
                ? `/docs/Docs/Release Notes/${latestRelease.id}`
                : '/docs/Docs/Release Notes',
            },
          ],
        },
        {
          title: 'Procify',
          items: [
            {
              label: 'Website',
              href: 'https://www.procifynow.com',
            },
            {
              label: 'experts@procifynow.com',
              href: 'mailto:experts@procifynow.com',
            },
          ],
        },
        {
          title: 'Developer Resources',
          items: [
            {
              label: 'GitHub Repository',
              href: 'https://github.com/Procifynow/Procify_Documentation',
            },
          ],
        },
      ],
 
      copyright: `Copyright © ${new Date().getFullYear()} Procify Innovations Pvt. Ltd. All rights reserved.<br /><a href="${BASE_PATH}/docs/Legal/Copyright">Copyright</a> · <a href="${BASE_PATH}/docs/Legal/Disclaimer">Disclaimer</a>`,
    },
 
    prism: {
      theme: prismThemes.github,
    },
  },
 
  // Markdown configuration
  markdown: {
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
};
 
export default config;