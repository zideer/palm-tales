import { featuredStories, searchStories, getStoryCount } from '../data/stories/index.js';
import { categoryMap } from '../data/categories.js';
import { imageTag } from '../utils/image.js';
import { escapeHtml, navigate, storiesPath, storyPath } from '../utils/router.js';
import { icon } from './icons.js';
import { closeMobileMenu } from './header.js';

let lastFocus = null;
let initialized = false;

const SUGGESTIONS = ['月亮', '狐狸', '等待', '长大', '拥抱'];

export function searchModalHtml() {
  return `
  <div class="search-modal" id="searchModal" role="dialog" aria-modal="true" aria-labelledby="searchTitle" hidden>
    <div class="search-modal__veil" data-search-close></div>
    <div class="search-modal__panel">
      <div class="search-modal__head">
        <div>
          <span class="eyebrow" id="searchTitle">找一个小故事</span>
          <p class="search-modal__hints" style="margin-top:8px">标题、小动物，或者正文里的一句话，都可以。</p>
        </div>
        <button type="button" class="icon-btn" data-search-close aria-label="关闭搜索">${icon('close')}</button>
      </div>
      <label class="search-box" for="searchInput">
        ${icon('search')}
        <input id="searchInput" type="search" placeholder="比如：月亮、勇气、狐狸……" autocomplete="off" aria-label="搜索故事" />
      </label>
      <div class="search-modal__hints" id="searchHints">
        试试：
        ${SUGGESTIONS.map((term) => `<button type="button" data-search-term="${term}">${term}</button>`).join('　')}
      </div>
      <div class="search-results" id="searchResults" aria-live="polite"></div>
      <a class="search-all" id="searchAll" href="#/stories">看看全部 ${getStoryCount()} 个故事 ${icon('arrowRight')}</a>
    </div>
  </div>`;
}

function resultHtml(story) {
  const category = categoryMap.get(story.category);
  return `
  <a class="search-result" href="#${storyPath(story.id)}" data-search-result>
    ${imageTag(story.cover, story.coverAlt, { width: 1024, height: 720 })}
    <span class="search-result__text">
      <span class="search-result__title">${escapeHtml(story.title)}</span>
      <span class="search-result__meta"><em>${category ? category.name : ''}</em> · ${story.minutes} 分钟 · 适合 ${escapeHtml(story.age)}</span>
    </span>
  </a>`;
}

function renderResults(query, resultsEl, allLink) {
  const trimmed = query.trim();
  if (!trimmed) {
    resultsEl.innerHTML = `
      <p class="search-suggest-label">不妨从这几篇开始</p>
      ${featuredStories.slice(0, 4).map(resultHtml).join('')}`;
    allLink.href = '#/stories';
    allLink.innerHTML = `看看全部 ${getStoryCount()} 个故事 ${icon('arrowRight')}`;
    return;
  }

  const matches = searchStories(trimmed);
  if (!matches.length) {
    resultsEl.innerHTML = `
      <div class="search-empty">
        没有找到和“${escapeHtml(trimmed)}”有关的故事。<br />
        换一个更短的关键词，或者去故事馆慢慢逛一逛吧。
      </div>`;
  } else {
    resultsEl.innerHTML = matches.slice(0, 6).map(resultHtml).join('');
  }

  allLink.href = `#${storiesPath({ q: trimmed })}`;
  allLink.innerHTML =
    matches.length > 6
      ? `在故事馆查看全部 ${matches.length} 条结果 ${icon('arrowRight')}`
      : `去故事馆接着找 ${icon('arrowRight')}`;
}

export function openSearchModal() {
  const modal = document.getElementById('searchModal');
  if (!modal) return;
  closeMobileMenu();
  lastFocus = document.activeElement;
  modal.hidden = false;
  document.body.classList.add('search-open');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  const allLink = document.getElementById('searchAll');
  if (input) input.value = '';
  if (results && allLink) renderResults('', results, allLink);
  window.setTimeout(() => input?.focus(), 60);
}

export function closeSearchModal() {
  const modal = document.getElementById('searchModal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('search-open');
  if (lastFocus instanceof HTMLElement) lastFocus.focus();
}

export function initSearchModal() {
  if (initialized) return;
  initialized = true;

  const modal = document.getElementById('searchModal');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  const allLink = document.getElementById('searchAll');
  if (!modal || !input || !results || !allLink) return;

  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-search-open]')) {
      event.preventDefault();
      openSearchModal();
      return;
    }
    if (event.target.closest('[data-search-close]')) {
      event.preventDefault();
      closeSearchModal();
      return;
    }
    const term = event.target.closest('[data-search-term]');
    if (term) {
      input.value = term.dataset.searchTerm;
      renderResults(input.value, results, allLink);
      input.focus();
      return;
    }
    if (event.target.closest('[data-search-result]')) {
      closeSearchModal();
    }
  });

  input.addEventListener('input', () => renderResults(input.value, results, allLink));

  input.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    const query = input.value.trim();
    closeSearchModal();
    navigate(storiesPath({ q: query || undefined }));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeSearchModal();
  });
}
