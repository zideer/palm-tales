import { headerHtml, initHeader, setActiveNav, closeMobileMenu } from './components/header.js';
import { footerHtml } from './components/footer.js';
import { backToTopHtml, initBackToTop } from './components/backToTop.js';
import { searchModalHtml, initSearchModal, closeSearchModal } from './components/searchModal.js';
import { toastHtml, showToast } from './components/toast.js';
import { renderHome } from './pages/home.js';
import { renderStories } from './pages/stories.js';
import { renderStoryDetail } from './pages/storyDetail.js';
import { renderCategory } from './pages/category.js';
import { renderThemes } from './pages/themes.js';
import { renderFavorites } from './pages/favorites.js';
import { renderAbout } from './pages/about.js';
import { renderNotFound } from './pages/notFound.js';
import { getStory, getRandomStory } from './data/stories/index.js';
import { getCategory } from './data/categories.js';
import { getFavorites, isFavorite, toggleFavorite } from './utils/storage.js';
import { navigate, parseHash, storyPath } from './utils/router.js';

let disposePage = null;

function syncFavoriteButtons() {
  const favorites = getFavorites();
  document.querySelectorAll('[data-fav-id]').forEach((button) => {
    const active = favorites.includes(button.dataset.favId);
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
    const text = button.querySelector('[data-fav-text]');
    if (text) text.textContent = active ? '已收藏' : '收藏这篇';
    const title = button.dataset.favTitle || '';
    const label = `${active ? '取消收藏' : '收藏'}《${title}》`;
    button.setAttribute('aria-label', label);
    button.title = label;
  });
}

function resolveRoute(path, query) {
  const clean = path !== '/' ? path.replace(/\/+$/, '') : path;

  if (clean === '/') return renderHome();
  if (clean === '/stories') return renderStories(null, query);

  const storyMatch = clean.match(/^\/stories\/([a-z0-9-]+)$/);
  if (storyMatch) {
    const story = getStory(storyMatch[1]);
    if (story) return renderStoryDetail(story);
    return renderNotFound();
  }

  const categoryMatch = clean.match(/^\/category\/([a-z0-9-]+)$/);
  if (categoryMatch) {
    const category = getCategory(categoryMatch[1]);
    if (category) return renderCategory(category);
    return renderNotFound();
  }

  if (clean === '/themes') return renderThemes();
  if (clean === '/favorites') return renderFavorites();
  if (clean === '/about') return renderAbout();

  return renderNotFound();
}

function renderRoute() {
  const { path, query } = parseHash();
  const main = document.getElementById('main');
  if (!main) return;

  closeSearchModal();
  closeMobileMenu();

  let page;
  try {
    page = resolveRoute(path, query);
  } catch (error) {
    console.error('页面渲染失败：', error);
    main.innerHTML = `
      <div class="container notfound">
        <div class="notfound__inner">
          <h1>故事书刚刚打了个盹</h1>
          <p>这一页暂时没有翻开。请刷新浏览器，或者回到首页再试一次。</p>
          <div class="notfound__actions"><a class="btn btn--primary" href="#/">回到首页</a></div>
        </div>
      </div>`;
    return;
  }

  if (typeof disposePage === 'function') disposePage();
  disposePage = null;

  main.innerHTML = page.html;
  const cleanup = page.mount?.();
  disposePage = typeof cleanup === 'function' ? cleanup : null;

  setActiveNav(page.section);
  syncFavoriteButtons();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function handleFavoriteClick(event) {
  const button = event.target.closest('[data-fav-id]');
  if (!button) return;
  event.preventDefault();
  const { favId, favTitle = '这篇故事' } = button.dataset;
  const active = toggleFavorite(favId);
  showToast(active ? `《${favTitle}》已经放进收藏` : `已把《${favTitle}》从收藏里取出`);
}

function handleRandomClick(event) {
  const trigger = event.target.closest('[data-random-story]');
  if (!trigger) return;
  event.preventDefault();
  const { path } = parseHash();
  const match = path.match(/^\/stories\/([a-z0-9-]+)/);
  const current = match ? getStory(match[1]) : null;
  navigate(storyPath(getRandomStory(current?.id || null).id));
}

export function startApp() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    ${headerHtml()}
    <main id="main" tabindex="-1"></main>
    ${footerHtml()}
    ${backToTopHtml()}
    ${searchModalHtml()}
    ${toastHtml()}
  `;

  initHeader();
  initSearchModal();
  initBackToTop();

  document.addEventListener('palm:favorites-changed', syncFavoriteButtons);
  document.addEventListener('click', handleFavoriteClick);
  document.addEventListener('click', handleRandomClick);
  window.addEventListener('hashchange', renderRoute);

  if (!window.location.hash) {
    const url = `${window.location.pathname}${window.location.search}#/`;
    window.history.replaceState(null, '', url);
  }

  renderRoute();
}

export { isFavorite };
