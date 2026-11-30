(() => {
  const heroData = window.IMBA_ARCHIVE_HEROES || {};
  const awakening = window.IMBA_ARCHIVE_AWAKENING || {};
  const talents = window.IMBA_ARCHIVE_TALENTS || {};
  const items = window.IMBA_ARCHIVE_ITEMS || {};
  const neutralItems = items.neutral || {};
  const equipmentPools = [
    ...(neutralItems.waves || []).map((pool, index) => ({ ...pool, id: String(index + 1) })),
    ...(neutralItems.eventPools || []),
  ];
  const corrections = (window.IMBA_ARCHIVE_CORRECTIONS || []).filter(note => note.status === 'current');
  const timings = awakening.timings || [0, 10, 15];
  const attributes = { strength: 'Сила', agility: 'Ловкость', intellect: 'Интеллект', universal: 'Универсальность' };
  const heroName = hero => hero.localizedName || hero.name;
  const availableHeroes = heroData.heroes || [];
  const unavailableHeroes = window.IMBA_ARCHIVE_UNAVAILABLE_HEROES || [];
  const heroes = [...availableHeroes, ...unavailableHeroes].sort((a, b) => heroName(a).localeCompare(heroName(b), 'ru'));
  const heroById = new Map(availableHeroes.map(hero => [hero.id, hero]));
  const pages = [
    { id: 'heroes', title: 'Герои', icon: 'heroes' },
    { id: 'neutral', title: 'Нейтральные предметы', icon: 'neutral' },
    { id: 'chest', title: 'Стартовый сундук', icon: 'chest' },
  ];
  const correctionPage = { id: 'corrections', title: 'Расхождения в подсказках', icon: 'heroes' };
  const drawing = {
    heroes: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-14a3 3 0 0 1 0 6m1 2a4 4 0 0 1 3 4v2"/>',
    neutral: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9v9M4 7.5l8 4.5 8-4.5M8 5.25l8 4.5"/>',
    chest: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 12h18m-11 0v3h4v-3"/>',
    search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4.5 4.5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
  };

  function escape(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }

  function icon(name) {
    return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawing[name]}</svg>`;
  }

  function attributeIcon(attribute) {
    return `<img class="archive-attribute-icon" src="assets/attributes/${escape(attribute)}.webp" alt="" width="24" height="24" decoding="async">`;
  }

  function normalize(value) {
    return value.toLocaleLowerCase('ru').replaceAll('ё', 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  function currentRoute() {
    const [pageId, key, detail, savedStage] = location.hash.slice(1).split('/');
    if (pageId === 'heroes' && heroById.has(key)) {
      const panel = detail === 'talents' ? 'talents' : 'awakening';
      const stage = Number(panel === 'talents' ? savedStage : detail);
      return { id: 'heroes', hero: heroById.get(key), panel, stage: timings.includes(stage) ? stage : timings[0] };
    }
    if (pageId === 'neutral') {
      const pool = key === 'pools' ? equipmentPools[0] : equipmentPools.find(entry => entry.id === key);
      const stage = pool?.stages?.[Number(detail)] || pool?.stages?.[0];
      return { id: 'neutral', pool, stage };
    }
    if (pageId === correctionPage.id) return { id: correctionPage.id };
    return { id: pageId === 'chest' ? 'chest' : 'heroes' };
  }

  const main = document.querySelector('#wiki');
  main.innerHTML = `<div class="archive-layout">
    <aside class="archive-rail">
      <div class="archive-brand"><a class="wiki-brand" href="#heroes"><span class="wiki-mark" aria-hidden="true"></span><span>DOTA IMBA</span></a></div>
      <nav class="archive-sections" aria-label="Разделы вики">${pages.map(page => `<a data-page="${page.id}" href="#${page.id}">${icon(page.icon)}<span>${page.title}</span></a>`).join('')}</nav>
    </aside>
    <div class="archive-workspace">
      <header class="archive-toolbar">
        <div class="archive-location" id="archive-location"></div>
        <form class="archive-search" role="search" aria-label="Поиск героев">
          <label class="archive-search-field">${icon('search')}<input type="search" aria-label="Найти героя" placeholder="Найти героя" autocomplete="off" spellcheck="false"></label>
        </form>
      </header>
      <div class="archive-view" id="archive-view"></div>
    </div>
  </div>
  <dialog class="archive-hero-dialog" id="archive-hero-dialog" aria-labelledby="archive-hero-dialog-title">
    <form method="dialog" class="archive-dialog-controls"><button type="submit" aria-label="Закрыть карточку">${icon('close')}</button></form>
    <div class="archive-dialog-body"></div>
  </dialog>`;

  const view = document.querySelector('#archive-view');
  const heroDialog = document.querySelector('#archive-hero-dialog');
  const heroView = heroDialog.querySelector('.archive-dialog-body');
  const search = document.querySelector('.archive-search input');
  const toolbarLocation = document.querySelector('#archive-location');
  let route;
  let heroTrigger;

  function matchingHeroes() {
    const words = normalize(search.value).split(' ').filter(Boolean);
    return heroes.filter(hero => {
      const keys = normalize([heroName(hero), hero.name, hero.id, ...(hero.aliases || [])].join(' ')).split(' ');
      return words.every(word => keys.some(key => key.startsWith(word)));
    });
  }

  function showHeroRows() {
    const matches = matchingHeroes();
    const list = view.querySelector('.archive-hero-list');
    const groups = Object.entries(attributes).flatMap(([attribute, label]) => {
      const group = matches.filter(hero => hero.attribute === attribute);
      if (!group.length) return [];
      return `<section class="archive-roster-group" data-attribute="${attribute}" style="--roster-count: ${group.length}" aria-labelledby="roster-${attribute}">
        <h2 id="roster-${attribute}">${attributeIcon(attribute)}${label}</h2>
        <ul class="archive-roster-grid">${group.map(heroCard).join('')}</ul>
      </section>`;
    });
    list.innerHTML = groups.join('');
    list.classList.toggle('is-single-group', groups.length === 1);
    view.querySelector('.archive-empty').hidden = matches.length !== 0;
  }

  function heroCard(hero) {
    const available = heroById.has(hero.id);
    const name = escape(heroName(hero));
    const content = `<img class="archive-hero-thumb" src="assets/heroes/${escape(hero.id)}.webp" alt="" width="256" height="144" decoding="async"><span class="archive-hero-name">${name}</span>`;
    return available
      ? `<li><a href="#heroes/${escape(hero.id)}" class="archive-hero-card archive-hero-link" title="${name}" aria-haspopup="dialog">${content}</a></li>`
      : `<li><div class="archive-hero-card is-unavailable" role="img" title="${name} · Нет в IMBA" aria-label="${name}, нет в IMBA">${content}</div></li>`;
  }

  function heroList() {
    view.innerHTML = `<header class="archive-view-header archive-roster-header">
        <div><h1 tabindex="-1">Герои</h1><p>${availableHeroes.length} в IMBA${unavailableHeroes.length ? ` · ${unavailableHeroes.length} пока недоступны` : ''}</p></div>
        ${corrections.length ? `<a class="archive-corrections-link" href="#${correctionPage.id}">${correctionPage.title}</a>` : ''}
      </header>
      <section class="archive-hero-index" aria-label="Список героев">
        <div class="archive-hero-list"></div>
        <p class="archive-empty" role="status" hidden>Герои не найдены.</p>
      </section>`;
    showHeroRows();
  }

  function displayNumber(number) {
    return typeof number === 'number' && Number.isFinite(number) ? number.toLocaleString('ru-RU', { maximumFractionDigits: 2 }) : '—';
  }

  function correctionText(correction) {
    return `<dl class="archive-correction-compare">
      <div><dt>${correction.basis === 'tooltip' ? 'Уточнение для текущей версии' : 'В текущей версии игры'}</dt><dd>${escape(correction.actual)}</dd></div>
      <div class="archive-correction-quote"><dt>В русской подсказке</dt><dd>${escape(correction.tooltip)}</dd></div>
    </dl>`;
  }

  function correctionNote(correction) {
    return `<details class="archive-correction">
      <summary>Уточнение к подсказке</summary>
      ${correctionText(correction)}
    </details>`;
  }

  function correctionsPage() {
    const sorted = corrections.slice().sort((first, second) => (heroById.get(first.hero)?.name || first.section || '').localeCompare(heroById.get(second.hero)?.name || second.section || '')
      || (first.minute ?? 0) - (second.minute ?? 0));
    view.innerHTML = `<header class="archive-view-header">
        <h1 tabindex="-1">${correctionPage.title}</h1>
      <p>По обновлению от 27 ноября 2026.</p>
      </header>
      <div class="archive-tooltip-index">${sorted.map(correction => {
        const hero = heroById.get(correction.hero);
        const target = hero ? `heroes/${hero.id}/${correction.minute}` : correction.section;
        const location = hero ? `${heroName(hero)} · ${correction.minute} мин` : pages.find(page => page.id === correction.section)?.title || '';
        return `<article class="archive-correction-entry">
          <a class="archive-correction-location" href="#${escape(target)}">${escape(location)}</a>
          <h2>${escape(correction.title)}</h2>
          ${correctionText(correction)}
        </article>`;
      }).join('')}</div>`;
  }

  function heroStats(hero) {
    const stats = hero.stats || {};
    const values = hero.level1 || stats;
    const rows = [
      [hero.level1 ? 'Здоровье' : 'Базовое здоровье', values.health],
      [hero.level1 ? 'Мана' : 'Базовая мана', values.mana],
      [hero.level1 ? 'Броня' : 'Базовая броня', values.armor],
      [hero.level1 ? 'Урон атаки' : 'Базовый урон', Number.isFinite(values.damageMin) && Number.isFinite(values.damageMax) ? `${displayNumber(values.damageMin)}–${displayNumber(values.damageMax)}` : null],
      ['Скорость передвижения', stats.moveSpeed], ['Дальность атаки', stats.attackRange],
      ['Базовый интервал атаки', Number.isFinite(stats.attackRate) ? `${displayNumber(stats.attackRate)} с` : null],
    ];
    return `<section class="archive-stats" aria-labelledby="archive-stats-title">
      <h2 id="archive-stats-title">Статы на старте</h2>
      <p class="archive-section-hint">1-й уровень без усилений и предметов</p>
      <dl class="archive-attributes">${['strength', 'agility', 'intellect'].map(key => `<div><dt>${attributeIcon(key)}${attributes[key]}</dt><dd>${displayNumber(stats[key])}${Number.isFinite(stats[`${key}Gain`]) ? `<small>+${displayNumber(stats[`${key}Gain`])} за ур.</small>` : ''}</dd></div>`).join('')}</dl>
      <dl class="archive-stat-rows">${rows.map(([title, value]) => `<div><dt>${title}</dt><dd>${typeof value === 'string' ? escape(value) : displayNumber(value)}</dd></div>`).join('')}</dl>
    </section>`;
  }

  function updateBuffs(hero, stage) {
    const entries = awakening.heroes?.[hero.id]?.[stage] || [];
    const panel = heroView.querySelector('.archive-buff-panel');
    heroView.querySelectorAll('.archive-stage-nav a').forEach(link => {
      if (Number(link.dataset.stage) === stage) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    panel.innerHTML = entries.length ? `<ul class="archive-buff-list">${entries.map(entry => `<li>
      <img class="archive-buff-icon" src="${escape(entry.icon)}" alt="" width="40" height="40" decoding="async">
      <div><h3>${escape(entry.title)}</h3><p>${escape(entry.text)}</p>
      ${entry.codeDate ? `<small class="archive-effect-date">По коду на ${escape(entry.codeDate)}</small>` : ''}</div>
    </li>`).join('')}</ul>` : `<p class="archive-empty">На этой минуте новых усилений нет.</p>`;
  }

  function talentTree(hero) {
    const levels = talents.heroes?.[hero.id] || [];
    return `<ol class="archive-talent-tree" reversed>${levels.slice().reverse().map(({ level, options }) => `<li class="archive-talent-row">
      <span class="archive-talent-level" aria-label="Уровень ${level}">${level}</span>
      <ul>${options.map(option => `<li><strong>${escape(option.text)}</strong>${option.note ? `<p>${escape(option.note)}</p>` : ''}</li>`).join('')}</ul>
    </li>`).join('')}</ol>`;
  }

  function updateHeroPanel({ hero, stage, panel }) {
    const heroHash = `#heroes/${hero.id}`;
    heroView.querySelectorAll('[data-hero-panel]').forEach(link => {
      const linkPanel = link.dataset.heroPanel;
      link.href = linkPanel === 'talents' ? `${heroHash}/talents${stage ? `/${stage}` : ''}` : `${heroHash}/${stage}`;
      if (linkPanel === panel) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    heroView.querySelector('.archive-buffs').hidden = panel !== 'awakening';
    heroView.querySelector('.archive-talents').hidden = panel !== 'talents';
    if (panel === 'awakening') updateBuffs(hero, stage);
  }

  function showHeroDialog(heroRoute) {
    const { hero } = heroRoute;
    heroView.innerHTML = `<header class="archive-view-header archive-hero-header">
        <img src="assets/heroes/${escape(hero.id)}.webp" alt="" width="256" height="144" decoding="async">
        <div><h1 id="archive-hero-dialog-title" tabindex="-1">${escape(heroName(hero))}</h1><p>${[heroName(hero) !== hero.name && hero.name, attributes[hero.attribute]].filter(Boolean).map(escape).join(' · ')}</p></div>
      </header>
      <div class="archive-hero-page">
        <div class="archive-hero-details">
          <nav class="archive-hero-tabs" aria-label="Данные героя">
            <a id="archive-buffs-title" data-hero-panel="awakening">Пробуждение</a>
            <a id="archive-talents-title" data-hero-panel="talents">Таланты</a>
          </nav>
          <section class="archive-buffs" aria-labelledby="archive-buffs-title">
            <nav class="archive-stage-nav" aria-label="Время получения усиления">${timings.map(minute => `<a href="#heroes/${escape(hero.id)}/${minute}" data-stage="${minute}">${minute} мин</a>`).join('')}</nav>
            <div class="archive-buff-panel" aria-live="polite"></div>
          </section>
          <section class="archive-talents" aria-labelledby="archive-talents-title">
            ${talentTree(hero)}
          </section>
        </div>
        ${heroStats(hero)}
      </div>`;
    updateHeroPanel(heroRoute);
    if (!heroDialog.open) heroDialog.showModal();
    heroDialog.scrollTop = 0;
    heroView.querySelector('h1').focus({ preventScroll: true });
  }

  function itemRows(pool = [], showCorrections = false) {
    if (!pool.length) return '';
    return `<ul class="archive-item-list">${pool.map(item => {
      if (typeof item === 'string') return `<li><strong>${escape(item)}</strong></li>`;
      const cost = Number.isFinite(item.cost) ? `${displayNumber(item.cost)} золота` : '';
      const meta = [cost, item.chance].filter(Boolean).join(' · ');
      const notes = showCorrections ? corrections.filter(note => note.item === item.id) : [];
      return `<li><div class="archive-item-line">
        ${item.id ? `<img class="archive-item-icon" src="assets/items/${escape(item.id)}.webp" alt="" width="88" height="64" loading="lazy" decoding="async">` : ''}
        <div><strong>${escape(item.name || item.id)}</strong>${meta ? `<small>${escape(meta)}</small>` : ''}</div>
      </div>${!cost && item.description ? `<p>${escape(item.description)}</p>` : ''}${notes.map(note => correctionNote(note)).join('')}</li>`;
    }).join('')}</ul>`;
  }

  function itemRules(rules) {
    if (!rules.length) return '';
    return `<dl class="archive-item-rules">${rules.map(rule => `<div><dt>${escape(rule.title)}</dt><dd${rule.item ? ' class="archive-item-rule-with-icon"' : ''}>${rule.item ? `<img class="archive-item-icon" src="assets/items/${escape(rule.item)}.webp" alt="" width="88" height="64" decoding="async">` : ''}<span>${escape(rule.text)}</span></dd></div>`).join('')}</dl>`;
  }

  function poolSection(pool, heading, id, showCorrections = false) {
    const count = pool.items?.length;
    return `<section class="archive-pool" aria-labelledby="${id}">
      <h2 id="${id}">${escape(heading)}${count && !pool.poolSize ? ` <small>${count}</small>` : ''}</h2>
      ${itemRows(pool.items, showCorrections) || '<p class="archive-empty">Список предметов пока недоступен.</p>'}
    </section>`;
  }

  function equipmentPoolView(pool, stage, rewards) {
    const tiers = (stage || pool).levels.flatMap(level => {
      const tier = neutralItems.tiers?.[level - 1];
      if (!tier) return [];
      return { ...tier, items: [...tier.items, ...rewards.filter(reward => reward.level === level)] };
    });
    return `<p class="archive-section-hint">Состав пулов и условия выдачи на 15 ноября 2026.</p>
      <nav class="archive-stage-nav archive-tier-nav" data-neutral-nav="pool" aria-label="Когда выдаётся сундук">${equipmentPools.map(entry => `<a href="#neutral/${entry.id}"${pool === entry ? ' aria-current="true"' : ''}>${escape(entry.title)}</a>`).join('')}</nav>
      <p class="archive-pool-description">${escape(pool.description)}</p>
      ${stage ? `<nav class="archive-stage-nav archive-tier-nav" data-neutral-nav="stage" aria-label="Время награды за Рошана">${pool.stages.map((entry, index) => `<a href="#neutral/${pool.id}/${index}"${stage === entry ? ' aria-current="true"' : ''}>${escape(entry.title)}</a>`).join('')}</nav>` : ''}
      ${tiers.map((tier, index) => poolSection(tier, tier.title, `archive-pool-title-${index}`)).join('')}`;
  }

  function neutralPage(pool, stage) {
    const current = neutralItems.current || {};
    const rewards = neutralItems.equipmentRewards || [];
    const rules = [...(current.rules || []), ...rewards.map(reward => ({ title: reward.name, item: reward.id, text: reward.description }))];
    view.innerHTML = `<header class="archive-view-header"><h1 tabindex="-1">Нейтральные предметы</h1>${!pool && current.summary ? `<p>${escape(current.summary)}</p>` : ''}</header>
      <div class="archive-item-page">
        <nav class="archive-stage-nav archive-neutral-tabs" data-neutral-nav="section" aria-label="Раздел нейтральных предметов">
          <a href="#neutral"${pool ? '' : ' aria-current="page"'}>Каталог</a>
          <a href="#neutral/pools"${pool ? ' aria-current="page"' : ''}>Пулы</a>
        </nav>
        ${pool ? equipmentPoolView(pool, stage, rewards) : `${itemRules(rules)}${poolSection(current, 'Каталог предметов', 'archive-current-pool', true)}`}
      </div>`;
  }

  function chestPage() {
    const data = items.chest || {};
    const current = data.current || {};
    view.innerHTML = `<header class="archive-view-header"><h1 tabindex="-1">Стартовый сундук</h1>${current.summary ? `<p>${escape(current.summary)}</p>` : ''}</header>
      <div class="archive-item-page">
        ${itemRules(current.rules || [])}
        <p class="archive-section-hint">Список предметов на 15 ноября 2026. Точный пул текущей версии уточняется.</p>
        ${poolSection(data, 'Предметы из сундука', 'archive-chest-pool')}
      </div>`;
  }

  function render(focusHeading = false) {
    const previous = route;
    const next = currentRoute();
    const neutralNav = previous?.id === 'neutral' && next.id === 'neutral'
      ? document.activeElement.closest('[data-neutral-nav]')?.dataset.neutralNav : '';
    route = next;
    const isRoster = route.id === 'heroes';
    main.classList.toggle('is-hero-roster', isRoster);
    if (heroDialog.open && route.hero && previous?.hero === route.hero) {
      updateHeroPanel(route);
      return;
    }
    const navPage = pages.find(page => page.id === route.id) || correctionPage;
    toolbarLocation.innerHTML = icon(navPage.icon) + `<span>${navPage.title}</span>`;
    search.form.hidden = !isRoster;
    document.title = `${route.hero ? heroName(route.hero) : navPage.title} · DOTA IMBA`;
    document.querySelectorAll('[data-page]').forEach(link => {
      if (link.dataset.page === (route.id === correctionPage.id ? 'heroes' : route.id)) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (isRoster) {
      if (previous?.id !== 'heroes') heroList();
      if (route.hero) {
        showHeroDialog(route);
        return;
      }
    } else if (route.id === correctionPage.id) correctionsPage();
    else if (route.id === 'neutral') neutralPage(route.pool, route.stage);
    else chestPage();
    if (heroDialog.open) heroDialog.close();
    if (previous?.hero) {
      const trigger = heroTrigger?.isConnected ? heroTrigger : view.querySelector('h1');
      heroTrigger = undefined;
      if (isRoster) {
        trigger.focus({ preventScroll: true });
        return;
      }
    }
    if (neutralNav) view.querySelector(`[data-neutral-nav="${neutralNav}"] [aria-current]`)?.focus({ preventScroll: true });
    else if (focusHeading && document.activeElement !== search) {
      view.querySelector('h1').focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  function openHero(hash, trigger) {
    heroTrigger = trigger;
    history.pushState({ archiveHeroDialog: true }, '', hash);
    render();
  }

  function plainClick(event) {
    return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  }

  view.addEventListener('click', event => {
    const link = event.target.closest('.archive-hero-link');
    if (!link || !plainClick(event)) return;
    event.preventDefault();
    openHero(link.hash, link);
  });

  heroDialog.addEventListener('click', event => {
    const link = event.target.closest('[data-stage], [data-hero-panel]');
    if (link && plainClick(event)) {
      event.preventDefault();
      history.replaceState(history.state, '', link.hash);
      render();
    }
    if (event.target === heroDialog) {
      const { left, top, right, bottom } = heroDialog.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) heroDialog.close();
    }
  });

  heroDialog.addEventListener('close', () => {
    if (heroDialog.open || !route.hero) return;
    if (history.state?.archiveHeroDialog) history.back();
    else {
      history.replaceState(null, '', '#heroes');
      render();
    }
  });

  search.addEventListener('input', () => {
    if (route.id === 'heroes' && !route.hero) showHeroRows();
  });

  search.form.addEventListener('submit', event => {
    event.preventDefault();
    if (route.id !== 'heroes' || route.hero) location.hash = 'heroes';
    else {
      const matches = matchingHeroes();
      if (matches.length === 1 && search.value.trim() && heroById.has(matches[0].id)) {
        openHero(`#heroes/${matches[0].id}`, search);
      }
    }
  });

  window.addEventListener('hashchange', () => {
    if (location.hash !== '#wiki') render(true);
  });
  render();
})();
