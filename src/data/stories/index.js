import { categoryMap } from '../categories.js';

const modules = import.meta.glob('./story-*.js', { eager: true });

export const stories = Object.values(modules)
  .map((module) => module.default)
  .sort((a, b) => a.number - b.number);

export const storyMap = new Map(stories.map((story) => [story.id, story]));

const searchIndex = new Map(
  stories.map((story) => [
    story.id,
    [story.title, story.excerpt, story.coverAlt, ...story.tags, ...story.paragraphs]
      .join(' ')
      .toLowerCase()
  ])
);

export function getStory(id) {
  return storyMap.get(id) || null;
}

export function getStoriesByCategory(slug) {
  return stories.filter((story) => story.category === slug);
}

export function getCategoryStoryCount(slug) {
  return getStoriesByCategory(slug).length;
}

export function getAdjacentStories(id) {
  const index = stories.findIndex((story) => story.id === id);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? stories[index - 1] : null,
    next: index < stories.length - 1 ? stories[index + 1] : null
  };
}

export function getRelatedStories(story, limit = 3) {
  const sameCategory = stories.filter(
    (item) => item.category === story.category && item.id !== story.id
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

  const fillers = stories.filter(
    (item) => item.category !== story.category && item.id !== story.id
  );
  return [...sameCategory, ...fillers].slice(0, limit);
}

const tagCounter = new Map();
stories.forEach((story) => {
  story.tags.forEach((tag) => {
    tagCounter.set(tag, (tagCounter.get(tag) || 0) + 1);
  });
});

export const allTags = [...tagCounter.entries()]
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh'));

export function searchStories(query) {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];
  return stories.filter((story) => {
    const haystack = searchIndex.get(story.id);
    if (haystack.includes(trimmed)) return true;
    const category = categoryMap.get(story.category);
    return category ? `${category.name} ${category.tagline}`.includes(trimmed) : false;
  });
}

export const featuredIds = [
  'borrow-the-moon',
  'hedgehog-hug',
  'dads-old-umbrella',
  'lighthouse-last-night',
  'rabbit-lantern',
  'angry-burr'
];

export const featuredStories = featuredIds
  .map((id) => storyMap.get(id))
  .filter(Boolean);

export function getDailyStory(date = new Date()) {
  const seed =
    date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
  return stories[seed % stories.length];
}

export function getRandomStory(excludeId = null) {
  const pool = stories.filter((story) => story.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getStoryCount() {
  return stories.length;
}
