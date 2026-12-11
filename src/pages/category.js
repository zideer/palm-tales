import { getStoriesByCategory } from '../data/stories/index.js';
import { categories } from '../data/categories.js';
import { storyCard } from '../components/storyCard.js';
import { icon } from '../components/icons.js';
import { imageTag } from '../utils/image.js';
import { categoryPath, escapeHtml, storiesPath, storyPath } from '../utils/router.js';
import { absoluteImage, setSeo } from '../utils/seo.js';

export function renderCategory(category) {
  const stories = getStoriesByCategory(category.slug);
  const totalMinutes = stories.reduce((sum, story) => sum + story.minutes, 0);
  const order = categories.findIndex((item) => item.slug === category.slug) + 1;
  const first = stories[0];

  setSeo({
    title: `${category.name} · ${category.tagline}`,
    description: category.description,
    image: absoluteImage(category.cover),
    path: `/category/${category.slug}`
  });

  const otherThemes = categories
    .filter((item) => item.slug !== category.slug)
    .map(
      (item) =>
        `<a class="chip" href="#${categoryPath(item.slug)}">${item.name}<span class="chip__count">${getStoriesByCategory(item.slug).length}</span></a>`
    )
    .join('');

  const html = `
  <div class="container">
    <div class="page-hero" style="padding-bottom:0">
      <nav class="breadcrumbs" aria-label="面包屑导航">
        <a href="#/">首页</a><span class="sep">/</span>
        <a href="#/themes">主题阅读</a><span class="sep">/</span>
        <span aria-current="page">${category.name}</span>
      </nav>
    </div>

    <section class="category-hero">
      <div>
        <span class="eyebrow">主题阅读 · 第 ${String(order).padStart(2, '0')} 辑</span>
        <h1>${category.name}</h1>
        <p class="category-hero__desc">
          <span class="quote-font" style="color:var(--brown)">“${category.tagline}。”</span><br />
          ${category.description}
        </p>
        <div class="category-hero__meta">
          <span><strong>${stories.length}</strong> 个故事</span>
          <span>共约 <strong>${totalMinutes}</strong> 分钟</span>
          <span>适合 <strong>5—9</strong> 岁</span>
        </div>
        <div class="hero__actions">
          <a class="btn btn--primary" href="#${first ? storyPath(first.id) : '/stories'}">从第一篇开始读 ${icon('arrowRight')}</a>
          <a class="btn btn--ghost" href="#${storiesPath({ category: category.slug })}">在故事馆里筛选</a>
        </div>
      </div>
      <figure class="category-hero__art">
        ${imageTag(category.cover, category.coverAlt, { eager: true, width: 1024, height: 976 })}
      </figure>
    </section>

    <section class="section section--tight">
      <div class="story-grid">${stories.map((story) => storyCard(story)).join('')}</div>
      <div style="margin-top:46px;display:flex;flex-wrap:wrap;align-items:center;gap:14px">
        <span class="eyebrow">换一辑看看</span>
        <div class="chip-row">${otherThemes}</div>
      </div>
    </section>
  </div>`;

  return { html, section: 'themes' };
}
