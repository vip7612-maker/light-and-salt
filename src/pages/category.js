// 빛과소금 — 카테고리 페이지

import { categories, getContentsByCategory, getYouTubeThumbnail, formatViews, formatDate, categoryLabels } from '../data.js';

export function renderCategory(app, params) {
    const categoryId = params.id || 'all';
    const category = categories.find(c => c.id === categoryId) || categories[0];
    const filteredContents = getContentsByCategory(categoryId);

    app.innerHTML = `
    <div class="category-page">
      <div class="category-hero">
        <h1>
          ${category.icon} <span class="highlight">${category.name}</span>
        </h1>
        <p class="section-desc">${category.description}</p>
        <p class="category-count">${filteredContents.length}개의 콘텐츠</p>
      </div>

      <div class="section" style="padding-top: 0;">
        <!-- Category Tabs -->
        <div class="category-tabs" id="cat-tabs">
          ${categories.map(cat => `
            <a href="#/category/${cat.id}" class="category-tab ${cat.id === categoryId ? 'active' : ''}">
              ${cat.icon} ${cat.name}
            </a>
          `).join('')}
        </div>

        <!-- Content Grid -->
        <div class="cards-grid" id="cat-grid">
          ${filteredContents.length > 0 ? filteredContents.map((item, idx) => `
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
          `).join('') : `
            <div style="grid-column: 1/-1; text-align: center; padding: 80px 20px; color: var(--color-text-muted);">
              <div style="font-size: 4rem; margin-bottom: 20px;">📭</div>
              <p style="font-size: 1.1rem; margin-bottom: 10px;">이 카테고리에는 아직 콘텐츠가 없습니다.</p>
              <p>곧 새로운 콘텐츠가 추가될 예정이에요!</p>
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}

function getCommentCount(contentId) {
    try {
        const comments = JSON.parse(localStorage.getItem(`comments_${contentId}`) || '[]');
        return comments.length;
    } catch {
        return 0;
    }
}
