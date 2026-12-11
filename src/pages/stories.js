import { stories, allTags } from '../data/stories/index.js';
import { categories, categoryMap } from '../data/categories.js';
import { storyCard } from '../components/storyCard.js';
import { icon } from '../components/icons.js';
import { imageTag } from '../utils/image.js';
import { escapeHtml, updateQuery } from '../utils/router.js';
import { setSeo } from '../utils/seo.js';

const SORT_OPTIONS = [
  { value: 'default', label: '默认顺序' },
  { value: 'minutes-asc', label: '阅读时间：短 → 长' },
  { value: 'minutes-desc', label: '阅读时间：长 → 短' },
  { value: 'latest', label: '篇目倒序' }
];

const TAG_LIMIT = 14;

function normalizeState(query) {
  const q = (query.get('q') || '').trim();
  const category = categories.some((item) => item.slug === query.get('category'))
    ? query.get('category')
    : 'all';
  const tag = allTags.some((item) => item.name === query.get('tag')) ? query.get('tag') : 'all';
  const sort = SORT_OPTIONS.some((option) => option.value === query.get('sort'))
    ? query.get('sort')
    : 'default';
  return { q, category, tag, sort, tagsExpanded: false };
}

function visibleTags(state) {
  const list = allTags.slice(0, TAG_LIMIT);
  if (state.tag !== 'all' && !list.some((item) => item.name === state.tag)) {
    const active = allTags.find((item) => item.name === state.tag);
    if (active) list.push(active);
  }
  return state.tagsExpanded ? allTags : list;
}

function tagChipsHtml(state) {
  const tags = visibleTags(state);
  const chips = [
    `<button type="button" class="chip chip--tag${state.tag === 'all' ? ' is-active' : ''}" data-tag="all">全部标签</button>`,
    ...tags.map(
      (tag) =>
        `<button type="button" class="chip chip--tag${state.tag === tag.name ? ' is-active' : ''}" data-tag="${escapeHtml(tag.name)}">${escapeHtml(tag.name)}<span class="chip__count">${tag.count}</span></button>`
    ),
    allTags.length > TAG_LIMIT
      ? `<button type="button" class="chip chip--tag" data-toggle-tags aria-expanded="${state.tagsExpanded}">${state.tagsExpanded ? '收起标签' : '更多标签'}</button>`
      : ''
  ];
  return chips.join('');
}

function filterStories(state) {
  let list = stories;

  if (state.q) {
    const needle = state.q.toLowerCase();
    list = list.filter((story) => {
      const haystack = [
        story.title,
        story.excerpt,
        story.coverAlt,
        ...story.tags,
        ...story.paragraphs
      ]
        .join(' ')
        .toLowerCase();
      if (haystack.includes(needle)) return true;
      const category = categoryMap.get(story.category);
      return category ? `${category.name} ${category.tagline}`.includes(state.q) : false;
    });
  }
  if (state.category !== 'all') {
    list = list.filter((story) => story.category === state.category);
  }
  if (state.tag !== 'all') {
    list = list.filter((story) => story.tags.includes(state.tag));
  }

  const sorted = [...list];
  switch (state.sort) {
    case 'minutes-asc':
      sorted.sort((a, b) => a.minutes - b.minutes || a.number - b.number);
      break;
    case 'minutes-desc':
      sorted.sort((a, b) => b.minutes - a.minutes || a.number - b.number);
      break;
    case 'latest':
      sorted.sort((a, b) => b.number - a.number);
      break;
    default:
      sorted.sort((a, b) => a.number - b.number);
  }
  return sorted;
}

function emptyStateHtml() {
  return `
  <div class="story-grid__empty">
    <div class="empty-state">
      <div class="empty-state__art">
        ${imageTag('decorations/empty-favorites.webp', '木桌上放着一个透明玻璃罐，里面装着一片粉色的心形叶子', {
          width: 1024,
          height: 976
        })}
      </div>
      <h3>这次，故事躲起来了</h3>
      <p>没有找到刚刚好合心意的那一篇。换一个更短的关键词，或者把筛选清一清，再看看。</p>
      <div class="notfound__actions">
        <button type="button" class="btn btn--primary" data-clear-filters>清除筛选</button>
        <button type="button" class="btn btn--ghost" data-random-story>随机读一篇</button>
      </div>
    </div>
  </div>`;
}

function resultsBarHtml(state, count) {
  const category = state.category !== 'all' ? categoryMap.get(state.category) : null;
  const parts = [`共找到 <strong>${count}</strong> 个故事`];
  if (state.q) parts.push(`搜索“${escapeHtml(state.q)}”`);
  if (category) parts.push(category.name);
  if (state.tag !== 'all') parts.push(`#${escapeHtml(state.tag)}`);
  const hasFilter = Boolean(state.q) || state.category !== 'all' || state.tag !== 'all';

  return `
    <span>${parts.join(' · ')}</span>
    ${
      hasFilter
        ? `<button type="button" class="clear-filters" data-clear-filters>清除筛选 ${icon('close')}</button>`
        : '<span>每一篇，都可以慢慢读。</span>'
    }`;
}

