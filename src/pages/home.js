import {
  featuredStories,
  getCategoryStoryCount,
  getDailyStory,
  getRandomStory,
  getStoryCount
} from '../data/stories/index.js';
import { categories } from '../data/categories.js';
import { storyCard } from '../components/storyCard.js';
import { icon } from '../components/icons.js';
import { imageTag, asset } from '../utils/image.js';
import { categoryPath, escapeHtml, storyPath } from '../utils/router.js';
import { setSeo } from '../utils/seo.js';

const WHY_CARDS = [
  {
    icon: 'sparkle',
    title: '把想象养大',
    text: '云朵会拎着旅行箱，月亮可以被借走。故事给孩子一副看不见的翅膀，让他们在平常的日子里，也能想到很远很美的地方。'
  },
  {
    icon: 'heart',
    title: '学会理解别人',
    text: '跟着小狐狸练习说谢谢，陪小月熊一起害怕黑夜。孩子在故事里换一双眼睛，慢慢懂得：原来别人也会害羞、会想念。'
  },
  {
    icon: 'chat',
    title: '多一个共同话题',
    text: '“如果你是小刺猬，你会怎么办？”一个温柔的问题，常常比十句道理更容易走进孩子心里，也让你们靠得更近一点。'
  },
  {
    icon: 'sun',
    title: '认识自己的情绪',
    text: '难过、嫉妒、舍不得、一点点勇敢……这些说不清的感觉，故事先替孩子说出来。被理解的情绪，才有机会慢慢安放。'
  }
];

const COREAD_TIPS = [
  {
    title: '读到一半，停一停',
    text: '在转折的地方合上书，问问孩子：“你猜接下来会发生什么？”让故事变成你们两个人的。'
  },
  {
    title: '不急着讲道理',
    text: '先聊感受，再聊道理。可以问：“你觉得小熊当时是什么心情？”答案没有对错。'
  },
  {
    title: '把故事带回生活',
    text: '读完《今天我来洗碗》，不妨真的让孩子洗一次小碗。故事落在手上，才会记得更久。'
  }
];

function dailyInnerHtml(daily, dateLabel) {
  return `
    <div class="container daily__inner">
      <div class="daily__art">
        ${imageTag(daily.cover, daily.coverAlt, { width: 1024, height: 720 })}
        <span class="daily__stamp">今日<br />宜读童话</span>
      </div>
      <div class="daily__text" aria-live="polite">
        <span class="eyebrow">今日童话 · ${dateLabel}</span>
        <h2>《${escapeHtml(daily.title)}》</h2>
        <p class="daily__excerpt">“${escapeHtml(daily.excerpt)}”</p>
        <p class="daily__desc">${escapeHtml(daily.reflection)}</p>
        <div class="daily__meta">
          <span>${icon('book')} ${escapeHtml(daily.collection)}</span>
          <span class="dot"></span>
          <span>适合 ${escapeHtml(daily.age)}</span>
          <span class="dot"></span>
          <span>约 ${daily.minutes} 分钟</span>
        </div>
        <div class="daily__actions">
          <a class="btn btn--primary" href="#${storyPath(daily.id)}">读这一篇 ${icon('arrowRight')}</a>
          <button type="button" class="btn btn--soft" data-daily-swap>换一篇看看</button>
        </div>
      </div>
    </div>`;
}

