import { getFavorites } from '../utils/storage.js';
import { icon, logoMark } from './icons.js';

const navItems = [
  { key: 'home', label: '首页', en: 'Home', href: '#/' },
  { key: 'stories', label: '故事馆', en: 'Stories', href: '#/stories' },
  { key: 'themes', label: '主题阅读', en: 'Themes', href: '#/themes' },
  { key: 'about', label: '关于我们', en: 'About', href: '#/about' }
];

export function headerHtml() {
  const nav = navItems
    .map(
      (item) =>
        `<a href="${item.href}" data-nav="${item.key}">${item.label}</a>`
    )
    .join('');
  const mobileNav = navItems
    .map(
      (item) =>
        `<a href="${item.href}" data-nav="${item.key}"><span>${item.label}</span><span>${item.en}</span></a>`
    )
    .join('');

  return `
  <header class="site-header" id="siteHeader">
    <div class="container header-inner">
      <a class="brand" href="#/" aria-label="掌心童话首页">
        <span class="brand__mark">${logoMark}</span>
        <span class="brand__text">
          <span class="brand__name">掌心童话</span>
          <span class="brand__en">Palm Tales</span>
        </span>
      </a>
      <nav class="nav" aria-label="主导航">${nav}</nav>
      <div class="header-actions">
        <button type="button" class="icon-btn" data-search-open aria-label="搜索故事" title="搜索故事">
          ${icon('search')}
        </button>
        <a class="icon-btn fav-entry" href="#/favorites" aria-label="我的收藏" title="我的收藏">
          ${icon('heart')}
          <span class="fav-count" id="favCount" hidden>0</span>
        </a>
        <a class="btn btn--primary btn--sm header-cta" href="#/stories">开始阅读</a>
        <button type="button" class="icon-btn hamburger" id="menuToggle" aria-expanded="false" aria-controls="mobileMenu" aria-label="打开菜单">
          <span class="hamburger__lines"><span></span><span></span><span></span></span>
        </button>
      </div>
    </div>
    <div class="mobile-menu" id="mobileMenu">
      <div class="container mobile-menu__inner">
        <nav class="mobile-menu__nav" aria-label="移动端导航">${mobileNav}</nav>
        <div class="mobile-menu__foot">
          <button type="button" class="btn btn--ghost btn--sm" data-search-open>${icon('search')} 搜一个故事</button>
          <a class="btn btn--soft btn--sm" href="#/favorites">${icon('heart')} 我的收藏</a>
        </div>
      </div>
    </div>
  </header>`;
}

function updateFavoriteCount() {
  const badge = document.getElementById('favCount');
  if (!badge) return;
  const count = getFavorites().length;
  badge.textContent = count > 99 ? '99+' : String(count);
  badge.hidden = count === 0;
}

export function closeMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const toggle = document.getElementById('menuToggle');
  if (!menu || !toggle) return;
  menu.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', '打开菜单');
}

export function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const toggle = document.getElementById('menuToggle');
  if (!menu || !toggle) return;
  const open = !menu.classList.contains('is-open');
  menu.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
}

export function setActiveNav(section) {
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.nav === section);
  });
}

export function initHeader() {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  if (!header || !toggle || !menu) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggle.addEventListener('click', toggleMobileMenu);

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMobileMenu();
  });

  document.addEventListener('click', (event) => {
    if (!menu.classList.contains('is-open')) return;
    if (header.contains(event.target)) return;
    closeMobileMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMobileMenu();
  });

  document.addEventListener('palm:favorites-changed', updateFavoriteCount);
  updateFavoriteCount();
}
