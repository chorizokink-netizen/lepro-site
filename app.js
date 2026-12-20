'use strict';
(() => {
  const menu = document.querySelector('.menu-toggle');
  const panel = document.querySelector('.mobile-nav');
  function toggle(open) {
    if (!menu || !panel) return;
    panel.hidden = !open;
    menu.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  menu?.addEventListener('click', () => toggle(true));
  panel?.querySelector('.menu-close')?.addEventListener('click', () => toggle(false));
  panel?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => toggle(false)));
  window.addEventListener('keydown', event => { if (event.key === 'Escape') toggle(false); });
  const mainPhoto = document.getElementById('product-main-image');
  document.querySelectorAll('.thumb').forEach(button => {
    button.addEventListener('click', () => {
      if (!mainPhoto) return;
      mainPhoto.src = button.dataset.src || mainPhoto.src;
      mainPhoto.alt = button.dataset.alt || mainPhoto.alt;
      document.querySelectorAll('.thumb').forEach(item => {
        item.classList.toggle('active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
    });
  });
})();
