import { getStory } from '../data/stories/index.js';
import { getFavorites, clearFavorites } from '../utils/storage.js';
import { storyCard } from '../components/storyCard.js';
import { showToast } from '../components/toast.js';
import { icon } from '../components/icons.js';
import { imageTag } from '../utils/image.js';
import { setSeo } from '../utils/seo.js';

function emptyHtml() {
  return `
  <div class="empty-state">
    <div class="empty-state__art">
      ${imageTag('decorations/empty-favorites.webp', '木架上放着一个透明玻璃罐，里面装着一片粉色的心形叶子，一只小鸟停在罐口', {
        width: 1024,
        height: 976
      })}
    </div>
    <h3>还没有收藏的故事</h3>
    <p>在故事卡片右上角，轻轻点一下小爱心。喜欢的故事就会住进这里，等你们下次再来。</p>
    <div class="notfound__actions">
      <a class="btn btn--primary" href="#/stories">去故事馆逛一逛 ${icon('arrowRight')}</a>
      <button type="button" class="btn btn--ghost" data-random-story>随机读一篇</button>
    </div>
  </div>
  <p class="favorites-note">收藏只保存在你自己的浏览器里，不会上传，也不会收集孩子的任何信息。</p>`;
}

function listHtml(stories) {
  return `
  <div class="favorites-meta">
    <span>已经收藏 <strong>${stories.length}</strong> 篇故事 · 慢慢读，不着急</span>
    <button type="button" class="clear-filters" data-clear-all>清空收藏 ${icon('close')}</button>
  </div>
  <div class="story-grid">${stories.map((story) => storyCard(story)).join('')}</div>
  <p class="favorites-note">收藏只保存在你自己的浏览器里，不会上传，也不会收集孩子的任何信息。</p>`;
}

export function renderFavorites() {
  setSeo({
    title: '我的收藏',
    description: '把喜欢的故事放在一起，下次回来接着读。收藏仅保存在你的浏览器本地。',
    path: '/favorites'
  });

  const initialStories = getFavorites()
    .map((id) => getStory(id))
    .filter(Boolean);

  const html = `
  <div class="container favorites-page">
    <section class="page-hero page-hero--center">
      <span class="eyebrow">收藏 · Favorites</span>
      <h1>放在心上的故事</h1>
      <p class="page-hero__lede">
        有些故事读完会想再读一遍。把它们放在这里，就像把喜欢的小石头装进口袋。
      </p>
    </section>
    <div id="favoritesContent">${initialStories.length ? listHtml(initialStories) : emptyHtml()}</div>
  </div>`;

  return {
    html,
    section: 'favorites',
    mount() {
      const content = document.getElementById('favoritesContent');
      if (!content) return undefined;

      const paint = () => {
        const stories = getFavorites()
          .map((id) => getStory(id))
          .filter(Boolean);
        content.innerHTML = stories.length ? listHtml(stories) : emptyHtml();
      };

      const onChange = () => paint();
      const onClick = (event) => {
        if (!event.target.closest('[data-clear-all]')) return;
        const confirmed = window.confirm('确定要清空所有收藏吗？清空以后，小爱心要重新点一遍。');
        if (!confirmed) return;
        clearFavorites();
        showToast('收藏罐已经清空');
      };

      document.addEventListener('palm:favorites-changed', onChange);
      content.addEventListener('click', onClick);

      return () => {
        document.removeEventListener('palm:favorites-changed', onChange);
        content.removeEventListener('click', onClick);
      };
    }
  };
}