export function renderStories(_params, query) {
  const state = normalizeState(query);

  setSeo({
    title: '故事馆',
    description:
      '走进掌心童话故事馆，按主题、标签或关键词，找到适合今晚的原创中文童话。收录120篇，适合5—9岁亲子共读。',
    path: '/stories'
  });

  const categoryChips = [
    `<button type="button" class="chip${state.category === 'all' ? ' is-active' : ''}" data-category="all">全部<span class="chip__count">${stories.length}</span></button>`,
    ...categories.map((category) => {
      const count = stories.filter((story) => story.category === category.slug).length;
      return `<button type="button" class="chip${state.category === category.slug ? ' is-active' : ''}" data-category="${category.slug}">${category.name}<span class="chip__count">${count}</span></button>`;
    })
  ].join('');

  const sortOptions = SORT_OPTIONS.map(
    (option) => `<option value="${option.value}"${state.sort === option.value ? ' selected' : ''}>${option.label}</option>`
  ).join('');

  const html = `
  <div class="stories-page">
    <section class="page-hero">
      <div class="container">
        ${icon('leaf', 'stories-page__sprig')}
        <span class="eyebrow">故事馆 · Story Library</span>
        <h1>把一百二十个故事，装进一个大口袋</h1>
        <p class="page-hero__lede">
          按分类找，按标签找，或者只记得一只小狐狸、一场雨。都没关系，
          故事馆里的每一篇，都愿意等你慢慢找到它。
        </p>

        <div class="stories-toolbar">
          <div class="toolbar-top">
            <label class="search-box" for="storySearch">
              ${icon('search')}
              <input id="storySearch" type="search" placeholder="搜标题、正文里的一句话，或者一只小动物" value="${escapeHtml(state.q)}" autocomplete="off" aria-label="搜索故事" />
            </label>
            <div class="select-wrap">
              <label class="sr-only" for="storySort">故事排序方式</label>
              <select id="storySort">${sortOptions}</select>
            </div>
            <button type="button" class="btn btn--soft btn--sm" data-random-story>${icon('shuffle')} 随机一篇</button>
          </div>
          <div class="toolbar-filters">
            <div class="filter-line">
              <span class="filter-line__label">分类</span>
              <div class="chip-row" id="categoryChips">${categoryChips}</div>
            </div>
            <div class="filter-line">
              <span class="filter-line__label">标签</span>
              <div class="chip-row" id="tagChips">${tagChipsHtml(state)}</div>
            </div>
          </div>
        </div>

        <div class="results-bar" id="resultsBar">${resultsBarHtml(state, filterStories(state).length)}</div>
        <div class="story-grid" id="storyGrid">${filterStories(state).map((story) => storyCard(story)).join('')}</div>
      </div>
    </section>
  </div>`;

  return {
    html,
    section: 'stories',
    mount() {
      const input = document.getElementById('storySearch');
      const sortSelect = document.getElementById('storySort');
      const toolbar = document.querySelector('.stories-toolbar');
      const grid = document.getElementById('storyGrid');
      const resultsBar = document.getElementById('resultsBar');
      const categoryChipsEl = document.getElementById('categoryChips');
      const tagChipsEl = document.getElementById('tagChips');
      if (!input || !sortSelect || !toolbar || !grid || !resultsBar) return undefined;

      let debounce = null;

      const syncUrl = () => {
        updateQuery('/stories', {
          q: state.q || undefined,
          category: state.category !== 'all' ? state.category : undefined,
          tag: state.tag !== 'all' ? state.tag : undefined,
          sort: state.sort !== 'default' ? state.sort : undefined
        });
      };

      const updateChipStates = () => {
        categoryChipsEl.querySelectorAll('[data-category]').forEach((chip) => {
          chip.classList.toggle('is-active', chip.dataset.category === state.category);
        });
        tagChipsEl.querySelectorAll('[data-tag]').forEach((chip) => {
          chip.classList.toggle('is-active', chip.dataset.tag === state.tag);
        });
      };

      const paintTags = () => {
        tagChipsEl.innerHTML = tagChipsHtml(state);
      };

      const refresh = () => {
        const list = filterStories(state);
        grid.innerHTML = list.length
          ? list.map((story) => storyCard(story)).join('')
          : emptyStateHtml();
        resultsBar.innerHTML = resultsBarHtml(state, list.length);
        updateChipStates();
        syncUrl();
      };

      const resetFilters = () => {
        state.q = '';
        state.category = 'all';
        state.tag = 'all';
        input.value = '';
        paintTags();
        refresh();
      };

      input.addEventListener('input', () => {
        window.clearTimeout(debounce);
        debounce = window.setTimeout(() => {
          state.q = input.value.trim();
          refresh();
        }, 140);
      });

      sortSelect.addEventListener('change', () => {
        state.sort = sortSelect.value;
        refresh();
      });

      toolbar.addEventListener('click', (event) => {
        const categoryChip = event.target.closest('[data-category]');
        if (categoryChip) {
          state.category = categoryChip.dataset.category;
          refresh();
          return;
        }

        const tagChip = event.target.closest('[data-tag]');
        if (tagChip) {
          state.tag = tagChip.dataset.tag;
          refresh();
          return;
        }

        if (event.target.closest('[data-toggle-tags]')) {
          state.tagsExpanded = !state.tagsExpanded;
          paintTags();
          updateChipStates();
        }
      });

      grid.addEventListener('click', (event) => {
        if (event.target.closest('[data-clear-filters]')) resetFilters();
      });

      resultsBar.addEventListener('click', (event) => {
        if (event.target.closest('[data-clear-filters]')) resetFilters();
      });

      return () => {
        window.clearTimeout(debounce);
      };
    }
  };
}
