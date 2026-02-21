// 빛과소금 — 콘텐츠 상세 페이지
// YouTube 임베드 + 설명/토론/댓글 패널

import { getContentById, contents, getYouTubeThumbnail, formatViews, formatDate, categoryLabels, categoryColors } from '../data.js';

export function renderContent(app, params) {
    const content = getContentById(params.id);

    if (!content) {
        app.innerHTML = `
      <div class="about-page" style="text-align: center; padding-top: 200px;">
        <h1>😢 콘텐츠를 찾을 수 없습니다</h1>
        <p style="color: var(--color-text-secondary); margin: 20px 0;">요청하신 콘텐츠가 존재하지 않습니다.</p>
        <a href="#/" class="btn btn-primary">홈으로 돌아가기</a>
      </div>
    `;
        return;
    }

    // Get related contents (same category, excluding current)
    const related = contents
        .filter(c => c.category === content.category && c.id !== content.id)
        .slice(0, 3);

    // Load comments from localStorage
    const comments = getComments(content.id);

    app.innerHTML = `
    <div class="content-detail">
      <div class="content-layout">
        <!-- Left: Video & Info -->
        <div class="content-main">
          <div class="video-wrapper">
            <iframe
              src="https://www.youtube.com/embed/${content.youtubeId}?rel=0&modestbranding=1"
              title="${content.title}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>

          <div class="content-info">
            <span class="content-category-badge" style="background: ${categoryColors[content.category]}20; color: ${categoryColors[content.category]};">
              ${categoryLabels[content.category]}
            </span>
            <h1 class="content-title">${content.title}</h1>
            <div class="content-meta-bar">
              <span>👁 조회 ${formatViews(content.views)}</span>
              <span>📅 ${formatDate(content.date)}</span>
              <span>⏱ ${content.duration}</span>
              <span>💬 댓글 ${comments.length}개</span>
            </div>
          </div>

          <!-- Related Contents (below video on desktop) -->
          ${related.length > 0 ? `
            <div class="related-section">
              <h3 class="related-title">🔗 관련 콘텐츠</h3>
              <div class="cards-grid" style="grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));">
                ${related.map(item => `
                  <a href="#/content/${item.id}" class="card">
                    <div class="card-thumbnail">
                      <img src="${getYouTubeThumbnail(item.youtubeId)}" alt="${item.title}" loading="lazy" />
                      <div class="card-play-overlay">
                        <div class="play-btn-circle">▶</div>
                      </div>
                      <span class="card-duration">${item.duration}</span>
                    </div>
                    <div class="card-body">
                      <h3 class="card-title">${item.title}</h3>
                      <p class="card-excerpt">${item.excerpt}</p>
                    </div>
                  </a>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <!-- Right: Side Panel with Tabs -->
        <div class="side-panel">
          <div class="panel-tabs">
            <button class="panel-tab active" data-tab="description">📖 설명</button>
            <button class="panel-tab" data-tab="discussion">💭 토론</button>
            <button class="panel-tab" data-tab="comments">💬 댓글</button>
          </div>
          <div class="panel-content">
            <!-- Description Tab -->
            <div class="panel-section active" id="tab-description">
              <div class="description-text">${content.description}</div>
              ${content.scripture ? `
                <div class="scripture-quote">
                  "${content.scripture.text}"
                  <span class="scripture-ref">— ${content.scripture.reference}</span>
                </div>
              ` : ''}
            </div>

            <!-- Discussion Tab -->
            <div class="panel-section" id="tab-discussion">
              <p style="color: var(--color-text-muted); font-size: 0.85rem; margin-bottom: 16px;">
                아래 주제들을 함께 생각하고 토론해보세요 🙏
              </p>
              ${content.discussionTopics.map((topic, i) => `
                <div class="discussion-topic">
                  <span class="topic-num">${i + 1}</span>
                  ${topic}
                </div>
              `).join('')}
            </div>

            <!-- Comments Tab -->
            <div class="panel-section" id="tab-comments">
              <form class="comment-form" id="comment-form">
                <div class="comment-input-group">
                  <input type="text" class="comment-name" id="comment-author" placeholder="이름 (닉네임)" required maxlength="20" />
                </div>
                <div class="comment-input-group">
                  <textarea class="comment-input" id="comment-text" placeholder="여러분의 생각을 나눠주세요..." required maxlength="500"></textarea>
                </div>
                <div class="comment-form-actions">
                  <button type="submit" class="btn btn-gold btn-sm">💬 댓글 작성</button>
                </div>
              </form>
              <div class="comments-list" id="comments-list">
                ${renderComments(comments)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

    // --- Event Handlers ---

    // Tab switching
    const tabBtns = app.querySelectorAll('.panel-tab');
    const tabSections = app.querySelectorAll('.panel-section');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabSections.forEach(s => s.classList.remove('active'));
            btn.classList.add('active');
            const targetTab = btn.dataset.tab;
            app.querySelector(`#tab-${targetTab}`).classList.add('active');
        });
    });

    // Comment form submission
    const form = app.querySelector('#comment-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const author = app.querySelector('#comment-author').value.trim();
        const text = app.querySelector('#comment-text').value.trim();

        if (!author || !text) return;

        const newComment = {
            id: Date.now(),
            author,
            text,
            date: new Date().toISOString(),
            likes: 0,
        };

        const existingComments = getComments(content.id);
        existingComments.unshift(newComment);
        saveComments(content.id, existingComments);

        // Re-render comments
        app.querySelector('#comments-list').innerHTML = renderComments(existingComments);

        // Update comment count
        const metaBar = app.querySelector('.content-meta-bar');
        const commentCountSpan = metaBar.querySelectorAll('span')[3];
        if (commentCountSpan) commentCountSpan.textContent = `💬 댓글 ${existingComments.length}개`;

        // Reset form
        form.reset();

        // Show success feedback
        showToast('댓글이 등록되었습니다! 🙏');
    });

    // Like button handlers (delegated)
    app.querySelector('#comments-list').addEventListener('click', (e) => {
        const likeBtn = e.target.closest('.like-btn');
        if (!likeBtn) return;

        const commentId = parseInt(likeBtn.dataset.commentId);
        const existingComments = getComments(content.id);
        const comment = existingComments.find(c => c.id === commentId);
        if (comment) {
            comment.likes = (comment.likes || 0) + 1;
            saveComments(content.id, existingComments);
            app.querySelector('#comments-list').innerHTML = renderComments(existingComments);
        }
    });
}

