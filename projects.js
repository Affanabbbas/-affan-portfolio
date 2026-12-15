
(() => {
  const section = document.querySelector('#projects');
  if (!section) return;

  const track = section.querySelector('#project-cards');
  const preview = section.querySelector('#project-preview');
  const previous = section.querySelector('#prev-projects');
  const next = section.querySelector('#next-projects');
  const records = Array.isArray(projects) ? projects : [];

  // Support projects with documented and unspecified years.
  const years = [...new Set(records.map(p => p.year).filter(Number.isFinite))]
    .sort((a, b) => b - a);

  const yearOptions = years.map(String);
  if (records.some(p => !Number.isFinite(p.year))) {
    yearOptions.push('Undated');
  }

  const options = {
    year: yearOptions,
    category: [
      ...new Set(records.flatMap(project => project.categories || []))
    ]
  };

  const filters = { year: 'All', category: 'All' };
  const search = section.querySelector('#project-search');
  const toggle = section.querySelector('#project-filter-toggle');
  const drawer = section.querySelector('#project-filters');

  toggle.addEventListener('click', () => {
    const open = drawer.inert;
    drawer.inert = !open;
    section.classList.toggle('filters-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });

  search.addEventListener('input', filterCards);

  let selected;

  function display(p, hasMatches) {
    selected = p;

    for (const card of track.querySelectorAll('.project-card')) {
      card.setAttribute(
        'aria-pressed',
        String(card.dataset.project === p?.id)
      );
    }

    if (!p) {
      preview.innerHTML =
        '<div class="collection-empty">' +
        '<svg class="icon" aria-hidden="true"><use href="#icon-layers"></use></svg>' +
        (hasMatches
          ? '<strong>Select a project to preview</strong>' +
            '<span>Choose a card for its summary, keywords, and links.</span>'
          : '<strong>No matching projects</strong>' +
            '<button class="clear-filters">Clear filters</button>') +
        '</div>';
      return;
    }

    const yearLabel = Number.isFinite(p.year)
      ? p.year
      : 'Year not specified';

    const keywords = Array.isArray(p.keywords) ? p.keywords : [];

    const projectLink = p.url
      ? '<a target="_blank" rel="noopener" href="' +
        p.url + '">' + (p.action || 'View project') + ' ↗</a>'
      : '';

    preview.innerHTML =
      '<div class="collection-detail"><div>' +
      '<small>' + yearLabel + ' · ' + (p.kind || 'Project') + '</small>' +
      '<h3>' + p.title + '</h3>' +
      '<p>' + (p.summary || '') + '</p>' +
      '<ul aria-label="Keywords">' +
      keywords.map(k => '<li>' + k + '</li>').join('') +
      '</ul>' +
      '<div class="project-links">' + projectLink + '</div>' +
      '</div>' +
      (p.image
        ? '<figure><a target="_blank" rel="noopener" href="' +
          p.image + '"><img src="' + p.image +
          '" alt="' + (p.caption || p.title) + '"></a>' +
          '<figcaption>' + (p.caption || '') + '</figcaption></figure>'
        : '') +
      '</div>';
  }

  function arrows() {
    previous.disabled = track.scrollLeft < 2;
    next.disabled =
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }

  function makeCard(p) {
    const card = document.createElement('button');
    card.className = 'project-card feature-card';
    card.dataset.project = p.id;

    card.setAttribute('aria-label', 'Preview ' + p.title);
    card.setAttribute('aria-controls', 'project-preview');

    const thumb =
      '<span class="project-thumb thumb-' + p.id + '">' +
      (p.image
        ? '<img alt="" src="' + p.image + '">'
        : '<i aria-hidden="true">' + (p.mark || '✦') + '</i>') +
      '</span>';

    card.innerHTML =
      '<span class="feature-front">' +
      thumb + '<strong>' + p.title + '</strong></span>' +
      '<span class="feature-expanded">' +
      thumb +
      '<span class="feature-copy">' +
      '<strong>' + p.title + '</strong>' +
      '<span class="feature-teaser">' + (p.teaser || '') + '</span>' +
      '<span class="feature-action">Details →</span>' +
      '</span></span>';

    return card;
  }

  let pageSize = 0;

  function groupCards() {
    const size = track.clientWidth >= 580
      ? 3
      : track.clientWidth >= 440
        ? 2
        : 1;

    if (size === pageSize || !track.clientWidth) return;

    pageSize = size;

    const cards = Array.from(
      track.querySelectorAll('.project-card')
    );

    const pages = document.createDocumentFragment();

    for (let i = 0; i < cards.length; i += size) {
      const page = document.createElement('div');
      page.className =
        size === 1 ? 'project-page single-card' : 'project-page';

      page.append(...cards.slice(i, i + size));
      pages.append(page);
    }

    track.replaceChildren(pages);
  }

  function highlight(card) {
    track.querySelector('.highlighted')
      ?.classList.remove('highlighted');

    card?.classList.add('highlighted');
  }

  track.addEventListener('pointermove', event => {
    const card = event.target.closest('.project-card');

    if (
      event.pointerType !== 'touch' &&
      card &&
      !card.classList.contains('highlighted')
    ) {
      highlight(card);
    }
  });

  track.addEventListener('pointerleave', () => highlight(null));

  track.addEventListener('focusin', event => {
    highlight(event.target.closest('.project-card'));
  });

  track.addEventListener('focusout', () => highlight(null));

  function filterCards() {
    for (const box of section.querySelectorAll('[data-filter]')) {
      const value = filters[box.dataset.filter];

      for (const btn of box.querySelectorAll('button[value]')) {
        btn.setAttribute(
          'aria-pressed',
          String(btn.value === value)
        );
      }
    }

    const query = search.value.trim().toLowerCase();

    const matches = records.filter(p => {
      const searchableText = [
        p.title,
        p.teaser,
        p.summary,
        ...(p.keywords || []),
        ...(p.categories || [])
      ].filter(Boolean).join(' ').toLowerCase();

      const matchesYear =
        filters.year === 'All' ||
        (
          filters.year === 'Undated'
            ? !Number.isFinite(p.year)
            : String(p.year) === filters.year
        );

      const matchesCategory =
        filters.category === 'All' ||
        (p.categories || []).includes(filters.category);

      return searchableText.includes(query) &&
        matchesYear &&
        matchesCategory;
    });

    section.querySelector('#project-count').textContent =
      matches.length +
      (matches.length === 1 ? ' project' : ' projects');

    track.replaceChildren(...matches.map(makeCard));

    pageSize = 0;
    groupCards();

    track.scrollLeft = 0;

    display(
      matches.includes(selected) ? selected : null,
      matches.length > 0
    );

    arrows();
  }

  const icons = {
    All: '<rect x="3" y="3" width="7" height="7" rx="1"/>' +
      '<rect x="14" y="3" width="7" height="7" rx="1"/>' +
      '<rect x="3" y="14" width="7" height="7" rx="1"/>' +
      '<rect x="14" y="14" width="7" height="7" rx="1"/>',

    Tools: '<path d="M13 6a6 6 0 0 0-7 7l-4 5 3 3 6-6a6 6 0 0 0 8-8l-4 4-3-3 4-4z"/>',

    Forecasting: '<path d="M3 20V9m5 11v-6m5 6V9m5 11v-9M3 9l5 2 5-6 6 1"/>',

    Models: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',

    Data: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v13c0 4 16 4 16 0V5M4 11c0 4 16 4 16 0"/>',

    Analysis: '<path d="M3 3v17h18M6 15l5-6 4 3 6-7"/>',

    Visualization: '<path d="M2 12q10-14 20 0-10 14-20 0z"/><circle cx="12" cy="12" r="3"/>'
  };

  for (const box of section.querySelectorAll('[data-filter]')) {
    const key = box.dataset.filter;
    const title = key === 'year' ? 'Year' : 'Category';

    const chips = ['All', ...options[key]].map(value => {
      const icon = key === 'category'
        ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
          (icons[value] || icons.All) + '</svg>'
        : '';

      return '<button value="' + value + '">' +
        icon + value + '</button>';
    });

    box.innerHTML =
      '<span>' + title + '</span>' +
      '<div class="rail-wrap">' +
      '<button class="rail-prev" aria-label="Scroll ' + key + ' options left">‹</button>' +
      '<div class="filter-rail" role="group" aria-label="' + title + '">' +
      chips.join('') +
      '</div>' +
      '<button class="rail-next" aria-label="Scroll ' + key + ' options right">›</button>' +
      '</div>';

    const rail = box.querySelector('.filter-rail');
    const back = box.querySelector('.rail-prev');
    const forward = box.querySelector('.rail-next');

    function updateRail() {
      back.disabled = rail.scrollLeft < 2;
      forward.disabled =
        rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
    }

    rail.addEventListener('scroll', updateRail, { passive: true });

    new ResizeObserver(updateRail).observe(rail);

    box.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;

      if (button === back || button === forward) {
        rail.scrollBy({
          left: (button === back ? -1 : 1) * rail.clientWidth * 0.8
        });
      } else {
        filters[key] = button.value;
        filterCards();
      }
    });
  }

  function scrollCards(direction) {
    track.scrollBy({
      left: direction *
        (track.firstElementChild?.offsetWidth + 12 || 0),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth'
    });
  }

  previous.onclick = () => scrollCards(-1);
  next.onclick = () => scrollCards(1);

  track.addEventListener('scroll', arrows, { passive: true });

  new ResizeObserver(() => {
    groupCards();
    arrows();
  }).observe(track);

  track.addEventListener('click', event => {
    const card = event.target.closest('[data-project]');

    if (card) {
      display(
        records.find(p => p.id === card.dataset.project),
        true
      );
    }
  });

  preview.addEventListener('click', event => {
    if (event.target.matches('.clear-filters')) {
      filters.year = filters.category = 'All';
      search.value = '';
      filterCards();
      track.querySelector('.project-card')?.focus();
    }
  });

  filterCards();
})();
