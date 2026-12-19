(function () {
  'use strict';

  const filters = document.querySelectorAll('.text-filter');
  const items = document.querySelectorAll('.exp-item');

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filters.forEach((f) => f.classList.remove('is-active'));
      btn.classList.add('is-active');

      items.forEach((item) => {
        const cat = item.getAttribute('data-cat');
        if (target === 'all' || cat === target) {
          item.classList.remove('is-hidden');
        } else {
          item.classList.add('is-hidden');
        }
      });
    });
  });

  const toggleBtn = document.getElementById('toggleReviewsBtn');
  const extraReviews = document.querySelectorAll('.review-item.is-extra');

  if (toggleBtn && extraReviews.length) {
    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      const nextState = !isExpanded;
      toggleBtn.setAttribute('aria-expanded', String(nextState));

      extraReviews.forEach((el) => {
        el.classList.toggle('is-collapsed', !nextState);
      });

      toggleBtn.textContent = nextState
        ? 'Mostrar menos reseñas'
        : 'Ver las 9 reseñas completas (+3)';
    });
  }

  const copyBtn = document.getElementById('copyDiscordBtn');
  const toast = document.getElementById('minimalToast');
  let timer = null;

  function notify(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (_) {
    }
    document.body.removeChild(ta);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const url = copyBtn.getAttribute('data-url') || 'https://discord.com/users/956559759295774740';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(url)
          .then(() => notify('Enlace de Discord copiado'))
          .catch(() => {
            fallbackCopy(url);
            notify('Enlace de Discord copiado');
          });
      } else {
        fallbackCopy(url);
        notify('Enlace de Discord copiado');
      }
    });
  }
})();
