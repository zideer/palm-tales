const stroke =
  'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';

export const logoMark = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
  <rect width="64" height="64" rx="16" fill="#FFF9F0"/>
  <circle cx="32" cy="32" r="23" fill="#F4E9D8"/>
  <path d="M32 44c0-10 0-16 0-19" stroke="#8D735D" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  <path d="M32 30c-8-1-13-5-14-11 7-1 13 3 14 11Z" fill="#829A78"/>
  <path d="M32 26c7-1 12-5 13-10-6-1-12 3-13 10Z" fill="#B8C7A7"/>
  <path d="M40.5 32.5l1.6 3.6 3.9.4-2.9 2.7.8 3.8-3.4-1.9-3.4 1.9.8-3.8-2.9-2.7 3.9-.4 1.6-3.6Z" fill="#F4DFA8"/>
  <circle cx="23" cy="41" r="1.7" fill="#E8A08D"/>
</svg>`;

export const icons = {
  search: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><circle cx="11" cy="11" r="6.4"/><path d="m16 16 4.6 4.6"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M12 20.2S4.6 15.6 4.6 10.5A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.4 2.5c0 5.1-7.4 9.7-7.4 9.7Z"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 7.6v4.9l3.1 1.9"/></svg>`,
  book: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M4 5.7A2.7 2.7 0 0 1 6.7 3H20v15.6H6.7A2.7 2.7 0 0 0 4 21.3Z"/><path d="M4 18.6A2.7 2.7 0 0 1 6.7 16H20"/><path d="M8 7.2h7.5M8 10.4h5.5"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M4.5 12h15"/><path d="m14 6.5 5.5 5.5L14 17.5"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M19.5 12h-15"/><path d="M10 6.5 4.5 12l5.5 5.5"/></svg>`,
  arrowUp: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M12 19.5v-15"/><path d="M6.5 10 12 4.5 17.5 10"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.4 14.4 8.5l5.6.8-4 3.9.9 5.6-4.9-2.6-4.9 2.6.9-5.6-4-3.9 5.6-.8Z"/></svg>`,
  starLine: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M12 3.6 14.3 8.4l5.3.8-3.8 3.7.9 5.3-4.7-2.5-4.7 2.5.9-5.3-3.8-3.7 5.3-.8Z"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M12 3.2c.7 4.6 3 6.9 7.6 7.6-4.6.7-6.9 3-7.6 7.6-.7-4.6-3-6.9-7.6-7.6 4.6-.7 6.9-3 7.6-7.6Z"/><path d="M18.6 16.4c.3 1.6 1 2.4 2.6 2.6-1.6.3-2.4 1-2.6 2.6-.3-1.6-1-2.4-2.6-2.6 1.6-.2 2.3-1 2.6-2.6Z"/></svg>`,
  leaf: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M4.8 19.2C4.8 10.4 11.2 4.6 20 4c.4 8.6-5.4 15.2-14.2 15.2Z"/><path d="M5.4 18.6c3.4-4.6 7-7.4 11.4-9.2"/></svg>`,
  cloud: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M7 18.5h10.3a3.7 3.7 0 0 0 .5-7.4A5.6 5.6 0 0 0 7.3 9 4.8 4.8 0 0 0 7 18.5Z"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.3M12 18.9v2.3M2.8 12h2.3M18.9 12h2.3M5.5 5.5l1.6 1.6M16.9 16.9l1.6 1.6M18.5 5.5l-1.6 1.6M7.1 16.9l-1.6 1.6"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.4 8.4 0 1 0 10.2 10.2Z"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M4 6.6A2.6 2.6 0 0 1 6.6 4h10.8A2.6 2.6 0 0 1 20 6.6v6.8a2.6 2.6 0 0 1-2.6 2.6H9.2L4 20Z"/><path d="M8 8.8h8M8 12h5"/></svg>`,
  smile: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><circle cx="12" cy="12" r="8.4"/><path d="M8.3 14.2a4.4 4.4 0 0 0 7.4 0"/><path d="M9.2 9.4h.01M14.8 9.4h.01" stroke-width="2.4"/></svg>`,
  feather: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M19.8 4.2C14 4.2 8 7.6 6.6 13.9c-.4 1.9.4 4 .4 4l-3 3"/><path d="M7 17c4.7.3 9.3-2.4 10.8-7.2"/><path d="M10.4 13.6h4.2"/></svg>`,
  quote: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.6 5.4c-3.5 1.7-5.4 4.5-5.4 8.4v4.8h5.9v-6H7.2c.2-2.2 1.4-3.8 3.6-4.8Zm10 0c-3.5 1.7-5.4 4.5-5.4 8.4v4.8h5.9v-6h-2.9c.2-2.2 1.4-3.8 3.6-4.8Z"/></svg>`,
  question: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M4 5.8A1.8 1.8 0 0 1 5.8 4h12.4A1.8 1.8 0 0 1 20 5.8v9.4a1.8 1.8 0 0 1-1.8 1.8H9.6L5 20.5v-3.5H5.8"/><path d="M9.6 9.2a2 2 0 1 1 3.5 1.3c-.7.8-1.1 1.1-1.1 2.1"/><path d="M12 15.1h.01" stroke-width="2.2"/></svg>`,
  shuffle: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M3.5 6.5h3.1c1.4 0 2.2.7 3.1 2l4.6 7c.9 1.3 1.7 2 3.1 2h3.1"/><path d="M3.5 17.5h3.1c1.4 0 2.2-.7 3.1-2l.7-1.1"/><path d="M14 9.5l.4-.6c.9-1.3 1.7-2 3.1-2h3.1"/><path d="m17.5 4 3 2.5-3 2.5M17.5 13.5l3 2.5-3 2.5"/></svg>`,
  close: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>`,
  home: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="m4 11 8-7 8 7"/><path d="M6 9.8V20h12V9.8"/><path d="M10 20v-5.6h4V20"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2a9.9 9.9 0 0 0-3.1 19.3c.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 0 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.4-1.1.7-1.3-2.2-.3-4.6-1.1-4.6-5A3.9 3.9 0 0 1 6.9 7.7a3.6 3.6 0 0 1 .1-2.7s.8-.3 2.8 1a9.6 9.6 0 0 1 5.1 0c1.9-1.3 2.8-1 2.8-1a3.6 3.6 0 0 1 .1 2.7 3.9 3.9 0 0 1 1 2.7c0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.9 9.9 0 0 0 12 2.2Z"/></svg>`,
  heartSmall: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true"><path d="M12 20.2S4.6 15.6 4.6 10.5A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.4 2.5c0 5.1-7.4 9.7-7.4 9.7Z"/></svg>`
};

export function icon(name, className = '') {
  const svg = icons[name] || '';
  return svg.replace('<svg ', `<svg ${className ? `class="${className}" ` : ''}`);
}
