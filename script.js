(function () {
  'use strict';

  var CONTACT_TELEGRAM = 'Yury_yurlov';

  var CARS = [
    {
      id: 'od-h1',
      name: 'OD-H1',
      cat: 'hybrid',
      tagline: 'Гибридный кроссовер',
      image: 'assets/images/od-h1-hybrid-suv.webp',
      badge: 'Demo',
      specs: ['Гибридная трансмиссия', 'Компоновка показана как UX-пример'],
      monthlyLabel: 'Платёж уточняется'
    },
    {
      id: 'od-e1',
      name: 'OD-E1',
      cat: 'ev',
      tagline: 'Городской электромобиль',
      image: 'assets/images/od-e1-city-ev.webp',
      badge: 'Demo',
      specs: ['Электрическая городская платформа', 'Диапазон уточняется в демо-конфигураторе'],
      monthlyLabel: 'Платёж уточняется'
    },
    {
      id: 'od-x1',
      name: 'OD-X1',
      cat: 'suv',
      tagline: 'Семейный SUV',
      image: 'assets/images/od-x1-family-suv.webp',
      badge: 'Demo',
      specs: ['Просторный салон класса демо-SUV'],
      monthlyLabel: 'Платёж уточняется'
    },
    {
      id: 'od-s1',
      name: 'OD-S1',
      cat: 'sedan',
      tagline: 'Городской седан',
      image: 'assets/images/od-s1-sedan.webp',
      badge: 'Demo',
      specs: ['Компактный кузов для города'],
      monthlyLabel: 'Платёж уточняется'
    },
    {
      id: 'od-x2',
      name: 'OD-X2',
      cat: 'suv',
      tagline: 'Компактный кроссовер',
      image: 'assets/images/od-x2-compact-suv.webp',
      badge: 'Demo',
      specs: ['Городской формат'],
      monthlyLabel: 'Платёж уточняется'
    },
    {
      id: 'od-x3',
      name: 'OD-X3',
      cat: 'suv',
      tagline: 'Универсальный кроссовер',
      image: 'assets/images/od-x3-crossover.webp',
      badge: 'Demo',
      specs: ['Универсальный формат'],
      monthlyLabel: 'Платёж уточняется'
    },
    {
      id: 'od-h2',
      name: 'OD-H2',
      cat: 'hybrid',
      tagline: 'Гибридный лифтбек',
      image: 'assets/images/od-h2-hybrid-liftback.webp',
      badge: 'Demo',
      specs: ['Гибридная трансмиссия'],
      monthlyLabel: 'Платёж уточняется'
    },
    {
      id: 'od-x4',
      name: 'OD-X4',
      cat: 'suv',
      tagline: 'Городской кроссовер',
      image: 'assets/images/od-x4-urban-crossover.webp',
      badge: 'Demo',
      specs: ['Компактный кроссовер'],
      monthlyLabel: 'Платёж уточняется'
    },
    {
      id: 'od-p1',
      name: 'OD-P1',
      cat: 'pickup',
      tagline: 'Демонстрационный пикап',
      image: 'assets/images/od-p1-pickup.webp',
      badge: 'Demo',
      specs: ['Грузовой отсек показан схематически'],
      monthlyLabel: 'Платёж уточняется'
    },
    {
      id: 'od-c1',
      name: 'OD-C1',
      cat: 'commercial',
      tagline: 'Городской фургон',
      image: 'assets/images/od-c1-cargo-van.webp',
      badge: 'Demo',
      specs: ['Коммерческий транспорт'],
      monthlyLabel: 'Платёж уточняется'
    }
  ];

  var FINANCE = [
    {
      title: 'Кредит',
      icon: 'icon-credit',
      rate: 'Условная ставка',
      term: 'Срок до 10 лет',
      note: 'Демонстрация интерфейса',
      service: 'Кредит или лизинг'
    },
    {
      title: 'Лизинг',
      icon: 'icon-leasing',
      rate: 'Условная ставка',
      term: 'Срок от 3 до 7 лет',
      note: 'Для физлиц и ИП',
      service: 'Кредит или лизинг'
    },
    {
      title: 'Минимальный платёж',
      icon: 'icon-key',
      rate: 'Расчёт по модели',
      term: 'Индивидуально',
      note: 'Пример расчёта',
      service: 'Кредит или лизинг'
    },
    {
      title: 'Трейд-ин',
      icon: 'icon-tradein',
      rate: 'Оценка',
      term: 'По запросу',
      note: 'Оценка автомобиля',
      service: 'Трейд-ин'
    }
  ];

  var DEALERS = [
    { city: 'Демо-город 1', address: 'ул. Примерная, 1', phone: '+375 (XX) XXX-XX-XX' },
    { city: 'Демо-город 2', address: 'пр-т Тестовый, 2', phone: '+375 (XX) XXX-XX-XX' },
    { city: 'Демо-город 3', address: 'ул. Учебная, 3', phone: '+375 (XX) XXX-XX-XX' }
  ];

  var NEWS = [
    { date: 'Дата', title: 'Новость будет подставлена владельцем', text: 'Демонстрационный текст новости.', image: 'assets/images/news-placeholder-4x5.webp' },
    { date: 'Дата', title: 'Новость будет подставлена владельцем', text: 'Демонстрационный текст новости.', image: 'assets/images/news-placeholder-4x5.webp' },
    { date: 'Дата', title: 'Новость будет подставлена владельцем', text: 'Демонстрационный текст новости.', image: 'assets/images/news-placeholder-4x5.webp' }
  ];

  var FAQS = [
    { q: 'Это действующий автосалон?', a: 'Нет, это учебный UX-кейс для портфолио. Все данные вымышлены.' },
    { q: 'Можно ли купить автомобиль?', a: 'Нет, проект не осуществляет коммерческую деятельность.' },
    { q: 'Откуда взяты цены и характеристики?', a: 'Цифры и спецификации являются условными для демонстрации.' },
    { q: 'Как работает форма?', a: 'Вы можете заполнить её, чтобы протестировать логику валидации и копирования заявки.' },
    { q: 'Это реальный автомобильный бренд?', a: 'Нет, Orbita Drive Concept — вымышленное имя.' },
    { q: 'Кто автор проекта?', a: 'Проект создан в рамках портфолио веб-разработки.' },
    { q: 'Можно ли использовать этот код?', a: 'Шаблон создан для демонстрации навыков вёрстки и JS.' },
    { q: 'Где найти контакты?', a: 'В подвале сайта указаны демонстрационные данные.' }
  ];

  function renderCars() {
    var grid = document.getElementById('modelsGrid');
    if (!grid) return;
    grid.innerHTML = CARS.map(function (car) {
      var altText = 'Orbita Drive ' + car.name + ' - ' + car.tagline;
      return '<article class="model-card" data-cat="' + car.cat + '">' +
        '<div class="model-media"><img src="' + car.image + '" alt="' + altText + '" loading="lazy"></div>' +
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
      return '<article class="dealer-card">' +
        '<h3>' + d.city + '</h3>' +
        '<p>' + d.address + '</p>' +
        '<p>' + d.phone + '</p>' +
        '</article>';
    }).join('');
  }

  function renderNews() {
    var grid = document.getElementById('newsGrid');
    if (!grid) return;
    grid.innerHTML = NEWS.map(function (n) {
      return '<article class="news-card">' +
        '<div class="news-media"><img src="' + n.image + '" alt="Демонстрационное превью новости" loading="lazy"></div>' +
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
    var channel = (document.getElementById('channel') || {}).value || '';
    var comment = ((document.getElementById('comment') || {}).value || '').trim() || '—';
    return 'Здравствуйте!\n' +
      'Имя: ' + name.trim() + '\n' +
      'Телефон: ' + phone.trim() + '\n' +
      'Модель: ' + model + '\n' +
      'Локация: ' + (center || 'Любая удобная') + '\n' +
      'Тема: ' + topic + '\n' +
      'Канал: ' + channel + '\n' +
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