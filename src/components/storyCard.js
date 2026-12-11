import { categoryMap } from '../data/categories.js';
import { isFavorite } from '../utils/storage.js';
import { escapeHtml, storyPath } from '../utils/router.js';
import { imageTag } from '../utils/image.js';
import { icon } from './icons.js';

export function storyCard(story, options = {}) {
  const { eager = false } = options;
  const category = categoryMap.get(story.category);
  const favorite = isFavorite(story.id);
  const title = escapeHtml(story.title);
  const label = `${favorite ? '取消收藏' : '收藏'}《${title}》`;

  return `
  <article class="story-card">
    <a class="story-card__cover" href="#${storyPath(story.id)}" aria-label="阅读《${title}》">
      ${imageTag(story.cover, story.coverAlt, { eager, width: 1024, height: 720 })}
      <span class="story-card__minutes">${icon('clock')} ${story.minutes} 分钟</span>
    </a>
    <button
      type="button"
      class="fav-btn story-card__fav${favorite ? ' is-active' : ''}"
      data-fav-id="${story.id}"
      data-fav-title="${title}"
      aria-pressed="${favorite}"
      aria-label="${label}"
      title="${label}"
    >${icon('heart')}</button>
    <div class="story-card__body">
      <div class="story-card__kicker">
        <em>${category ? category.name : ''}</em>
        <span>第 ${String(story.number).padStart(2, '0')} 篇</span>
      </div>
      <h3 class="story-card__title"><a href="#${storyPath(story.id)}">${title}</a></h3>
      <p class="story-card__excerpt">${escapeHtml(story.excerpt)}</p>
      <div class="story-card__foot">
        <span class="story-card__age">适合 ${escapeHtml(story.age)}</span>
        <span class="tag tag--sand">${escapeHtml(story.tags[0] || '')}</span>
      </div>
    </div>
  </article>`;
}

export function storyGrid(stories, options = {}) {
  return `<div class="story-grid">${stories.map((story) => storyCard(story, options)).join('')}</div>`;
}