function renderComments(comments) {
    if (comments.length === 0) {
        return `
      <div class="no-comments">
        <div class="empty-icon">💭</div>
        <p>아직 댓글이 없습니다.<br/>첫 번째 댓글을 작성해보세요!</p>
      </div>
    `;
    }

    return comments.map(comment => `
    <div class="comment-item">
      <div class="comment-header">
        <span class="comment-author">🙋 ${escapeHtml(comment.author)}</span>
        <span class="comment-date">${formatDate(comment.date)}</span>
      </div>
      <p class="comment-text">${escapeHtml(comment.text)}</p>
      <div class="comment-actions">
        <button class="comment-action-btn like-btn" data-comment-id="${comment.id}">
          ❤️ ${comment.likes || 0}
        </button>
      </div>
    </div>
  `).join('');
}

function getComments(contentId) {
    try {
        return JSON.parse(localStorage.getItem(`comments_${contentId}`) || '[]');
    } catch {
        return [];
    }
}

function saveComments(contentId, comments) {
    localStorage.setItem(`comments_${contentId}`, JSON.stringify(comments));
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary));
    color: white;
    padding: 14px 28px;
    border-radius: 12px;
    font-size: 0.9rem;
    font-weight: 500;
    box-shadow: 0 8px 30px rgba(124, 58, 237, 0.4);
    z-index: 9999;
    opacity: 0;
    transition: all 0.3s ease;
  `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}
