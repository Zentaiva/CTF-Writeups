(function () {
  'use strict';

  const data = window.SITE || { categories: [], posts: [] };
  const categories = data.categories || [];
  const categoryMap = new Map(categories.map((category) => [category.key, category]));

  const base = document.body.dataset.base || '';
  const pageCategory = document.body.dataset.category || '';
  const posts = [...(data.posts || [])].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

  const formatDate = (iso) => {
    if (!iso) return '';
    const date = new Date(iso + 'T00:00:00');
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getCategory = (key) => categoryMap.get(key) || {
    key: 'others',
    label: key,
    slug: 'others/'
  };

  const counts = { all: posts.length };
  categories.forEach((category) => {
    counts[category.key] = posts.filter((post) => post.category === category.key).length;
  });

  const postCard = (post) => {
    const category = getCategory(post.category);
    const meta = [
      `<span class="card-cat cat-${escapeHtml(category.key)}">${escapeHtml(category.label)}</span>`,
      `<span class="card-date">${escapeHtml(formatDate(post.date))}</span>`
    ];

    if (post.event) meta.push(`<span class="card-event">${escapeHtml(post.event)}</span>`);
    if (post.read) meta.push(`<span class="card-read">${escapeHtml(post.read)} read</span>`);

    const tags = (post.tags || [])
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join('');
    const points = post.points ? `<span class="card-pts">${escapeHtml(post.points)}</span>` : '';

    return `
      <a class="card post-card" href="${base}${escapeHtml(post.href)}" data-category="${escapeHtml(post.category)}">
        <div class="card-top">
          <span class="card-name">${escapeHtml(post.title)}</span>
          <span class="card-arrow" aria-hidden="true">→</span>
        </div>
        <div class="card-meta">${meta.join('<span class="card-dot">·</span>')}</div>
        <p class="card-desc">${escapeHtml(post.summary)}</p>
        <div class="card-footer">${tags}${points}</div>
      </a>`;
  };

  const emptyState = () => {
    const link = pageCategory
      ? `<a class="empty-link" href="${base}#posts">← back to all posts</a>`
      : `<a class="empty-link" href="#categories">browse all categories →</a>`;

    return `
      <div class="empty">
        <p class="empty-title">nothing here yet</p>
        <p class="empty-desc">No posts in this category yet. New research and write-ups will land here soon.</p>
        ${link}
      </div>`;
  };

  const feed = document.querySelector('[data-feed]');
  const filters = document.querySelector('[data-filters]');
  let activeFilter = pageCategory || 'all';

  const renderFeed = () => {
    if (!feed) return;

    const visible = activeFilter === 'all'
      ? posts
      : posts.filter((post) => post.category === activeFilter);

    feed.innerHTML = visible.length
      ? visible.map(postCard).join('')
      : emptyState();

    if (filters) {
      filters.querySelectorAll('[data-filter]').forEach((button) => {
        const isActive = button.dataset.filter === activeFilter;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
      });
    }
  };

  if (filters) {
    filters.addEventListener('click', (event) => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      activeFilter = button.dataset.filter;
      renderFeed();
    });
  }

  renderFeed();

  // Stat counters
  document.querySelectorAll('[data-stat="posts"]').forEach((el) => {
    el.textContent = String(posts.length);
  });
  document.querySelectorAll('[data-stat="categories"]').forEach((el) => {
    el.textContent = String(categories.length);
  });
  document.querySelectorAll('[data-stat="ctfs"]').forEach((el) => {
    el.textContent = String(new Set(posts.map((post) => post.event).filter(Boolean)).size);
  });

  // Filter counters
  document.querySelectorAll('[data-filter-count]').forEach((el) => {
    el.textContent = String(counts[el.dataset.filterCount] ?? 0);
  });

  // Category page post count
  document.querySelectorAll('[data-page-count]').forEach((el) => {
    el.textContent = String(counts[pageCategory] ?? 0);
  });

  // Category cards
  const categoryGrid = document.querySelector('[data-categories]');
  if (categoryGrid) {
    categoryGrid.innerHTML = categories.map((category) => `
      <a class="category-card" href="${base}${escapeHtml(category.slug)}">
        <div class="category-card-top">
          <span class="card-cat cat-${escapeHtml(category.key)}">${escapeHtml(category.label)}</span>
          <span class="category-count">${counts[category.key] ?? 0} ${counts[category.key] === 1 ? 'post' : 'posts'}</span>
        </div>
        <p class="category-desc">${escapeHtml(category.description)}</p>
        <span class="category-arrow" aria-hidden="true">→</span>
      </a>`).join('');
  }
})();
