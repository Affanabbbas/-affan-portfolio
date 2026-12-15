
(() => {
  const panel = document.querySelector('#research');
  if (!panel) return;

  const track = panel.querySelector('.year-track');
  const filters = panel.querySelector('.kind-filter');
  const list = panel.querySelector('.record-list');
  const detail = panel.querySelector('.paper-window');
  const body = panel.querySelector('.research-body');
  const paperContent = detail?.querySelector('.paper-content');
  const backButton = detail?.querySelector('.paper-back');
  const records = Array.isArray(researchRecords) ? researchRecords : [];

  if (!track || !filters || !list || !detail ||
      !body || !paperContent || !backButton) {
    console.error('Research section: required HTML elements are missing.');
    return;
  }

  const years = [...new Set(
    records.map(record => Number(record.year))
  )].filter(Number.isFinite).sort((a, b) => b - a);

  const newest = years[0] ?? new Date().getFullYear();
  let year = newest;
  let type = 'All';
  let selected = null;

  const formatCount = new Intl.NumberFormat('en').format;

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character]);
  }

  function safeURL(value) {
    if (!value) return '';
    try {
      const url = new URL(value, window.location.href);
      return ['http:', 'https:'].includes(url.protocol)
        ? url.href : '';
    } catch {
      return '';
    }
  }

  const paths = {
    All: '<use href="#icon-layers"/>',
    Publication: '<path d="M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8m-8 4h6"/>',
    Research: '<path d="M4 4h16v16H4z M8 8h8M8 12h8M8 16h5"/>',
    Abstract: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18v4m-5 0h10"/>'
  };

  const icon = kind =>
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">' +
    (paths[kind] || paths.Research) + '</svg>';

  const badge = kind =>
    '<span class="kind ' +
    escapeHTML(String(kind || 'Research').toLowerCase()) +
    '">' + escapeHTML(kind || 'Research') + '</span>';

  function graphicalSummary(record) {
    const figure = record.figure || {};
    const path = safeURL(figure.image);
    const caption = escapeHTML(
      figure.caption || record.title || 'Research illustration'
    );

    if (!path) {
      return '<div class="research-graphic research-graphic-empty">' +
        '<p>Research illustration not available.</p></div>';
    }

    let credit = 'Original schematic';
    const source = safeURL(figure.source);

    if (source) {
      credit = '<a href="' + escapeHTML(source) +
        '" target="_blank" rel="noopener">' +
        escapeHTML(figure.credit || 'Image source') + '</a>';
    }

    return `<figure class="research-graphic">
      <a class="graphic-image" href="${escapeHTML(path)}"
         target="_blank" rel="noopener"
         aria-label="Open full-size graphic for ${escapeHTML(record.title)}">
        <img src="${escapeHTML(path)}" alt="${caption}" loading="lazy">
        <span aria-hidden="true">⤢</span>
      </a>
      <figcaption>${caption}<small>${credit}</small></figcaption>
    </figure>`;
  }

  function citationBadge(record) {
    if (record.type !== 'Publication' &&
        !Number.isInteger(record.citations)) return '';

    const searchURL =
      'https://scholar.google.com/scholar?q=' +
      encodeURIComponent('"' + (record.title || '') + '"');

    const href = safeURL(record.scholarUrl) || searchURL;

    const label = Number.isInteger(record.citations)
      ? formatCount(record.citations) +
        (record.citations === 1 ? ' citation' : ' citations')
      : 'Citations on Scholar ↗';

    return '<a class="paper-citations" href="' +
      escapeHTML(href) +
      '" target="_blank" rel="noopener">' +
      escapeHTML(label) + '</a>';
  }

  // Generate the year timeline using years with actual records.
  for (const value of years) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = value;
    button.dataset.year = value;
    track.append(button);
  }

  // Generate research type filters from the records.
  const availableTypes = [
    ...new Set(records.map(record => record.type).filter(Boolean))
  ];

  const typeOptions = [
    ['All', 'All'],
    ...availableTypes.map(kind => [
      kind,
      kind === 'Publication' ? 'Publications' : kind
    ])
  ];

  for (const [kind, label] of typeOptions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.kind = kind;
    button.innerHTML = icon(kind) + escapeHTML(label);
    filters.append(button);
  }

  function closeDetail(restoreFocus = false) {
    detail.hidden = true;
    body.classList.remove('show-detail');

    if (selected) {
      selected.setAttribute('aria-expanded', 'false');
      if (restoreFocus && selected.isConnected) selected.focus();
      selected = null;
    }
  }

  function render() {
    closeDetail();

    for (const button of track.children) {
      button.setAttribute(
        'aria-pressed',
        String(Number(button.dataset.year) === year)
      );
    }

    for (const button of filters.children) {
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.kind === type)
      );
    }

    const yearIndex = years.indexOf(year);
    const newerButton = panel.querySelector('[data-step="-1"]');
    const olderButton = panel.querySelector('[data-step="1"]');

    if (newerButton) newerButton.disabled = yearIndex <= 0;
    if (olderButton) {
      olderButton.disabled =
        yearIndex < 0 || yearIndex >= years.length - 1;
    }

    panel.querySelector('.chosen-year').textContent =
      years.length ? year : 'No research records';

    const works = records.filter(record =>
      Number(record.year) === year &&
      (type === 'All' || record.type === type)
    );

    body.classList.toggle('has-records', works.length > 0);
    body.style.setProperty(
      '--visible-count',
      Math.min(works.length, 3)
    );

    list.scrollTop = 0;

    list.innerHTML = works.map(record => {
      const index = records.indexOf(record);
      const title = escapeHTML(record.title || 'Untitled research');
      const label = escapeHTML(
        record.label || record.title || 'Untitled research'
      );
      const venue = escapeHTML(record.venue || 'Research work');

      return `<li>
        <button type="button" class="record"
          aria-expanded="false"
          aria-controls="research-detail"
          data-record="${index}">
          ${badge(record.type)}
          <strong class="full-title">${title}</strong>
          <strong class="short-title">${label}</strong>
          <em>${venue}, ${year}</em>
          <span class="open-arrow" aria-hidden="true">→</span>
        </button>
      </li>`;
    }).join('');

    const emptyMessage = panel.querySelector('.empty-year');

    if (emptyMessage) {
      emptyMessage.textContent = works.length
        ? ''
        : `No ${
            type === 'All' ? 'works' : type.toLowerCase() + 's'
          } listed for ${year}.`;
    }
  }

  function chooseYear(value) {
    if (!years.includes(value)) return;

    year = value;
    render();

    const button = track.querySelector('[aria-pressed="true"]');

    if (button) {
      track.scrollTo({
        left: button.offsetLeft -
          (track.clientWidth - button.clientWidth) / 2,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth'
      });
    }
  }

  track.addEventListener('click', event => {
    const button = event.target.closest('button[data-year]');
    if (button) chooseYear(Number(button.dataset.year));
  });

  panel.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => {
      const nextIndex =
        years.indexOf(year) + Number(button.dataset.step);

      if (years[nextIndex] !== undefined) {
        chooseYear(years[nextIndex]);
      }
    });
  });

  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-kind]');
    if (!button) return;

    type = button.dataset.kind;
    render();
  });

  list.addEventListener('click', event => {
    const button = event.target.closest('button[data-record]');
    if (!button) return;

    const record = records[Number(button.dataset.record)];
    if (!record) return;

    if (selected) selected.setAttribute('aria-expanded', 'false');

    selected = button;
    button.setAttribute('aria-expanded', 'true');

    const keywords = Array.isArray(record.keywords)
      ? record.keywords : [];

    const takeaways = Array.isArray(record.takeaways)
      ? record.takeaways : [];

    const url = safeURL(record.url);
    const action = escapeHTML(
      record.action || 'Explore the research'
    );

    const footer = url
      ? `<footer><a href="${escapeHTML(url)}"
          target="_blank" rel="noopener">
          ${action} ↗
        </a></footer>`
      : '';

    paperContent.innerHTML = `
      <div class="paper-meta">
        ${badge(record.type)} · ${escapeHTML(record.year)}
        ${citationBadge(record)}
      </div>

      <h3 id="paper-title">
        ${escapeHTML(record.title || 'Untitled research')}
      </h3>

      <em>${escapeHTML(record.venue || '')},
        ${escapeHTML(record.year)}</em>

      <div class="paper-columns">
        ${graphicalSummary(record)}

        <div>
          <h4>Key takeaways</h4>
          ${
            takeaways.length
              ? '<ul>' + takeaways.map(item =>
                  '<li>' + escapeHTML(item) + '</li>'
                ).join('') + '</ul>'
              : '<p>Research details will be added here.</p>'
          }
        </div>
      </div>

      <div class="keywords" aria-label="Keywords">
        ${keywords.map(keyword =>
          '<span>' + escapeHTML(keyword) + '</span>'
        ).join('')}
      </div>

      ${footer}
    `;

    detail.hidden = false;
    body.classList.add('show-detail');
    detail.scrollTop = 0;
    backButton.focus({ preventScroll: true });
    detail.scrollIntoView({ block: 'nearest' });
  });

  backButton.addEventListener('click', () => closeDetail(true));

  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape' && selected) {
      closeDetail(true);
    }
  });

  // Reset the timeline when the Research section becomes visible again.
  new MutationObserver(() => {
    if (panel.hidden) {
      closeDetail();
      return;
    }

    type = 'All';
    chooseYear(newest);
  }).observe(panel, {
    attributes: true,
    attributeFilter: ['hidden']
  });

  if (years.length) {
    render();
  } else {
    panel.querySelector('.chosen-year').textContent =
      'No research records';

    const emptyMessage = panel.querySelector('.empty-year');

    if (emptyMessage) {
      emptyMessage.textContent =
        'No research records have been added yet.';
    }

    body.classList.remove('has-records');
  }
})();
