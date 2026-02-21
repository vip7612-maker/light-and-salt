// 빛과소금 — 홈 페이지 컴포넌트

import { contents, categories, getFeaturedContents, getYouTubeThumbnail, formatViews, formatDate, categoryLabels } from '../data.js';

export function renderHome(app) {
    const featured = getFeaturedContents();

    app.innerHTML = `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          기독교 세계관 토론 플랫폼
        </div>
        <h1>
          영상으로 배우고<br/>
          함께 <span class="highlight">토론</span>하는<br/>
          기독교 세계관
        </h1>
        <p class="hero-desc">
          영화, 다큐멘터리, 애니메이션 속에 담긴 기독교적 메시지를 발견하고,<br/>
          친구들과 함께 생각을 나누며 신앙의 깊이를 더해가세요.
        </p>
        <div class="hero-actions">
          <a href="#/category/all" class="btn btn-primary">
            📚 콘텐츠 둘러보기
          </a>
          <a href="#/about" class="btn btn-secondary">
            💡 소개 보기
          </a>
        </div>
      </div>
    </section>

    <!-- Featured Section -->
    <section class="section">
      <div class="section-header">
        <span class="section-label">✨ Featured</span>
        <h2 class="section-title">추천 콘텐츠</h2>
        <p class="section-desc">기독교 세계관의 핵심을 배울 수 있는 엄선된 영상들</p>
      </div>
      <div class="featured-cards">
        ${featured.map((item, idx) => `
          <a href="#/content/${item.id}" class="featured-card fade-in fade-in-delay-${idx + 1}">
            <img src="${getYouTubeThumbnail(item.youtubeId)}" alt="${item.title}" loading="lazy" />
            <div class="featured-card-overlay">
              <span class="card-category-badge">${categoryLabels[item.category]}</span>
              <h3 class="featured-card-title">${item.title}</h3>
            </div>
          </a>
        `).join('')}
      </div>
    </section>

    <!-- Stats -->
    <div class="stats-bar">
      <div class="stat-item fade-in fade-in-delay-1">
        <div class="stat-number">${contents.length}+</div>
        <div class="stat-label">콘텐츠</div>
      </div>
      <div class="stat-item fade-in fade-in-delay-2">
        <div class="stat-number">${categories.length - 1}</div>
        <div class="stat-label">카테고리</div>
      </div>
      <div class="stat-item fade-in fade-in-delay-3">
        <div class="stat-number">100+</div>
        <div class="stat-label">토론 주제</div>
      </div>
      <div class="stat-item fade-in fade-in-delay-4">
        <div class="stat-number">∞</div>
        <div class="stat-label">은혜</div>
      </div>
    </div>

    <!-- All Contents Section -->
    <section class="section">
      <div class="section-header">
        <span class="section-label">📺 Contents</span>
        <h2 class="section-title">모든 콘텐츠</h2>
        <p class="section-desc">카테고리별로 콘텐츠를 탐색해보세요</p>
      </div>

      <!-- Category Filter -->
      <div class="category-tabs" id="home-category-tabs">
        ${categories.map(cat => `
          <button class="category-tab ${cat.id === 'all' ? 'active' : ''}" data-category="${cat.id}">
            ${cat.icon} ${cat.name}
          </button>
        `).join('')}
      </div>

      <!-- Content Grid -->
      <div class="cards-grid" id="home-cards-grid">
        ${renderContentCards(contents)}
      </div>
    </section>
  `;

    // Attach category filter events
    const tabs = app.querySelectorAll('#home-category-tabs .category-tab');
    const grid = app.querySelector('#home-cards-grid');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const categoryId = tab.dataset.category;
            const filtered = categoryId === 'all'
                ? contents
                : contents.filter(c => c.category === categoryId);

            grid.innerHTML = renderContentCards(filtered);

            if (filtered.length === 0) {
                grid.innerHTML = `
          <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--color-text-muted);">
            <div style="font-size: 3rem; margin-bottom: 16px;">📭</div>
            <p>이 카테고리에는 아직 콘텐츠가 없습니다.</p>
          </div>
        `;
            }
        });
    });
}

function renderContentCards(items) {
    return items.map((item, idx) => `
    <a href="#/content/${item.id}" class="card fade-in fade-in-delay-${(idx % 5) + 1}">
      <div class="card-thumbnail">
        <img src="${getYouTubeThumbnail(item.youtubeId)}" alt="${item.title}" loading="lazy" />
        <div class="card-play-overlay">
          <div class="play-btn-circle">▶</div>
        </div>
        <span class="card-duration">${item.duration}</span>
        <span class="card-category-badge">${categoryLabels[item.category]}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${item.title}</h3>
        <p class="card-excerpt">${item.excerpt}</p>
        <div class="card-meta">
          <div class="card-meta-left">
            <span class="card-meta-item">👁 ${formatViews(item.views)}</span>
            <span class="card-meta-item">💬 ${getCommentCount(item.id)}</span>
          </div>
          <span>${formatDate(item.date)}</span>
        </div>
      </div>
    </a>
  `).join('');
}

function getCommentCount(contentId) {
    try {
        const comments = JSON.parse(localStorage.getItem(`comments_${contentId}`) || '[]');
        return comments.length;
    } catch {
        return 0;
    }
}
