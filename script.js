(() => {

  const translations = { ru: {"nav.news":"Новости","nav.devlogs":"Девлоги","nav.games":"Наши игры","nav.hello":"Связаться","hero.lead":"Мы — <strong>PIXFOX - Studio</strong>, молодая независимая игровая студия. Мы придумываем интересные идеи, создаём самобытные миры и впечатления, которые хочется запомнить.","hero.explore":"О студии","hero.contact":"Связаться с нами","hero.detail":"Создаём самостоятельно. Продумываем каждую деталь.","about.title":"Небольшая студия<br>с <em>большими идеями.</em>","about.intro":"Большому воображению не нужна большая команда.","about.p1":"PIXFOX - Studio — молодая независимая студия разработки игр. Мы только начинаем свой путь, исследуем новые идеи и создаём основу для будущей коллекции игр с характером, атмосферой и игровым настроением.","about.p2":"Мы верим, что в хороших играх всегда есть что-то особенное: мир, в который хочется вернуться, любимая механика или маленький момент, который невозможно забыть.","vision.title":"Для <em>любознательных игроков.</em>","vision.lead":"Мы хотим, чтобы наши игры запоминались ощущениями, а не только внешним видом.","vision.f1t":"Оригинальные идеи","vision.f1":"Экспериментируем с интересными концепциями и механиками, а не следуем готовым шаблонам.","vision.f2t":"Самобытные миры","vision.f2":"Создаём окружение со своим настроением, характером и историями, которые интересно открывать.","vision.f3t":"Удовольствие игрока","vision.f3":"Уделяем внимание приятному взаимодействию и мелочам, которые делают игру особенной.","news.title":"Новости<br><em>PIXFOX.</em>","news.lead":"Анонсы, релизы и важные события из жизни студии.","devlogs.title":"Создаём в<br><em>мастерской.</em>","devlogs.lead":"Дневники разработки, скриншоты процесса и истории создания наших игр.","games.title":"Наши игры<br><em>и эксперименты.</em>","games.lead":"Знакомьтесь с играми, которые мы создаём, и следите за их развитием.","contact.title":"Есть идея?<br><em>Напишите нам.</em>","contact.text":"Деловые предложения, сотрудничество или просто привет — мы открыты к общению.","footer.tagline":"Маленькая лиса. Большое воображение.","footer.privacy":"Конфиденциальность сайта","footer.gamePrivacy":"Конфиденциальность Small Life"} };
  let currentLang = localStorage.getItem('pixfox-lang') || ((navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en');
  const applyLanguage = lang => {
    currentLang = lang === 'ru' ? 'ru' : 'en';
    localStorage.setItem('pixfox-lang', currentLang);
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(node => { const v=translations.ru[node.dataset.i18n]; if(currentLang==='ru' && v) node.textContent=v; else if(node.dataset.original) node.textContent=node.dataset.original; else node.dataset.original=node.textContent; });
    document.querySelectorAll('[data-i18n-html]').forEach(node => { if(!node.dataset.original) node.dataset.original=node.innerHTML; node.innerHTML=currentLang==='ru'?(translations.ru[node.dataset.i18nHtml]||node.dataset.original):node.dataset.original; });
    document.querySelectorAll('.lang-switch').forEach(b=>{b.textContent=currentLang==='ru'?'EN':'RU';b.setAttribute('aria-label',currentLang==='ru'?'Switch to English':'Переключить на русский');});
    document.title=currentLang==='ru'?'PIXFOX - Studio | Независимая игровая студия':'PIXFOX - Studio | Independent Game Studio';
  };
  document.querySelectorAll('.lang-switch').forEach(b=>b.addEventListener('click',()=>{localStorage.setItem('pixfox-lang',currentLang==='ru'?'en':'ru');location.reload();}));
  applyLanguage(currentLang);

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('reveal-ready');
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px 55px 0px' });
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
  }

  const safeUrl = value => {
    try { const url = new URL(value, location.origin); return url.protocol === 'https:' ? url.href : ''; }
    catch { return ''; }
  };
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const load = async path => {
    try {
      const response = await fetch(path, { cache: 'no-store' });
      if (!response.ok) return [];
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  };
  const dateLabel = value => {
    if (!value) return '';
    const date = new Date(value + (String(value).length === 10 ? 'T12:00:00' : ''));
    return Number.isNaN(date.getTime()) ? String(value) : new Intl.DateTimeFormat(currentLang==='ru'?'ru-RU':'en', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
  };
  const addImage = (container, value, className, alt) => {
    const src = safeUrl(value);
    if (!src) return false;
    const img = make('img', className); img.src = src; img.alt = alt || ''; img.loading = 'lazy';
    container.append(img); return true;
  };

  load('data/news.json').then(posts => {
    const list = document.getElementById('news-list');
    if (!list || !posts.length) return;
    list.replaceChildren();
    posts.filter(post => post.status !== 'draft').sort((a,b) => String(b.date || '').localeCompare(String(a.date || ''))).forEach(post => {
      const card = make('article', 'cms-news-card');
      if (!addImage(card, post.image, 'cms-news-image', post.title)) card.append(make('div', 'cms-news-placeholder', '✳'));
      const copy = make('div', 'cms-news-copy');
      copy.append(make('div', 'cms-news-meta', dateLabel(post.date)));
      copy.append(make('h3', '', (currentLang==='ru'?(post.ruTitle||post.title):post.title) || 'Studio update'));
      copy.append(make('p', '', (currentLang==='ru'?(post.ruExcerpt||post.excerpt):post.excerpt) || ''));
      if (post.body) {
        const details = make('details', 'cms-news-full');
        details.append(make('summary', '', currentLang==='ru'?'Читать полностью':'Read full story'), make('p', '', (currentLang==='ru'?(post.ruBody||post.body):post.body)));
        copy.append(details);
      }
      card.append(copy); list.append(card);
    });
  });

  load('data/devlogs.json').then(posts => {
    const list = document.getElementById('devlogs-list');
    if (!list || !posts.length) return;
    list.replaceChildren();
    posts.filter(post => post.status !== 'draft').sort((a,b) => String(b.date || '').localeCompare(String(a.date || ''))).forEach(post => {
      const card = make('article', 'cms-devlog-card');
      const visual = make('div', 'cms-devlog-visual');
      if (!addImage(visual, post.image, 'cms-devlog-image', post.title)) visual.append(make('span', 'cms-devlog-symbol', '✦'));
      const copy = make('div', 'cms-devlog-copy');
      copy.append(make('div', 'cms-news-meta', dateLabel(post.date)));
      copy.append(make('h3', '', post.title || 'Development diary'));
      copy.append(make('p', '', post.excerpt || ''));
      if (post.body) {
        const details = make('details', 'cms-news-full');
        details.append(make('summary', '', currentLang==='ru'?'Читать девлог':'Read devlog'), make('p', '', post.body));
        copy.append(details);
      }
      card.append(visual, copy); list.append(card);
    });
  });

  load('data/games.json').then(games => {
    const list = document.getElementById('games-list');
    if (!list || !games.length) return;
    list.replaceChildren();
    games.filter(game => game.status !== 'hidden').forEach(game => {
      const card = make('article', 'cms-game-card');
      const copy = make('div', 'cms-game-copy');
      const label = make('div', 'project-label');
      label.append(make('span', 'online-dot'), document.createTextNode(((currentLang==='ru'?(game.ruStatus||game.status):(game.status)) || 'PIXFOX GAME').toUpperCase()));
      copy.append(label, make('h3', '', game.title || 'Untitled game'), make('p', '', (currentLang==='ru'?(game.ruDescription||game.description):game.description) || ''));
      if (game.platform) copy.append(make('div', 'cms-game-platform', (currentLang==='ru'?(game.ruPlatform||game.platform):game.platform)));
      const link = safeUrl(game.storeUrl || game.url);
      if (link) {
        const anchor = make('a', 'cms-game-link', (currentLang==='ru'?'Подробнее об игре ↗':'Discover game ↗'));
        anchor.href = link; anchor.target = '_blank'; anchor.rel = 'noopener noreferrer'; copy.append(anchor);
      }
      const visual = make('div', 'cms-game-visual');
      if (!addImage(visual, game.image, 'cms-game-image', game.title)) visual.append(make('span', 'cms-game-symbol', '✦'));
      card.append(copy, visual); list.append(card);
    });
  });
})();
