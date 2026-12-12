import { getAdjacentStories, getRelatedStories } from '../data/stories/index.js';
import { getCategory } from '../data/categories.js';
import { getFontSize, setFontSize } from '../utils/storage.js';
import { categoryPath, escapeHtml, storiesPath, storyPath } from '../utils/router.js';
import { imageTag } from '../utils/image.js';
import { absoluteImage, setSeo } from '../utils/seo.js';
import { storyCard } from '../components/storyCard.js';
import { icon } from '../components/icons.js';

export function renderStoryDetail(story) {
  const category = getCategory(story.category);
  const { previous, next } = getAdjacentStories(story.id);
  const related = getRelatedStories(story, 3);
  const fontSize = getFontSize();
  const title = escapeHtml(story.title);
  const charCount = story.paragraphs.join('').replace(/\s/g, '').length;

  setSeo({
    title: story.title,
    description: story.excerpt,
    image: absoluteImage(story.cover),
    path: `/stories/${story.id}`
  });

  const paragraphs = story.paragraphs
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join('');

  const tags = story.tags
    .map(
      (tag) =>
        `<a class="tag tag--sand" href="#${storiesPath({ tag })}">#${escapeHtml(tag)}</a>`
    )
    .join('');

  const questions = story.questions
    .map(
      (item, index) => `
      <details class="question">
        <summary>
          <span class="question__num">${index + 1}</span>
          <span class="question__text">${escapeHtml(item.q)}</span>
          <span class="question__toggle" aria-hidden="true"></span>
        </summary>
        <div class="question__answer">
          <span class="question__answer-label">参考答案 · 家长引导</span>
          <p>${escapeHtml(item.a)}</p>
        </div>
      </details>`
    )
    .join('');

  const prevHtml = previous
    ? `<a class="story-nav__item" href="#${storyPath(previous.id)}">
         <span class="story-nav__label">← 上一篇</span>
         <span class="story-nav__title">《${escapeHtml(previous.title)}》</span>
       </a>`
    : `<span class="story-nav__item is-empty">
         <span class="story-nav__label">← 上一篇</span>
         <span class="story-nav__title">已经是最前面一篇了</span>
       </span>`;

  const nextHtml = next
    ? `<a class="story-nav__item story-nav__item--next" href="#${storyPath(next.id)}">
         <span class="story-nav__label">下一篇 →</span>
         <span class="story-nav__title">《${escapeHtml(next.title)}》</span>
       </a>`
    : `<span class="story-nav__item story-nav__item--next is-empty">
         <span class="story-nav__label">下一篇 →</span>
         <span class="story-nav__title">已经是最后一篇了</span>
       </span>`;

  const html = `
  <div class="reading-progress" id="readingProgress" aria-hidden="true"></div>
  <article class="story-page">
    <div class="container story-top">
      <nav class="breadcrumbs" aria-label="面包屑导航">
        <a href="#/">首页</a><span class="sep">/</span>
        <a href="#/stories">故事馆</a><span class="sep">/</span>
        <a href="#${categoryPath(story.category)}">${category ? category.name : ''}</a><span class="sep">/</span>
        <span aria-current="page">${title}</span>
      </nav>

      <header class="story-header">
        <span class="eyebrow eyebrow--center">第 ${String(story.number).padStart(2, '0')} 篇 · ${category ? category.name : ''}</span>
        <h1>${title}</h1>
        <p class="story-header__excerpt">“${escapeHtml(story.excerpt)}”</p>
      </header>

      <figure class="story-cover">
        ${imageTag(story.cover, story.coverAlt, { eager: true, width: 1024, height: 720 })}
      </figure>

      <div class="story-meta">
        <span class="story-meta__item">${icon('book')}<strong>${category ? category.name : ''}</strong></span>
        <span class="story-meta__item">${icon('smile')}适合 <strong>${escapeHtml(story.age)}</strong></span>
        <span class="story-meta__item">${icon('clock')}约 <strong>${story.minutes}</strong> 分钟</span>
        <span class="story-meta__item">${icon('feather')}约 <strong>${charCount}</strong> 字</span>
        <span class="story-meta__tags">${tags}</span>
      </div>

      <div class="story-actions">
        <button
          type="button"
          class="fav-btn fav-btn--wide"
          data-fav-id="${story.id}"
          data-fav-title="${title}"
          aria-pressed="false"
        >${icon('heart')}<span data-fav-text>收藏这篇</span></button>
        <button
          type="button"
          class="fav-btn story-tool-btn"
          data-read-aloud
          aria-pressed="false"
          aria-label="朗读故事"
          title="用浏览器朗读这篇故事"
        >${icon('headphones')}</button>
        <button
          type="button"
          class="fav-btn story-tool-btn"
          data-print-story
          aria-label="打印故事"
          title="打印插图和故事正文"
        >${icon('printer')}</button>
        <button type="button" class="text-link" data-random-story>${icon('shuffle')} 随便读一篇</button>
      </div>

      <div class="reader-bar">
        <span class="reader-bar__progress">阅读进度 <strong id="readingPercent">0%</strong></span>
        <div class="reader-bar__right">
          <span class="reader-bar__label">字号</span>
          <button type="button" class="font-btn${fontSize === 'sm' ? ' is-active' : ''}" data-size="sm" aria-label="小号字" aria-pressed="${fontSize === 'sm'}">小</button>
          <button type="button" class="font-btn${fontSize === 'md' ? ' is-active' : ''}" data-size="md" aria-label="中号字" aria-pressed="${fontSize === 'md'}">中</button>
          <button type="button" class="font-btn${fontSize === 'lg' ? ' is-active' : ''}" data-size="lg" aria-label="大号字" aria-pressed="${fontSize === 'lg'}">大</button>
        </div>
      </div>

      <div class="reader reader--${fontSize}" id="reader">
        <div class="reader-body">${paragraphs}</div>
        <div class="reader-end">${icon('starLine')}</div>

        <section class="reflection" aria-labelledby="reflectionTitle">
          <h2 id="reflectionTitle">${icon('quote')} 读后 · 悄悄说</h2>
          <p>${escapeHtml(story.reflection)}</p>
        </section>

        <section class="questions" aria-labelledby="questionsTitle">
          <h2 class="questions__head" id="questionsTitle">${icon('question')} 和孩子聊一聊</h2>
          ${questions}
        </section>
      </div>

      <nav class="story-nav" aria-label="上一篇和下一篇">
        ${prevHtml}
        ${nextHtml}
      </nav>

      <div class="story-bottom-link">
        <a class="text-link" href="#/stories">${icon('arrowLeft')} 回到故事馆</a>
      </div>

      <section class="related">
        <div class="section-head">
          <div class="section-head__text">
            <span class="eyebrow">再读一篇</span>
            <h2>也许你还会喜欢</h2>
          </div>
          <a class="section-head__link" href="#/stories">更多故事 ${icon('arrowRight')}</a>
        </div>
        <div class="story-grid">${related.map((item) => storyCard(item)).join('')}</div>
      </section>
    </div>
  </article>`;

  return {
    html,
    section: 'stories',
    mount() {
      const reader = document.getElementById('reader');
      const progressBar = document.getElementById('readingProgress');
      const percent = document.getElementById('readingPercent');
      const fontButtons = document.querySelectorAll('.font-btn');
      const readButton = document.querySelector('[data-read-aloud]');
      const printButton = document.querySelector('[data-print-story]');
      const speechSynthesis = window.speechSynthesis;
      const canSpeak = Boolean(speechSynthesis && typeof SpeechSynthesisUtterance === 'function');
      let currentUtterance = null;

      const setReadButtonState = (reading) => {
        if (!readButton) return;
        readButton.classList.toggle('is-active', reading);
        readButton.setAttribute('aria-pressed', String(reading));
        readButton.setAttribute('aria-label', reading ? '停止朗读' : '朗读故事');
        readButton.title = reading ? '停止朗读' : '用浏览器朗读这篇故事';
      };

      const stopReading = () => {
        if (!canSpeak) return;
        speechSynthesis.cancel();
        currentUtterance = null;
        setReadButtonState(false);
      };

      const startReading = () => {
        if (!canSpeak) return;
        speechSynthesis.cancel();

        const nextUtterance = new SpeechSynthesisUtterance(
          [story.title, ...story.paragraphs].join(' ')
        );
        nextUtterance.lang = 'zh-CN';
        nextUtterance.rate = 0.92;
        nextUtterance.pitch = 1.02;

        const voices = speechSynthesis.getVoices();
        const chineseVoice =
          voices.find((voice) =>
            voice.lang.toLowerCase().replace('_', '-').startsWith('zh-cn')
          ) ||
          voices.find((voice) => voice.lang.toLowerCase().startsWith('zh'));
        if (chineseVoice) nextUtterance.voice = chineseVoice;

        const finish = () => {
          if (currentUtterance !== nextUtterance) return;
          currentUtterance = null;
          setReadButtonState(false);
        };
        nextUtterance.onend = finish;
        nextUtterance.onerror = finish;

        currentUtterance = nextUtterance;
        setReadButtonState(true);
        speechSynthesis.speak(nextUtterance);
      };

      if (readButton) {
        if (!canSpeak) {
          readButton.disabled = true;
          readButton.title = '当前浏览器不支持朗读';
        } else {
          readButton.addEventListener('click', () => {
            if (currentUtterance) stopReading();
            else startReading();
          });
        }
      }

      if (printButton) {
        printButton.addEventListener('click', () => window.print());
      }

      fontButtons.forEach((button) => {
        button.addEventListener('click', () => {
          const size = button.dataset.size;
          reader.classList.remove('reader--sm', 'reader--md', 'reader--lg');
          reader.classList.add(`reader--${size}`);
          fontButtons.forEach((item) => {
            const active = item === button;
            item.classList.toggle('is-active', active);
            item.setAttribute('aria-pressed', String(active));
          });
          setFontSize(size);
        });
      });

      let frame = 0;
      const updateProgress = () => {
        frame = 0;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const value = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0;
        if (progressBar) progressBar.style.width = `${value}%`;
        if (percent) percent.textContent = `${value}%`;
      };
      const onScroll = () => {
        if (!frame) frame = window.requestAnimationFrame(updateProgress);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      updateProgress();

      return () => {
        stopReading();
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (frame) window.cancelAnimationFrame(frame);
      };
    }
  };
}
