const BASE_URL = import.meta.env.BASE_URL || '/';
const SITE_NAME = '掌心童话 Palm Tales';
const DEFAULT_DESCRIPTION =
  '掌心童话是一个原创中文儿童童话网站，收录30个温柔的小故事，适合5—9岁孩子与父母亲子共读。';

function siteUrl() {
  return new URL(BASE_URL, window.location.href).href;
}

export function absoluteImage(path) {
  return new URL(`images/${path}`, siteUrl()).href;
}

function setMeta(selector, attribute, value) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    const match = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (match) element.setAttribute(match[1], match[2]);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

export function setSeo({
  title,
  description = DEFAULT_DESCRIPTION,
  image = absoluteImage('hero/hero-forest.webp'),
  path = '/'
} = {}) {
  const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · 把世界缩小一点，把想象放大一点`;
  document.title = fullTitle;
  const url = `${siteUrl()}${path.startsWith('#') ? path : `#${path}`}`;

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', fullTitle);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:image"]', 'content', image);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[name="twitter:title"]', 'content', fullTitle);
  setMeta('meta[name="twitter:description"]', 'content', description);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}
