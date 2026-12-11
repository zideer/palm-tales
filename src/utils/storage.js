const FAVORITES_KEY = 'palm-tales:favorites:v1';
const FONT_KEY = 'palm-tales:font-size:v1';
const FONT_SIZES = new Set(['sm', 'md', 'lg']);

function readFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function writeFavorites(list) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
  } catch {
    // 隐私模式下 localStorage 可能不可写，忽略即可
  }
}

export function getFavorites() {
  return readFavorites();
}

export function isFavorite(id) {
  return readFavorites().includes(id);
}

export function toggleFavorite(id) {
  const list = readFavorites();
  const index = list.indexOf(id);
  let active;
  if (index >= 0) {
    list.splice(index, 1);
    active = false;
  } else {
    list.unshift(id);
    active = true;
  }
  writeFavorites(list);
  document.dispatchEvent(
    new CustomEvent('palm:favorites-changed', { detail: { favorites: list, id, active } })
  );
  return active;
}

export function clearFavorites() {
  writeFavorites([]);
  document.dispatchEvent(
    new CustomEvent('palm:favorites-changed', { detail: { favorites: [], id: null, active: false } })
  );
}

export function getFontSize() {
  try {
    const value = localStorage.getItem(FONT_KEY);
    return FONT_SIZES.has(value) ? value : 'md';
  } catch {
    return 'md';
  }
}

export function setFontSize(size) {
  if (!FONT_SIZES.has(size)) return;
  try {
    localStorage.setItem(FONT_KEY, size);
  } catch {
    // 忽略写入失败
  }
}
