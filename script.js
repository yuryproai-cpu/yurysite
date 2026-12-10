'use strict';

(function () {

  function initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.work-card');
    if (!buttons.length || !cards.length) return;

    const applyFilter = (filter) => {
      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('hidden', !show);
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        applyFilter(btn.dataset.filter);
      });
    });
  }

  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window) || prefersReduced) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => io.observe(el));
  }

  function initYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  // FAQ Аккордеон
  function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
      const btn = item.querySelector('.faq-question');
      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Закрыть все остальные
        items.forEach(i => i.classList.remove('active'));
        // Открыть текущий, если он был закрыт
        if (!isActive) {
          item.classList.add('active');
        }
      });
    });
  }

  // Форма заявки (без бэкенда)
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value.trim();
      const service = document.getElementById('service').value;
      const budget = document.getElementById('budget').value;
      const comment = document.getElementById('comment').value.trim();

      if (!name) {
        alert('Пожалуйста, введите ваше имя.');
        return;
      }

      let text = `Привет, Юрий! Меня зовут ${name}.\n\n`;
      text += `Интересует услуга: ${service}.\n`;
      text += `Бюджет: ${budget}.\n`;
      if (comment) {
        text += `Комментарий: ${comment}\n`;
      }
      text += `\nСвяжитесь со мной, пожалуйста.`;

      const tgUrl = `https://t.me/Yury_yurlov?text=${encodeURIComponent(text)}`;
      window.open(tgUrl, '_blank');
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initFilters();
    initReveal();
    initYear();
    initFAQ();
    initContactForm();
  });

})();