export function renderHome() {
  const daily = getDailyStory();
  const now = new Date();
  const dateLabel = `${now.getMonth() + 1}月${now.getDate()}日`;

  setSeo({
    title: '',
    description:
      '掌心童话收录120个原创中文童话，适合5—9岁孩子与父母亲子共读。森林、海洋、四季与日常里的小故事，温柔安静，陪孩子慢慢长大。',
    path: '/'
  });

  const featured = featuredStories.map((story) => storyCard(story)).join('');

  const themeCards = categories
    .map(
      (category) => `
      <a class="theme-card" href="#${categoryPath(category.slug)}">
        <span class="theme-card__art">${imageTag(category.cover, category.coverAlt, {
          width: 1024,
          height: 976
        })}</span>
        <span class="theme-card__count">${getCategoryStoryCount(category.slug)} 个故事</span>
        <h3>${category.name}</h3>
        <p>${category.tagline}</p>
      </a>`
    )
    .join('');

  const whyCards = WHY_CARDS.map(
    (card, index) => `
    <article class="why-card">
      <span class="why-card__num">0${index + 1}</span>
      <span class="why-card__icon">${icon(card.icon)}</span>
      <h3>${card.title}</h3>
      <p>${card.text}</p>
    </article>`
  ).join('');

  const tips = COREAD_TIPS.map(
    (tip, index) => `
    <li>
      <span class="coread__tip-num">0${index + 1}</span>
      <div class="coread__tip-body">
        <h3>${tip.title}</h3>
        <p>${tip.text}</p>
      </div>
    </li>`
  ).join('');

  const html = `
  <section class="hero">
    <div class="container">
      <div class="hero__frame">
        <img
          class="hero__img"
          src="${asset('hero/hero-forest.webp')}"
          alt="暮色森林里，一座蘑菇屋顶的小屋亮着灯，小松鼠、小鹿和兔子站在开满花的小路上"
          width="1536"
          height="976"
          fetchpriority="high"
          onerror="this.onerror=null;this.src='${asset('decorations/placeholder.svg')}'"
        />
        ${icon('star', 'hero__spark hero__spark--1')}
        ${icon('sparkle', 'hero__spark hero__spark--2')}
        ${icon('star', 'hero__spark hero__spark--3')}
        <div class="hero__panel">
          <span class="eyebrow">原创童话 · 亲子共读</span>
          <h1>把世界缩小一点，<br />把想象放大一点。</h1>
          <p class="hero__lede">
            这里有 ${getStoryCount()} 个温柔的小故事，等你和孩子一起打开。
            关于友谊、家人和勇气，也关于一朵花的等待。
          </p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="#/stories">开始阅读 ${icon('arrowRight')}</a>
            <button type="button" class="btn btn--ghost" data-scroll-to="daily">今天读什么？</button>
          </div>
          <p class="hero__note"><span class="dot"></span>5—9岁 · 亲子共读 · 每篇约 5 分钟</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section daily" id="daily" data-story-id="${daily.id}">
    ${dailyInnerHtml(daily, dateLabel)}
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div class="section-head__text">
          <span class="eyebrow">精选童话</span>
          <h2>今晚，从哪一篇开始？</h2>
          <p>六篇被反复翻开的小故事。适合睡前，也适合一个忽然安静下来的下午。</p>
        </div>
        <a class="section-head__link" href="#/stories">全部 ${getStoryCount()} 篇 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">${featured}</div>
    </div>
  </section>

  <section class="section themes-section">
    <div class="container">
      <div class="section-head">
        <div class="section-head__text">
          <span class="eyebrow">主题口袋</span>
          <h2>十个小小的主题口袋</h2>
          <p>森林里的秘密、小动物们的心事、天空和海里的旅行，还有四季、节日、想象、情绪与成长路上的温柔。</p>
        </div>
        <a class="section-head__link" href="#/themes">逛逛主题阅读 ${icon('arrowRight')}</a>
      </div>
      <div class="theme-grid">${themeCards}</div>
    </div>
  </section>

  <section class="section why-section">
    <div class="container">
      <div class="section-head">
        <div class="section-head__text">
          <span class="eyebrow">为什么读童话</span>
          <h2>为什么，要和孩子读童话？</h2>
          <p>不是为了多认几个字，而是为了让心里，多住进一点温柔。</p>
        </div>
      </div>
      <div class="why-grid">${whyCards}</div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="coread__card">
        <div class="coread__copy">
          <span class="eyebrow">亲子共读</span>
          <h2>把五分钟，<br />读成一整个晚上</h2>
          <p>孩子记得的，往往不是故事讲了什么，而是那天晚上，你坐在他身边，声音轻轻的。</p>
          <ul class="coread__tips">${tips}</ul>
          <div class="coread__link">
            <a class="text-link" href="#/about">更多共读的小建议 ${icon('arrowRight')}</a>
          </div>
        </div>
        <div class="coread__art">
          ${imageTag('decorations/family-reading.webp', '暖黄的灯光下，大人和孩子依偎在一起读一本图画书', {
            width: 1024,
            height: 976
          })}
          <span class="coread__quote">故事读完以后，孩子问出的那个问题，才是最珍贵的部分。</span>
        </div>
      </div>
    </div>
  </section>

  <section class="home-closing">
    <div class="container">
      <div class="home-closing__inner">
        ${icon('star', 'home-closing__star home-closing__star--a')}
        ${icon('sparkle', 'home-closing__star home-closing__star--b')}
        <span class="eyebrow eyebrow--center">故事很小，掌心刚好</span>
        <h2>今晚，想听一个什么样的故事？</h2>
        <p>不用急着全部读完。挑一篇喜欢的，慢慢看，慢慢聊。明晚，森林里的灯还会亮着。</p>
        <div class="home-closing__actions">
          <a class="btn btn--primary" href="#/stories">去故事馆坐一坐 ${icon('arrowRight')}</a>
          <button type="button" class="btn btn--ghost" data-random-story>随便读一篇</button>
        </div>
      </div>
    </div>
  </section>`;

  return {
    html,
    section: 'home',
    mount() {
      const handler = (event) => {
        const swap = event.target.closest('[data-daily-swap]');
        if (swap) {
          event.preventDefault();
          const section = document.getElementById('daily');
          if (!section) return;
          const next = getRandomStory(section.dataset.storyId);
          section.dataset.storyId = next.id;
          section.innerHTML = dailyInnerHtml(next, dateLabel);
          section.querySelector('[data-daily-swap]')?.focus();
          return;
        }

        const trigger = event.target.closest('[data-scroll-to]');
        if (!trigger) return;
        event.preventDefault();
        const target = document.getElementById(trigger.dataset.scrollTo);
        if (!target) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      };
      document.addEventListener('click', handler);
      return () => document.removeEventListener('click', handler);
    }
  };
}
