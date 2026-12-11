import { getStoriesByCategory } from '../data/stories/index.js';
import { categories } from '../data/categories.js';
import { icon } from '../components/icons.js';
import { imageTag } from '../utils/image.js';
import { categoryPath } from '../utils/router.js';
import { setSeo } from '../utils/seo.js';

export function renderThemes() {
  setSeo({
    title: '主题阅读',
    description:
      '森林秘密、动物朋友、天空与梦想、温暖日常、成长时光、海洋奇遇、四季来信、想象工坊、节日灯火、情绪花园。十个主题口袋，帮孩子按心情挑一篇刚好的童话。',
    path: '/themes'
  });

  const rows = categories
    .map((category, index) => {
      const stories = getStoriesByCategory(category.slug);
      const minutes = stories.reduce((sum, story) => sum + story.minutes, 0);
      return `
      <a class="theme-row" href="#${categoryPath(category.slug)}">
        <figure class="theme-row__art">
          ${imageTag(category.cover, category.coverAlt, { width: 1024, height: 976 })}
        </figure>
        <div class="theme-row__text">
          <span class="eyebrow">第 ${String(index + 1).padStart(2, '0')} 辑 · ${category.en}</span>
          <h2>${category.name}</h2>
          <p>${category.tagline}。${category.description}</p>
          <div class="theme-row__meta">
            <span>${stories.length} 个故事</span>
            <span class="dot"></span>
            <span>共约 ${minutes} 分钟</span>
            <span class="dot"></span>
            <span>适合 5—9 岁</span>
          </div>
        </div>
      </a>`;
    })
    .join('');

  const html = `
  <div class="container">
    <section class="page-hero page-hero--center">
      <span class="eyebrow">主题阅读 · Themes</span>
      <h1>十个口袋，十种心情</h1>
      <p class="page-hero__lede">
        有的晚上想听森林里的悄悄话，有的晚上想去海边吹吹风，有的晚上只想抱一抱。
        没关系，按心情挑一个口袋，里面总有一篇刚好的故事。
      </p>
    </section>

    <section class="section section--tight">
      <div class="themes-page-grid">${rows}</div>
    </section>

    <section class="home-closing" style="padding-top:0">
      <div class="home-closing__inner">
        ${icon('moon', 'home-closing__star home-closing__star--a')}
        <span class="eyebrow eyebrow--center">不想挑也没关系</span>
        <h2>让故事自己走到你面前</h2>
        <p>闭上眼睛，随便点一篇。今晚会遇见谁，交给一点点小小的运气。</p>
        <div class="home-closing__actions">
          <button type="button" class="btn btn--primary" data-random-story>随机读一篇 ${icon('shuffle')}</button>
          <a class="btn btn--ghost" href="#/stories">去故事馆挑一挑</a>
        </div>
      </div>
    </section>
  </div>`;

  return { html, section: 'themes' };
}
