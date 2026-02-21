// 빛과소금 — 소개 페이지

export function renderAbout(app) {
    app.innerHTML = `
    <div class="about-page">
      <h1>
        <span class="highlight">빛과소금</span>을<br/>소개합니다
      </h1>

      <div class="about-section">
        <h2>🌟 우리의 비전</h2>
        <p>
          빛과소금은 기독교 아동·청소년·청년들이 다양한 미디어 콘텐츠를 통해
          기독교 세계관을 자연스럽게 배우고, 함께 토론하며 신앙의 깊이를
          더해갈 수 있도록 돕는 플랫폼입니다.
        </p>
        <p>
          영화, 다큐멘터리, 애니메이션, 강의, 찬양 등 다양한 영상 속에서
          하나님의 진리를 발견하고, 그 의미를 함께 나누는 공간을 만들어갑니다.
        </p>
      </div>

      <div class="about-section">
        <h2>💡 이렇게 활용하세요</h2>
        <div class="about-feature-grid">
          <div class="about-feature">
            <div class="feature-icon">🎬</div>
            <h3>영상 시청</h3>
            <p>엄선된 유튜브 영상을 시청하며 기독교적 메시지를 발견하세요</p>
          </div>
          <div class="about-feature">
            <div class="feature-icon">📖</div>
            <h3>세계관 학습</h3>
            <p>각 영상에 담긴 기독교 세계관 해설과 성경 구절을 배우세요</p>
          </div>
          <div class="about-feature">
            <div class="feature-icon">💬</div>
            <h3>토론 참여</h3>
            <p>준비된 토론 주제로 친구들과 깊이 있는 대화를 나누세요</p>
          </div>
          <div class="about-feature">
            <div class="feature-icon">✍️</div>
            <h3>생각 나눔</h3>
            <p>댓글로 여러분의 생각과 경험을 공유하세요</p>
          </div>
        </div>
      </div>

      <div class="about-section">
        <h2>🎯 대상</h2>
        <p>
          빛과소금은 <strong>아동, 청소년, 청년</strong> 모두를 위한 플랫폼입니다.
          주일학교, 청소년부, 청년부 소그룹 모임에서 함께 활용하기에 좋습니다.
          가정에서 부모님과 자녀가 함께 시청하고 토론하기에도 적합합니다.
        </p>
      </div>

      <div class="about-section">
        <h2>📬 문의</h2>
        <p>
          콘텐츠 제안이나 기타 문의 사항이 있으시면 언제든 연락해 주세요.
          더 나은 플랫폼을 함께 만들어갈 수 있기를 바랍니다.
        </p>
      </div>

      <div class="about-verse">
        <blockquote>
          "너희는 세상의 빛이라 산 위에 있는 동네가 숨겨지지 못할 것이요
          사람이 등불을 켜서 말 아래에 두지 아니하고 등경 위에 두나니
          이러므로 집 안 모든 사람에게 비치느니라"
        </blockquote>
        <cite>마태복음 5:14-15</cite>
      </div>
    </div>
  `;
}
