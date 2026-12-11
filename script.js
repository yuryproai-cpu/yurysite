(function () {
  'use strict';

  var CONTACT_TELEGRAM = 'PLACEHOLDER_TELEGRAM';

  var CARS = [
    {
      id: 'forthing-x5-evo',
      name: 'Forthing X5 EVO',
      cat: 'hybrid',
      tagline: 'Последовательный гибрид белорусского производства',
      image: 'assets/press/forthing-x5-evo.png',
      badge: '1150 км CLTC',
      specs: ['163 л.с.', 'Батарея 31,94 кВт·ч', 'Задний привод', 'Экстендер'],
      monthlyLabel: 'Платёж уточняйте у менеджера'
    },
    {
      id: 'box-my-2027',
      name: 'BOX MY 2027',
      cat: 'ev',
      tagline: 'Городской электромобиль',
      image: 'assets/press/box-my-2027.png',
      badge: 'EV',
      specs: ['Комплектации уточняются у владельца'],
      monthlyLabel: 'Платёж требует подтверждения'
    },
    {
      id: 'vigo',
      name: 'VIGO',
      cat: 'suv',
      tagline: 'Городской кроссовер',
      image: 'assets/press/vigo.jpg',
      badge: 'SUV',
      specs: ['Комплектации уточняются у владельца'],
      monthlyLabel: 'Платёж требует подтверждения'
    },
    {
      id: 'shine',
      name: 'Shine',
      cat: 'sedan',
      tagline: 'Легковой седан',
      image: 'assets/press/shine.png',
      badge: 'Sedan',
      specs: ['Комплектации уточняются у владельца'],
      monthlyLabel: 'Уточняйте у менеджера'
    },
    {
      id: 'shine-gs',
      name: 'Shine GS',
      cat: 'suv',
      tagline: 'Кроссовер',
      image: 'assets/press/shine-gs.png',
      badge: 'SUV',
      specs: ['Комплектации уточняются у владельца'],
      monthlyLabel: 'Уточняйте у менеджера'
    },
    {
      id: 'mage',
      name: 'Mage',
      cat: 'suv',
      tagline: 'Кроссовер',
      image: 'assets/press/mage.png',
      badge: 'SUV',
      specs: ['Комплектации уточняются у владельца'],
      monthlyLabel: 'Уточняйте у менеджера'
    },
    {
      id: 'forthing-s7-evo',
      name: 'Forthing S7 EVO',
      cat: 'hybrid',
      tagline: 'Лифтбек E-класса',
      image: 'assets/press/forthing-s7-evo.jpg',
      badge: 'Hybrid',
      specs: ['Расход 11,9 кВт·ч по данным сайта'],
      monthlyLabel: 'Уточняйте у менеджера'
    },
    {
      id: 'forthing-t5-evo',
      name: 'Forthing T5 EVO',
      cat: 'suv',
      tagline: 'Кроссовер',
      image: 'assets/press/forthing-t5-evo.png',
      badge: 'SUV',
      specs: ['Ставка по акции уточняется'],
      monthlyLabel: 'Уточняйте у менеджера'
    },
    {
      id: 'z9',
      name: 'Z9',
      cat: 'pickup',
      tagline: 'Рамный пикап',
      image: 'assets/press/z9.jpg',
      badge: 'Pickup',
      specs: ['Льготная ставка на 6 лет — условия подтверждаются'],
      monthlyLabel: 'Уточняйте у менеджера'
    },
    {
      id: 'bmg-m5',
      name: 'BMG M5',
      cat: 'commercial',
      tagline: 'Микроавтобус / фургон, производство в РБ',
      image: 'assets/press/bmg-m5.png',
      badge: 'Commercial',
      specs: ['Ставка 6% — требует подтверждения владельцем'],
      monthlyLabel: 'Уточняйте у менеджера'
    }
  ];

  var FINANCE = [
    {
      title: 'Кредит физлицам в BYN',
      icon: 'icon-credit',
      rate: 'Ставка уточняется',
      term: 'Срок до 10 лет',
      note: 'Платежи в белорусских рублях',
      service: 'Кредит или лизинг'
    },
    {
      title: 'Лизинг',
      icon: 'icon-leasing',
      rate: 'Ставка уточняется',
      term: 'Срок от 3 до 7 лет',
      note: 'Для физлиц и ИП / юрлиц',
      service: 'Кредит или лизинг'
    },
    {
      title: 'Минимальный платёж по EV / гибриду',
      icon: 'icon-key',
      rate: 'Расчёт по модели',
      term: 'Индивидуально',
      note: 'Расчёт для выбранной модели',
      service: 'Кредит или лизинг'
    },
    {
      title: 'Трейд-ин',
      icon: 'icon-tradein',
      rate: 'Оценка автомобиля',
      term: 'По запросу',
      note: 'Оценка старого автомобиля',
      service: 'Трейд-ин'
    }
  ];

  var DEALERS = [
    { city: 'Минск', address: 'ул. Машиностроителей, 9', phone: '+375 17 345-14-29' },
    { city: 'Минск', address: 'Цна, ул. Юбилейная, 8 (МКАД, 51 км)', phone: '+375 (44) 591-00-00' },
    { city: 'Минск', address: 'ул. Каменногорская, 11', phone: '' },
    { city: 'Минск', address: 'ул. Свислочская, 9', phone: '' },
    { city: 'Минск', address: 'пр-т Дзержинского, 134', phone: '' },
    { city: 'Бобруйск', address: 'пр-т Георгиевский, 3', phone: '' },
    { city: 'Брест', address: 'пр-т Партизанский, 34', phone: '' },
    { city: 'Витебск', address: 'ул. Гагарина, 169', phone: '' },
    { city: 'Гомель', address: 'пр-т Космонавтов, 116', phone: '' },
    { city: 'Гродно', address: 'ул. Белуша, 61', phone: '' },
    { city: 'Могилёв', address: 'пр-т Шмидта, 1г', phone: '' },
    { city: 'Полоцк', address: 'ул. П. Бровки, 61', phone: '' },
    { city: 'Солигорск', address: 'ул. Кольцевая, 6', phone: '' },
    { city: 'Пинск', address: 'ул. Новоселов, 64', phone: '' }
  ];

  var NEWS = [
    { date: 'Дата уточняется', title: 'Новость будет подставлена владельцем', text: 'Текст новости будет добавлен владельцем.', image: 'assets/images/news-placeholder-1-4x5.webp' },
    { date: 'Дата уточняется', title: 'Новость будет подставлена владельцем', text: 'Текст новости будет добавлен владельцем.', image: 'assets/images/news-placeholder-2-4x5.webp' },
    { date: 'Дата уточняется', title: 'Новость будет подставлена владельцем', text: 'Текст новости будет добавлен владельцем.', image: 'assets/images/news-placeholder-3-4x5.webp' }
  ];

  var FAQS = [
    { q: 'Какие документы нужны для кредита физлицу?', a: 'Менеджер пришлёт актуальные условия и список документов.' },
    { q: 'Можно ли купить автомобиль в лизинг на ИП или юрлицо?', a: 'Менеджер пришлёт актуальные условия лизинга.' },
    { q: 'Как проходит тест-драйв и нужно ли записываться заранее?', a: 'Запись через форму заявки; менеджер согласует время и место.' },
    { q: 'Доступен ли трейд-ин старого автомобиля?', a: 'Оценка выполняется индивидуально; условия подтверждает менеджер.' },
    { q: 'Какая гарантия на гибрид и электромобиль?', a: 'Актуальные условия гарантии пришлёт менеджер.' },
    { q: 'Обслуживаете ли вы автомобиль в регионе после покупки?', a: 'Список сервисных центров и условия обслуживания подтверждает менеджер.' },
    { q: 'Как быстро привозят автомобиль под заказ?', a: 'Сроки уточняются у менеджера по конкретной модели и комплектации.' },
    { q: 'Можно ли получить расчёт платежа без визита в салон?', a: 'Да, оставьте заявку — менеджер подготовит расчёт и свяжется удобным каналом.' }
  ];

  function renderCars() {
    var grid = document.getElementById('modelsGrid');
    if (!grid) return;
    grid.innerHTML = CARS.map(function (car) {
      return '<article class="model-card" data-cat="' + car.cat + '">' +
        '<div class="model-media"><img src="' + car.image + '" alt="' + car.name + '" loading="lazy"></div>' +
        '<span class="badge">' + car.badge + '</span>' +
        '<h3>' + car.name + '</h3>' +
        '<p class="tagline">' + car.tagline + '</p>' +
        '<p class="monthly">' + car.monthlyLabel + '</p>' +
        '<div class="card-actions">' +
          '<button class="btn btn-ghost btn-small" type="button" data-specs-toggle aria-expanded="false">Характеристики</button>' +
          '<button class="btn btn-primary btn-small" type="button" data-model-id="' + car.id + '">Заявка на модель</button>' +
        '</div>' +
        '<div class="specs-block" hidden><ul class="specs">' +
          car.specs.map(function (s) { return '<li>' + s + '</li>'; }).join('') +
        '</ul></div>' +
        '</article>';
    }).join('');
    grid.querySelectorAll('img').forEach(function (img) {
      img.addEventListener('error', function () { img.hidden = true; });
    });
  }

  function renderFinance() {
    var grid = document.getElementById('financeGrid');
    if (!grid) return;
    grid.innerHTML = FINANCE.map(function (item) {
      return '<article class="finance-card">' +
        '<svg class="finance-icon" aria-hidden="true"><use href="#' + item.icon + '"/></svg>' +
        '<h3>' + item.title + '</h3>' +
        '<div class="finance-rate">' + item.rate + '</div>' +
        '<div class="finance-term">' + item.term + '</div>' +
        '<p class="finance-note">' + item.note + '</p>' +
        '<button class="btn btn-primary btn-small" type="button" data-service="' + item.service + '">Рассчитать предложение</button>' +
        '</article>';
    }).join('');
  }

  function renderDealers() {
    var grid = document.getElementById('dealersGrid');
    if (!grid) return;
    grid.innerHTML = DEALERS.map(function (d) {
      var mapUrl = 'https://yandex.ru/maps/?text=' + encodeURIComponent(d.city + ', ' + d.address);
      var phoneLine = d.phone
        ? '<p><a href="tel:' + d.phone.replace(/[^\d+]/g, '') + '">' + d.phone + '</a></p>'
        : '<p>Телефон уточняется</p>';
      return '<article class="dealer-card">' +
        '<h3>' + d.city + '</h3>' +
        '<p>' + d.address + '</p>' +
        phoneLine +
        '<a class="route" href="' + mapUrl + '" target="_blank" rel="noopener">' +
          '<svg aria-hidden="true"><use href="#icon-map"/></svg>Маршрут' +
        '</a>' +
        '</article>';
    }).join('');
  }

  function renderNews() {
    var grid = document.getElementById('newsGrid');
    if (!grid) return;
    grid.innerHTML = NEWS.map(function (n) {
      return '<article class="news-card">' +
        '<div class="news-media"><img src="' + n.image + '" alt="" loading="lazy"></div>' +
        '<time>' + n.date + '</time>' +
        '<h3>' + n.title + '</h3>' +
        '<p>' + n.text + '</p>' +
        '</article>';
    }).join('');
    grid.querySelectorAll('.news-media img').forEach(function (img) {
      img.addEventListener('error', function () { img.hidden = true; });
    });
  }

  function renderFaqs() {
    var list = document.getElementById('faqList');
    if (!list) return;
    list.innerHTML = FAQS.map(function (item) {
      return '<div class="faq-item">' +
        '<button class="faq-question" type="button" aria-expanded="false">' + item.q + '</button>' +
        '<div class="faq-answer" hidden><p>' + item.a + '</p></div>' +
        '</div>';
    }).join('');
  }

  function initFilters() {
    var pills = document.querySelectorAll('.filter-pill');
    var grid = document.getElementById('modelsGrid');
    if (!pills.length || !grid) return;
    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pills.forEach(function (p) { p.classList.remove('active'); });
        pill.classList.add('active');
        var filter = pill.dataset.filter;
        grid.querySelectorAll('.model-card').forEach(function (card) {
          card.hidden = !(filter === 'all' || card.dataset.cat === filter);
        });
      });
    });
  }

  function initChipsPrefill() {
    document.addEventListener('click', function (e) {
      var specsBtn = e.target.closest('[data-specs-toggle]');
      if (specsBtn) {
        var card = specsBtn.closest('.model-card');
        var block = card && card.querySelector('.specs-block');
        if (block) {
          var expanded = specsBtn.getAttribute('aria-expanded') === 'true';
          specsBtn.setAttribute('aria-expanded', String(!expanded));
          block.hidden = expanded;
        }
        return;
      }

      var serviceBtn = e.target.closest('[data-service]');
      if (serviceBtn) {
        var topicSelect = document.getElementById('topic');
        var topic = serviceBtn.dataset.service;
        if (topicSelect) {
          Array.from(topicSelect.options).forEach(function (opt) {
            if (opt.value === topic || opt.textContent === topic) topicSelect.value = opt.value;
          });
        }
        var contacts = document.getElementById('contacts');
        if (contacts) contacts.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      var modelBtn = e.target.closest('[data-model-id]');
      if (modelBtn) {
        var car = CARS.find(function (c) { return c.id === modelBtn.dataset.modelId; });
        var modelSelect = document.getElementById('model');
        if (car && modelSelect) modelSelect.value = car.name;
        var contacts2 = document.getElementById('contacts');
        if (contacts2) contacts2.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  function initFaq() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      var answer = item.querySelector('.faq-answer');
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        items.forEach(function (other) {
          other.classList.remove('open');
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-answer').hidden = true;
        });
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
          answer.hidden = false;
        }
      });
    });
    if (items[0]) {
      items[0].classList.add('open');
      items[0].querySelector('.faq-question').setAttribute('aria-expanded', 'true');
      items[0].querySelector('.faq-answer').hidden = false;
    }
  }

  function buildRequestText() {
    var name = (document.getElementById('name') || {}).value || '';
    var phone = (document.getElementById('phone') || {}).value || '';
    var model = (document.getElementById('model') || {}).value || '';
    var center = (document.getElementById('center') || {}).value || '';
    var topic = (document.getElementById('topic') || {}).value || '';
    var comment = ((document.getElementById('comment') || {}).value || '').trim() || '—';
    return 'Здравствуйте!\n' +
      'Имя: ' + name.trim() + '\n' +
      'Телефон: ' + phone.trim() + '\n' +
      'Модель: ' + model + '\n' +
      'Автоцентр: ' + (center || 'Любой удобный') + '\n' +
      'Тема: ' + topic + '\n' +
      'Комментарий: ' + comment + '\n' +
      'Прошу подобрать предложение и перезвонить в удобное время.';
  }

  function initContactForm() {
    var modelSelect = document.getElementById('model');
    var centerSelect = document.getElementById('center');
    if (modelSelect && modelSelect.options.length === 1) {
      CARS.forEach(function (car) {
        var opt = document.createElement('option');
        opt.value = car.name;
        opt.textContent = car.name;
        modelSelect.appendChild(opt);
      });
    }
    if (centerSelect && centerSelect.options.length === 1) {
      DEALERS.forEach(function (d) {
        var opt = document.createElement('option');
        opt.value = d.city + ', ' + d.address;
        opt.textContent = d.city + ', ' + d.address;
        centerSelect.appendChild(opt);
      });
    }

    var status = document.getElementById('formStatus');
    var sendBtn = document.getElementById('sendTelegram');
    var copyBtn = document.getElementById('copyRequest');

    function validate() {
      var required = ['name', 'phone', 'model', 'topic'];
      var missing = required.filter(function (id) {
        var el = document.getElementById(id);
        return !el || !el.value.trim();
      });
      var consent = document.getElementById('consent');
      if (missing.length || !consent || !consent.checked) {
        if (status) status.textContent = 'Заполните обязательные поля и подтвердите согласие.';
        return false;
      }
      if (status) status.textContent = '';
      return true;
    }

    if (sendBtn) {
      sendBtn.addEventListener('click', function () {
        if (!validate()) return;
        var text = buildRequestText();
        var url = 'https://t.me/' + CONTACT_TELEGRAM + '/?text=' + encodeURIComponent(text);
        window.open(url, '_blank', 'noopener');
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = buildRequestText();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            if (status) status.textContent = 'Текст заявки скопирован.';
          }).catch(function () {
            prompt('Скопируйте текст:', text);
          });
        } else {
          prompt('Скопируйте текст:', text);
        }
      });
    }
  }

  function initYear() {
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  }

  function initReveal() {
    var elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach(function (el) { observer.observe(el); });
  }

  function initMobileMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('mobileNav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.hidden = expanded;
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        nav.hidden = true;
      });
    });
  }

  function initHeroAdvantages() {
    document.querySelectorAll('.hero-advantage').forEach(function (el) {
      el.addEventListener('click', function () {
        var target = el.dataset.href;
        if (target) {
          var node = document.querySelector(target);
          if (node) node.scrollIntoView({ behavior: 'smooth' });
        }
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          el.click();
        }
      });
    });
  }

  renderCars();
  renderFinance();
  renderDealers();
  renderNews();
  renderFaqs();
  initFilters();
  initChipsPrefill();
  initFaq();
  initContactForm();
  initYear();
  initReveal();
  initMobileMenu();
  initHeroAdvantages();
})();