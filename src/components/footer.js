import { categories } from '../data/categories.js';
import { getStoryCount } from '../data/stories/index.js';
import { icon, logoMark } from './icons.js';

export function footerHtml() {
  const year = new Date().getFullYear();
  const themeLinks = categories
    .map((category) => `<a href="#/category/${category.slug}">${category.name}</a>`)
    .join('');

  return `
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="#/" aria-label="回到掌心童话首页">
            <span class="brand__mark">${logoMark}</span>
            <span class="brand__text">
              <span class="brand__name">掌心童话</span>
              <span class="brand__en">Palm Tales</span>
            </span>
          </a>
          <p>${getStoryCount()} 个原创中文童话，写给5—9岁的孩子，也写给愿意蹲下来，和孩子一起看世界的大人。</p>
          <p class="footer-motto">把世界缩小一点，把想象放大一点。</p>
        </div>
        <div class="footer-col">
          <h3>逛一逛</h3>
          <a href="#/">首页</a>
          <a href="#/stories">故事馆</a>
          <a href="#/themes">主题阅读</a>
          <a href="#/favorites">我的收藏</a>
        </div>
        <div class="footer-col">
          <h3>主题口袋</h3>
          ${themeLinks}
        </div>
        <div class="footer-col">
          <h3>关于</h3>
          <a href="#/about">关于我们</a>
          <a href="https://github.com/zideer/palm-tales" target="_blank" rel="noopener noreferrer">GitHub 项目 ${icon('github')}</a>
          <a href="#/about">共读建议</a>
          <button type="button" class="footer-top-link" data-footer-top>回到顶部 ${icon('arrowUp')}</button>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${year} 掌心童话 Palm Tales · 原创故事与插画，仅供亲子阅读与学习交流</span>
        <span class="footer-star">愿每个孩子，都有一双被故事点亮的眼睛。</span>
      </div>
    </div>
  </footer>`;
}
