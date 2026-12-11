import { getStoryCount } from '../data/stories/index.js';
import { categories } from '../data/categories.js';
import { icon } from '../components/icons.js';
import { imageTag } from '../utils/image.js';
import { setSeo } from '../utils/seo.js';

const FAQ = [
  {
    q: '这些故事适合几岁的孩子？',
    a: '网站面向5—9岁的孩子。五岁左右可以由大人读给孩子听，七岁以后可以试着自己读短句。每篇故事都标了建议年龄，但更重要的是孩子的兴趣，不必严格按年龄挑选。'
  },
  {
    q: '故事和插画是原创的吗？',
    a: '一百二十篇故事均为本项目原创写作，不复制、不改编已有童话。站内插画由 AI 辅助生成，再经过统一挑选、裁切和压缩，尽量保持温柔一致的绘本风格。'
  },
  {
    q: '为什么没有登录、评论和点赞？',
    a: '我们希望这是一个安静、没有负担的阅读角落。网站不需要账号，不收集孩子的姓名、年龄等个人信息，也不接入广告或统计追踪。收藏只保存在你自己的浏览器本地。'
  },
  {
    q: '可以在手机上读吗？',
    a: '可以。页面针对手机做了适配，正文不会横向滚动，也可以切换小、中、大三档字号。建议在睡前把手机调成护眼模式，和孩子一起慢慢读。'
  },
  {
    q: '家长可以怎样陪孩子读？',
    a: '不必把故事读成一篇课文。读到转折处停一停，让孩子猜一猜；读完以后，挑一道“聊一聊”的问题，先听孩子说，再说大人的想法。答案没有对错，愿意开口就很珍贵。'
  }
];

export function renderAbout() {
  setSeo({
    title: '关于我们',
    description:
      '掌心童话是一个原创中文儿童童话与亲子共读网站，收录120篇原创故事，不设账号、广告与追踪，收藏仅保存在本地浏览器。',
    path: '/about'
  });

  const faq = FAQ.map(
    (item, index) => `
    <details class="question">
      <summary>
        <span class="question__num">${index + 1}</span>
        <span class="question__text">${item.q}</span>
        <span class="question__toggle" aria-hidden="true"></span>
      </summary>
      <div class="question__answer">
        <span class="question__answer-label">回答</span>
        <p>${item.a}</p>
      </div>
    </details>`
  ).join('');

  const html = `
  <div class="container about-page">
    <section class="page-hero page-hero--center">
      <span class="eyebrow">关于掌心童话 · About</span>
      <h1>把小小的故事，放在小小的掌心</h1>
      <p class="page-hero__lede">
        我们相信，故事不必很大。一朵花的等待、一句说不出口的谢谢，
        都可能在一个孩子的心里，亮很久很久。
      </p>
      <p class="about-quote">“把世界缩小一点，把想象放大一点。”</p>
    </section>

    <section class="section section--tight">
      <div class="about-split">
        <div class="about-split__art">
          ${imageTag('decorations/family-reading.webp', '暖黄的灯光下，大人和孩子依偎在一起读一本图画书', {
            eager: true,
            width: 1024,
            height: 976
          })}
        </div>
        <div>
          <span class="eyebrow">为什么做这个网站</span>
          <h2>给睡前五分钟，<br />一个小小的去处</h2>
          <p>
            掌心童话收录了 ${getStoryCount()} 篇原创中文童话，分成${categories.length}个主题口袋：
            森林里的秘密、小动物们的心事、天空与梦想、藏在生活里的温柔、长大一点点，
            还有海洋、四季、想象、节日与情绪里的小小故事。
          </p>
          <p>
            这些故事不急着教孩子什么。它们更愿意陪孩子坐一会儿：陪小刺猬等一个拥抱，
            陪云朵收拾旅行箱，陪一片叶子好好告别。读完以后，也许会留下一个小小的提问，
            正好够你们聊到关灯。
          </p>
          <p>
            网站没有登录、没有广告，也不收集孩子的信息。你点下的每一颗小爱心，
            都只安静地存在自己的浏览器里。
          </p>
        </div>
      </div>

      <div class="about-values">
        <article class="about-value">
          <span class="about-value__num">01 · 原创</span>
          <h3>每一个故事，都自己长大</h3>
          <p>${getStoryCount()} 篇故事独立创作，不同的主角、冲突和结尾。不套同一个模板，也不凑数。</p>
        </article>
        <article class="about-value">
          <span class="about-value__num">02 · 温柔</span>
          <h3>不急着讲道理</h3>
          <p>允许害羞、误会、舍不得和慢慢来。先把情绪接住，再一起想下一步怎么办。</p>
        </article>
        <article class="about-value">
          <span class="about-value__num">03 · 陪伴</span>
          <h3>留给大人一张小凳子</h3>
          <p>每篇都准备了读后感和亲子问题。不是考试，只是让两个人有话可以慢慢说。</p>
        </article>
      </div>
    </section>

    <section class="section section--tight">
      <div class="section-head">
        <div class="section-head__text">
          <span class="eyebrow">常见问题</span>
          <h2>你可能想知道的小事</h2>
        </div>
      </div>
      <div class="about-faq">${faq}</div>

      <div class="about-cta">
        ${icon('moon', 'home-closing__star home-closing__star--a')}
        <h2>今晚，留五分钟给一个故事</h2>
        <p>不必读完所有故事。挑一篇顺眼的，靠在孩子身边，慢慢念给他听。</p>
        <div class="home-closing__actions">
          <a class="btn btn--primary" href="#/stories">去故事馆 ${icon('arrowRight')}</a>
          <button type="button" class="btn btn--ghost" data-random-story>随机读一篇</button>
        </div>
      </div>

      <p class="about-fineprint">
        掌心童话是原创儿童文学与亲子阅读项目，不提供广告、付费、登录或数据收集服务。
        欢迎在 <a href="https://github.com/zideer/palm-tales" target="_blank" rel="noopener noreferrer">GitHub</a> 上查看项目源码与内容说明。
      </p>
    </section>
  </div>`;

  return { html, section: 'about' };
}
