let hideTimer = null;

export function toastHtml() {
  return '<div class="toast-wrap" id="toastWrap" aria-live="polite" aria-atomic="true"></div>';
}

export function showToast(message) {
  const wrap = document.getElementById('toastWrap');
  if (!wrap) return;
  wrap.innerHTML = '';
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  wrap.appendChild(toast);

  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => {
    toast.classList.add('is-out');
    window.setTimeout(() => toast.remove(), 340);
  }, 2200);
}
