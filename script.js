'use strict';

// ==========================================
// 1. ДАННЫЕ ДЛЯ ЦЕН (Меняй цены только здесь)
// ==========================================
const PRICE_GROUPS = [
  {
    id: "graphics",
    title: "Графика",
    items: [
      { name: "Логотип «Бизнес»", price: 350, unit: "BYN", days: "3–7 дней",
        includes: ["3 концепции", "2 раунда правок", "SVG и PNG", "Тёмный и светлый варианты"] }
    ]
  },
  {
    id: "sites",
    title: "Сайты под ключ",
    items: [
      { name: "Сайт-визитка", price: 500, unit: "BYN", days: "3–5 дней",
        includes: ["Тексты под нишу", "Базовое SEO", "Форма заявок в мессенджер", "2 раунда правок", "Инструкция по правкам"] },
      { name: "Лендинг", price: 900, unit: "BYN", days: "4–7 дней",
        includes: ["Продающая структура", "Тексты и базовое SEO", "Аналитика форм", "2 раунда правок"] },
      { name: "Сайт услуг", price: 1400, unit: "BYN", days: "7–12 дней",
        includes: ["До 8 страниц", "Раздел работ", "Расширенные тексты", "3 раунда правок"] },
      { name: "Сайт на конструкторе (по желанию)", price: 400, unit: "BYN", days: "2–5 дней",
        constructor: true,
        note: "Тариф платформы оплачивает заказчик напрямую",
        includes: ["Сборка и настройка страниц", "Форма заявок", "Обучение базовым правкам"] }
    ]
  },
  {
    id: "video",
    title: "Рекламное видео",
    items: [
      { name: "Анимированный логотип", price: 90, unit: "BYN", days: "2–4 дня",
        includes: ["Логотип в движении 5–10 сек", "Музыка", "MP4, тёмный и светлый фон"] },
      { name: "Ролик 15–30 сек", price: 350, unit: "BYN", days: "3–6 дней",
        includes: ["Сценарий-скелет", "Монтаж и субтитры", "Музыка", "Горизонт и формат 9:16"] },
      { name: "Ролик 45–60 сек", price: 650, unit: "BYN", days: "6–10 дней",
        includes: ["Утверждаемая раскадровка", "Озвучка или закадровый текст", "2 раунда правок"] }
    ]
  }
];

(function () {

  // ==========================================
  // 2. РЕНДЕР КАРТОЧЕК ЦЕН ИЗ МАССИВА
  // ==========================================
  function renderPrices() {
    const container = document.getElementById('services-grid');
    if (!container) return;

    let html = '';
    
    PRICE_GROUPS.forEach(group => {
      group.items.forEach(item => {
        const isConstructor = item.constructor ? ' <span style="font-size:10px;color:#9ba3af;display:block;margin-bottom:8px;">(тариф платформы оплачивается отдельно)</span>' : '';
        
        // Формируем список "Что входит"
        const includesList = item.includes.map(inc => `<li>${inc}</li>`).join('');
        
        html += `
          <div class="service reveal">
            <h3>${item.name}</h3>
            ${isConstructor}
            <ul class="points">${includesList}</ul>
            <div class="service-meta">
              <span class="price">от ${item.price} ${item.unit}</span>
              <span class="days">Срок: ${item.days}</span>
            </div>
            <a href="https://t.me/Yury_yurlov?text=${encodeURIComponent('Здравствуйте! Интересует услуга: ' + item.name)}" target="_blank" rel="noopener" class="btn">Обсудить</a>
          </div>
        `;
      });
    });

    container.innerHTML = html;
    
    // Перезапускаем анимацию появления для новых элементов
    initReveal();
  }

  // ==========================================
  // 3. ЛОГИКА (Фильтры, FAQ, Форма)
  // ==========================================
  
  function applyFilter(filter) {
    const cards = document.querySelectorAll('.work-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Обновляем кнопки
    buttons.forEach(btn => {
      if (btn.dataset.filter === filter) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    // Обновляем карточки
    cards.forEach((card) => {
      const show = filter === 'all' || card.dataset.cat === filter;
      card.classList.toggle('hidden', !show);
    });
  }

  function initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter);
      });
    });

    // Клики по пилюлям в Hero
    const heroChips = document.querySelectorAll('.filter-chip');
    heroChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const targetFilter = chip.dataset.target;
        applyFilter(targetFilter);
        
        // Плавный скролл к работам
        document.getElementById('works').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function initHeroStats() {
    const stats = document.querySelectorAll('.hero-stat');
    const serviceSelect = document.getElementById('service');
    
    stats.forEach(stat => {
      stat.addEventListener('click', () => {
        const serviceName = stat.dataset.service;
        if (serviceSelect && serviceName) {
          // Ищем опцию с таким текстом или значением
          Array.from(serviceSelect.options).forEach(opt => {
            if (opt.value.includes(serviceName) || opt.text.includes(serviceName)) {
              serviceSelect.value = opt.value;
            }
          });
        }
        // Скролл к ценам
        document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function initReveal() {
    const items = document.querySelectorAll('.reveal:not(.in)');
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

  function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
      const btn = item.querySelector('.faq-question');
      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        items.forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    });
  }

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
    renderPrices(); // Сначала рендерим цены
    initFilters();
    initHeroStats();
    initReveal();
    initYear();
    initFAQ();
    initContactForm();
  });

})();