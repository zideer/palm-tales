const base = import.meta.env.BASE_URL;

export function asset(path) {
  return `${base}images/${path}`;
}

export const PLACEHOLDER = asset('decorations/placeholder.svg');

export function imageTag(path, alt, options = {}) {
  const { eager = false, width = 1024, height = 720, className = '' } = options;
  return `<img src="${asset(path)}" alt="${alt}" width="${width}" height="${height}" loading="${
    eager ? 'eager' : 'lazy'
  }" decoding="async"${className ? ` class="${className}"` : ''} onerror="this.onerror=null;this.src='${PLACEHOLDER}'" />`;
}
