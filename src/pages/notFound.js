import { icon } from '../components/icons.js';
import { imageTag } from '../utils/image.js';
import { setSeo } from '../utils/seo.js';

export function renderNotFound() {
  setSeo({
    title: '这一页被风翻走了',
    description: '没有找到这一页。也许它被风翻到了别处，回到掌心童话首页或故事馆继续读吧。',
    path: '/404'
  });

  const html = `
  <div class="container">
    <div class="notfound">
      <div class="notfound__inner">
        <div class="notfound__art">
          ${imageTag('decorations/not-found.webp', '夜晚的星空下，一只小狐狸站在一本打开的故事书上，抬头看着月亮和飞走的书页', {
            eager: true,
            width: 1024,
            height: 976
          })}
        </div>
        <span class="eyebrow eyebrow--center">404 · 走到故事外面了</span>
        <h1>这一页，被风翻走了</h1>
        <p>
          我们没有找到你想去的那一页。也许是地址多打了一个字，
          也许它正变成一只纸鹤，飞在去星星邮局的路上。
        </p>
        <div class="notfound__actions">
          <a class="btn btn--primary" href="#/">${icon('home')} 回到首页</a>
          <a class="btn btn--ghost" href="#/stories">去故事馆</a>
          <button type="button" class="btn btn--soft" data-random-story>随便读一篇</button>
        </div>
      </div>
    </div>
  </div>`;

  return { html, section: 'none' };
}
