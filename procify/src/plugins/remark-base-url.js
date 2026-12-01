// Rewrites the legacy GitHub Pages path "/Procify_Documentation/" in Markdown content
// (raw HTML such as <video src>, plus links and images) to the site's real baseUrl.
// With the default baseUrl nothing changes; on docs.procifynow.com (baseUrl "/") the
// videos, posters and absolute links keep working.
const LEGACY = '/Procify_Documentation/';

export default function remarkBaseUrl({baseUrl = LEGACY} = {}) {
  const fix = (s) => (typeof s === 'string' && baseUrl !== LEGACY ? s.split(LEGACY).join(baseUrl) : s);
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'html' || node.type === 'jsx' || node.type === 'mdxJsxFlowElement') node.value = fix(node.value);
    if (node.type === 'link' || node.type === 'image') node.url = fix(node.url);
    if (Array.isArray(node.children)) node.children.forEach(walk);
  };
  return (tree) => walk(tree);
}
