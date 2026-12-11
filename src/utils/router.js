export function parseHash(hash = window.location.hash) {
  const raw = hash.replace(/^#/, '');
  if (!raw) return { path: '/', query: new URLSearchParams() };
  const [pathPart, queryPart] = raw.split('?');
  const path = pathPart || '/';
  return {
    path: path.startsWith('/') ? path : `/${path}`,
    query: new URLSearchParams(queryPart || '')
  };
}

export function navigate(path, { replace = false } = {}) {
  const target = `#${path.startsWith('/') ? path : `/${path}`}`;
  if (replace) {
    const url = `${window.location.pathname}${window.location.search}${target}`;
    window.history.replaceState(null, '', url);
  } else if (window.location.hash !== target) {
    window.location.hash = target;
  }
}

export function updateQuery(path, query) {
  let params;
  if (query instanceof URLSearchParams) {
    params = new URLSearchParams(query);
  } else {
    params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.set(key, value);
      }
    });
  }
  const suffix = params.toString();
  const target = `${path}${suffix ? `?${suffix}` : ''}`;
  navigate(target, { replace: true });
}

export function storyPath(id) {
  return `/stories/${id}`;
}

export function categoryPath(slug) {
  return `/category/${slug}`;
}

export function storiesPath(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, value);
    }
  });
  const suffix = search.toString();
  return `/stories${suffix ? `?${suffix}` : ''}`;
}

export function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
