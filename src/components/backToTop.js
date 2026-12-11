export function backToTopHtml() {
  return `<button type="button" class="backtop" id="backToTop" aria-label="回到顶部">${'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19.5v-15"/><path d="M6.5 10 12 4.5 17.5 10"/></svg>'}</button>`;
}

export function initBackToTop() {
  const button = document.getElementById('backToTop');
  if (!button) return;

  const onScroll = () => {
    button.classList.toggle('is-visible', window.scrollY > 560);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  button.addEventListener('click', () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-footer-top]')) return;
    event.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
}
