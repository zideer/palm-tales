import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const storiesDir = path.join(root, 'src', 'data', 'stories');
const files = fs
  .readdirSync(storiesDir)
  .filter((file) => /^story-\d+.*\.js$/.test(file))
  .sort();

const cjkCount = (text) => (String(text).match(/[\u4e00-\u9fff]/g) || []).length;
const stories = [];

for (const file of files) {
  const module = await import(pathToFileURL(path.join(storiesDir, file)).href);
  stories.push({ file, ...module.default });
}

const errors = [];
const ids = new Set();
const titles = new Set();
const categoryCounts = new Map();

for (const story of stories) {
  const body = story.paragraphs.join('');
  const chars = cjkCount(body);
  const reflectionChars = cjkCount(story.reflection);

  if (ids.has(story.id)) errors.push(`重复 ID: ${story.id}`);
  ids.add(story.id);
  if (titles.has(story.title)) errors.push(`重复标题: ${story.title}`);
  titles.add(story.title);
  categoryCounts.set(story.category, (categoryCounts.get(story.category) || 0) + 1);

  if (chars < 500 || chars > 900) {
    errors.push(`${story.title} 正文 ${chars} 字（要求 500—900）`);
  }
  if (reflectionChars < 40 || reflectionChars > 110) {
    errors.push(`${story.title} 读后感 ${reflectionChars} 字（约 50—100）`);
  }
  if (!Array.isArray(story.questions) || story.questions.length < 1 || story.questions.length > 2) {
    errors.push(`${story.title} 习题数量异常`);
  }
  for (const question of story.questions || []) {
    if (!question.q || !question.a) errors.push(`${story.title} 存在缺少题干或答案的习题`);
  }
  if (!story.tags || story.tags.length < 2) errors.push(`${story.title} 标签不足`);
  if (!story.cover || !story.cover.endsWith('.webp')) errors.push(`${story.title} 封面路径异常`);
  if (!fs.existsSync(path.join(root, 'public', 'images', story.cover))) {
    errors.push(`${story.title} 封面文件缺失: ${story.cover}`);
  }
}

console.log('故事总数:', stories.length);
console.log('分类分布:', Object.fromEntries(categoryCounts));
console.log('正文字数范围:', Math.min(...stories.map((s) => cjkCount(s.paragraphs.join('')))), '-', Math.max(...stories.map((s) => cjkCount(s.paragraphs.join('')))));
console.log('平均字数:', Math.round(stories.reduce((sum, s) => sum + cjkCount(s.paragraphs.join('')), 0) / stories.length));
console.log('全部习题数:', stories.reduce((sum, s) => sum + s.questions.length, 0));

if (stories.length !== 120) errors.push(`故事数量为 ${stories.length}，应为 120`);
for (const [slug, count] of categoryCounts) {
  if (count !== 12) errors.push(`分类 ${slug} 有 ${count} 篇，应为 12 篇`);
}

if (errors.length) {
  console.error('\n需要处理：');
  errors.forEach((error) => console.error(' -', error));
  process.exitCode = 1;
} else {
  console.log('\n内容校验通过。');
}
