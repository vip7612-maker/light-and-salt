// 빛과소금 — 콘텐츠 데이터
// 기독교 세계관 토론 플랫폼 샘플 데이터

export const categories = [
  { id: 'all', name: '전체', icon: '📚', description: '모든 콘텐츠' },
  { id: 'movie', name: '영화 & 드라마', icon: '🎬', description: '영화와 드라마를 통해 배우는 기독교 세계관' },
  { id: 'documentary', name: '다큐멘터리', icon: '🌍', description: '다큐멘터리로 탐구하는 창조와 역사' },
  { id: 'lecture', name: '강의 & 설교', icon: '🎓', description: '깊이 있는 말씀과 강의' },
  { id: 'music', name: '찬양 & 워십', icon: '🎵', description: '마음을 울리는 찬양과 워십' },
  { id: 'animation', name: '애니메이션', icon: '✨', description: '어린이를 위한 애니메이션 콘텐츠' },
];

export const contents = [
  {
    id: 1,
    title: '나니아 연대기: 사자, 마녀, 그리고 옷장 — 아슬란은 누구인가?',
    youtubeId: 'GYmHYQPaHaw',
    category: 'movie',
    duration: '8:25',
    views: 12540,
    date: '2026-02-15',
    thumbnail: null, // will use YouTube thumbnail
    excerpt: '나니아 연대기 속 아슬란의 희생과 부활이 예수 그리스도의 복음을 어떻게 상징하는지 알아봅니다.',
    description: `C.S. 루이스의 명작 "나니아 연대기"는 단순한 판타지가 아닌, 기독교 복음의 메시지를 담고 있습니다.

아슬란은 나니아의 창조주이자 왕으로, 에드먼드를 대신해 돌 탁자 위에서 희생합니다. 이것은 예수 그리스도가 우리의 죄를 위해 십자가에서 돌아가신 것을 상징합니다.

"더 깊은 마법"에 의해 부활한 아슬란은 부활하신 예수님을 나타냅니다. C.S. 루이스는 이 이야기를 통해 아이들이 자연스럽게 복음의 핵심을 이해할 수 있도록 했습니다.`,
    scripture: {
      text: '이보다 더 큰 사랑이 없나니 사람이 친구를 위하여 자기 목숨을 버리는 것이니라',
      reference: '요한복음 15:13'
    },
    discussionTopics: [
      '아슬란이 에드먼드를 위해 희생한 것은 예수님의 어떤 모습을 보여주나요?',
      '에드먼드는 왜 하얀 마녀의 유혹에 넘어갔을까요? 우리 삶에서 비슷한 유혹은 무엇인가요?',
      '루시는 처음부터 나니아를 믿었지만 다른 형제들은 의심했습니다. 믿음이란 무엇일까요?',
      '"더 깊은 마법"은 은혜를 어떻게 설명하고 있나요?'
    ],
    featured: true,
  },
  {
    id: 2,
    title: '벤허 — 용서와 구원의 이야기',
    youtubeId: 'h1xRwaGk8NE',
    category: 'movie',
    duration: '10:12',
    views: 8920,
    date: '2026-02-10',
    thumbnail: null,
    excerpt: '벤허의 복수심이 예수 그리스도를 만나면서 용서와 사랑으로 변화되는 과정을 살펴봅니다.',
    description: `벤허는 로마 시대를 배경으로 한 유다 벤허의 복수와 구원의 이야기입니다.

친구 메살라의 배신으로 노예가 된 벤허는 복수심에 불타지만, 예수 그리스도를 만나면서 진정한 자유와 용서를 경험합니다.

이 영화는 복수가 아닌 용서가 진정한 승리임을 보여주며, 예수님의 십자가 사건이 얼마나 역사를 변화시켰는지를 감동적으로 그리고 있습니다.`,
    scripture: {
      text: '원수를 사랑하며 너희를 박해하는 자를 위하여 기도하라',
      reference: '마태복음 5:44'
    },
    discussionTopics: [
      '벤허는 왜 복수를 원했나요? 복수심이 그에게 어떤 영향을 미쳤나요?',
      '예수님을 만난 후 벤허는 어떻게 변화했나요?',
      '용서가 어려운 상황에서 우리는 어떻게 해야 할까요?',
      '영화에서 보여주는 "진정한 자유"란 무엇인가요?'
    ],
    featured: true,
  },
  {
    id: 3,
    title: '지구의 경이로움 — 창조의 신비를 탐구하다',
    youtubeId: 'ThFCg0tBDck',
    category: 'documentary',
    duration: '15:30',
    views: 6780,
    date: '2026-02-08',
    thumbnail: null,
    excerpt: '자연 다큐멘터리를 통해 하나님의 창조의 지혜와 아름다움을 발견합니다.',
    description: `지구에는 수백만 종의 생물이 살고 있으며, 각각은 놀라운 설계와 아름다움을 가지고 있습니다.

눈의 결정체부터 해양 생물의 생태계까지, 자연 세계는 창조주의 지혜와 능력을 증거합니다. 과학적 발견이 깊어질수록 창조의 정교함에 더욱 놀라게 됩니다.

이 콘텐츠를 통해 하나님이 만드신 세계의 경이로움을 함께 발견하고, 창조주게 감사와 경외를 돌려드립시다.`,
    scripture: {
      text: '하늘이 하나님의 영광을 선포하고 궁창이 그의 손으로 하신 일을 나타내는도다',
      reference: '시편 19:1'
    },
    discussionTopics: [
      '자연에서 하나님의 설계를 발견한 경험이 있나요?',
      '과학과 신앙은 서로 대립하는 것일까요, 보완하는 것일까요?',
      '하나님이 만드신 창조물을 우리는 어떻게 관리해야 할까요?',
      '가장 경이롭다고 느끼는 자연 현상은 무엇인가요?'
    ],
    featured: true,
  },
  {
    id: 4,
    title: '예수님의 비유 이야기 — 잃어버린 양',
    youtubeId: 'cGVPaWm7dKI',
    category: 'animation',
    duration: '6:45',
    views: 15230,
    date: '2026-02-05',
    thumbnail: null,
    excerpt: '예수님이 말씀하신 잃어버린 양 비유를 애니메이션으로 쉽고 재미있게 배워봅니다.',
    description: `예수님은 제자들과 사람들에게 비유를 통해 하나님 나라의 진리를 가르치셨습니다.

잃어버린 양의 비유에서 목자는 99마리의 양을 두고 1마리 잃어버린 양을 찾아 나섭니다. 이것은 하나님이 한 영혼을 얼마나 소중히 여기시는지를 보여줍니다.

하나님은 누구 하나도 잃어버리기를 원치 않으시며, 우리 한 사람 한 사람을 끝까지 찾아오시는 사랑의 하나님이십니다.`,
    scripture: {
      text: '만일 어떤 사람이 양 백 마리가 있는데 그 중의 하나가 길을 잃었으면 그 아흔아홉 마리를 산에 두고 가서 그 길 잃은 양을 찾지 않겠느냐',
      reference: '마태복음 18:12'
    },
    discussionTopics: [
      '목자가 99마리를 두고 1마리를 찾아간 이유는 무엇일까요?',
      '여러분은 하나님의 사랑을 경험한 적이 있나요?',
      '우리 주변에 "잃어버린 양"은 누구일까요?',
      '이 비유에서 배울 수 있는 하나님의 성품은 무엇인가요?'
    ],
    featured: false,
  },
  {
    id: 5,
    title: 'Amazing Grace — 찬양의 탄생 이야기',
    youtubeId: 'CDdvReNKKuk',
    category: 'music',
    duration: '5:18',
    views: 21340,
    date: '2026-01-28',
    thumbnail: null,
    excerpt: '노예 무역상에서 목사로 변화된 존 뉴턴의 이야기와 Amazing Grace의 탄생 배경을 알아봅니다.',
    description: `"Amazing Grace"는 세계에서 가장 사랑받는 찬송가 중 하나입니다.

이 곡을 작사한 존 뉴턴은 젊은 시절 노예 무역에 종사했던 사람이었습니다. 극심한 폭풍우 속에서 하나님께 부르짖은 그는, 구원의 은혜를 체험하고 완전히 다른 사람으로 변화되었습니다.

"나 같은 죄인 살리신 은혜" — 이 고백은 존 뉴턴 자신의 경험에서 우러난 진실된 고백이며, 오늘날 우리 모두에게도 해당되는 고백입니다.`,
    scripture: {
      text: '너희는 그 은혜에 의하여 믿음으로 말미암아 구원을 받았으니 이것은 너희에게서 난 것이 아니요 이는 하나님의 선물이라',
      reference: '에베소서 2:8'
    },
    discussionTopics: [
      '존 뉴턴은 어떻게 변화되었나요? 은혜란 무엇일까요?',
      '"나 같은 죄인"이라는 고백이 나에게 어떤 의미가 있나요?',
      '찬양이 우리의 마음에 어떤 영향을 미치나요?',
      '여러분이 가장 좋아하는 찬양은 무엇이며, 그 이유는 무엇인가요?'
    ],
    featured: false,
  },
  {
    id: 6,
    title: '기독교 세계관이란? — 세상을 보는 새로운 눈',
    youtubeId: 'VVWJNniGvzw',
    category: 'lecture',
    duration: '18:42',
    views: 9870,
    date: '2026-01-25',
    thumbnail: null,
    excerpt: '기독교 세계관의 기초를 배우고, 세상을 성경적 관점으로 바라보는 방법을 탐구합니다.',
    description: `세계관이란 우리가 세상을 이해하고 해석하는 틀입니다.

기독교 세계관은 하나님이 이 세상을 창조하셨고(창조), 인간의 죄로 세상이 타락했으며(타락), 예수 그리스도를 통해 구원받을 수 있고(구속), 하나님 나라가 완성될 것(완성)이라는 큰 이야기로 세상을 바라봅니다.

이 네 가지 렌즈를 통해 우리는 역사, 문화, 과학, 예술, 정치 등 모든 영역을 더 깊이 이해할 수 있습니다.`,
    scripture: {
      text: '너희는 이 세대를 본받지 말고 오직 마음을 새롭게 함으로 변화를 받아 하나님의 선하시고 기뻐하시고 온전하신 뜻이 무엇인지 분별하도록 하라',
      reference: '로마서 12:2'
    },
    discussionTopics: [
      '세계관이 왜 중요한가요? 세계관이 우리의 일상에 어떤 영향을 미치나요?',
      '창조-타락-구속-완성의 관점으로 현재의 사회 문제를 분석해 봅시다.',
      '학교에서 배우는 것과 기독교 세계관이 충돌하는 경우가 있나요?',
      '기독교 세계관을 갖는다는 것은 일상에서 어떤 차이를 만들어낼까요?'
    ],
    featured: false,
  },
  {
    id: 7,
    title: '반지의 제왕 — 톨킨의 기독교적 상상력',
    youtubeId: 'r5X-hFf6Bwo',
    category: 'movie',
    duration: '12:35',
    views: 11200,
    date: '2026-01-20',
    thumbnail: null,
    excerpt: '톨킨이 반지의 제왕에 담은 기독교적 주제 — 소명, 유혹, 우정, 희망에 대해 알아봅니다.',
    description: `J.R.R. 톨킨은 독실한 가톨릭 신자로서, 중간계의 이야기 속에 깊은 기독교적 진리를 담았습니다.

프로도의 반지 여정은 유혹과 싸움의 여정이며, 간달프는 죽음과 부활의 모티프를 담고 있고, 아라곤은 돌아올 왕의 상징입니다. 또한 샘와이즈의 변함없는 우정과 충성은 진정한 사랑의 모습을 보여줍니다.

톨킨은 "반지의 제왕은 근본적으로 종교적이고 가톨릭적인 작품"이라고 직접 밝혔습니다.`,
    scripture: {
      text: '사람이 마음으로 자기의 길을 계획할지라도 그의 걸음을 인도하시는 이는 여호와시니라',
      reference: '잠언 16:9'
    },
    discussionTopics: [
      '프로도가 반지를 지고 가는 여정은 우리의 신앙 여정과 어떤 면에서 비슷한가요?',
      '반지(권력의 유혹)는 우리 삶에서 어떤 모습으로 나타나나요?',
      '간달프의 죽음과 부활은 무엇을 상징하나요?',
      '톨킨이 말한 "유칼리프트로피(eucatastrophe)"는 복음과 어떤 관계가 있나요?'
    ],
    featured: false,
  },
  {
    id: 8,
    title: '인사이드 아웃 — 감정을 다루는 성경적 지혜',
    youtubeId: 'yRUAzGQ3nSY',
    category: 'movie',
    duration: '9:50',
    views: 18400,
    date: '2026-01-15',
    thumbnail: null,
    excerpt: '인사이드 아웃을 통해 감정을 이해하고, 성경이 감정에 대해 무엇을 가르치는지 배웁니다.',
    description: `픽사의 인사이드 아웃은 기쁨, 슬픔, 분노, 두려움, 혐오 등 인간의 감정을 캐릭터로 표현한 작품입니다.

이 영화는 모든 감정이 목적이 있으며, 슬픔조차도 우리에게 필요한 감정임을 가르쳐줍니다. 하나님은 우리에게 다양한 감정을 주셨고, 성경에서도 다양한 감정이 표현됩니다.

시편의 저자들은 기쁨부터 절망까지 솔직하게 하나님께 감정을 표현했습니다. 감정을 억누르는 것이 아니라, 하나님 앞에 가져가는 것이 성경적 방법입니다.`,
    scripture: {
      text: '무릇 지킬 만한 것보다 더욱 네 마음을 지키라 생명의 근원이 이에서 남이니라',
      reference: '잠언 4:23'
    },
    discussionTopics: [
      '기쁨과 슬픔이 함께 일할 때 어떤 일이 일어났나요?',
      '하나님은 왜 우리에게 다양한 감정을 주셨을까요?',
      '슬프거나 화날 때 하나님께 어떻게 기도할 수 있을까요?',
      '감정을 "관리"한다는 것은 무엇을 의미할까요?'
    ],
    featured: false,
  },
  {
    id: 9,
    title: '사해문서의 발견 — 성경은 정확한가?',
    youtubeId: 'bQmMFzXKVfM',
    category: 'documentary',
    duration: '14:20',
    views: 7500,
    date: '2026-01-10',
    thumbnail: null,
    excerpt: '사해문서의 발견이 성경의 정확성과 신뢰성을 어떻게 증명하는지 살펴봅니다.',
    description: `1947년 사해 근처 쿰란 동굴에서 발견된 사해문서는 20세기 최대의 고고학적 발견 중 하나입니다.

이 문서들은 기원전 3세기부터 기원후 1세기까지 작성된 것으로, 구약 성경의 거의 모든 책이 포함되어 있습니다. 놀랍게도 1000년 이상의 시간 차이에도 불구하고 현재 우리가 가진 성경 본문과 거의 일치합니다.

이는 성경이 오랜 세월 동안 정확하게 보존되어왔음을 증거하며, 하나님의 말씀에 대한 우리의 신뢰를 더욱 강화해 줍니다.`,
    scripture: {
      text: '풀은 마르고 꽃은 시드나 우리 하나님의 말씀은 영원히 서리라',
      reference: '이사야 40:8'
    },
    discussionTopics: [
      '사해문서의 발견이 왜 중요한가요?',
      '성경이 믿을 만하다는 것을 어떻게 확인할 수 있을까요?',
      '하나님이 자신의 말씀을 보존하시는 것은 우리에게 어떤 의미가 있나요?',
      '성경의 정확성에 대해 의문을 갖는 친구에게 어떻게 설명할 수 있을까요?'
    ],
    featured: false,
  },
  {
    id: 10,
    title: '주님의 기도 — 함께 부르는 찬양',
    youtubeId: 'a_4OQ4BGLOM',
    category: 'music',
    duration: '4:35',
    views: 32100,
    date: '2026-01-05',
    thumbnail: null,
    excerpt: '주기도문을 바탕으로 한 아름다운 찬양과 함께 기도의 의미를 되새깁니다.',
    description: `주기도문은 예수님이 직접 가르쳐주신 기도의 모범입니다.

"하늘에 계신 우리 아버지" — 이 시작은 우리가 하나님과 친밀한 관계 속에 있음을 알려줍니다.
"뜻이 하늘에서 이루어진 것 같이 땅에서도 이루어지이다" — 이것은 하나님의 나라가 이 땅에 임하기를 바라는 기도입니다.

찬양을 통해 주기도문의 의미를 마음에 새기며, 기도하는 삶을 살아가도록 합시다.`,
    scripture: {
      text: '그러므로 너희는 이렇게 기도하라 하늘에 계신 우리 아버지여 이름이 거룩히 여김을 받으시오며',
      reference: '마태복음 6:9'
    },
    discussionTopics: [
      '주기도문에서 가장 마음에 와닿는 부분은 어디인가요?',
      '하나님을 "아버지"라고 부르는 것은 어떤 의미가 있나요?',
      '기도할 때 어려움을 느끼나요? 어떻게 하면 기도를 더 잘 할 수 있을까요?',
      '매일의 양식을 구하는 기도는 우리에게 무엇을 가르쳐주나요?'
    ],
    featured: false,
  },
];

// 카테고리별 라벨 매핑
export const categoryLabels = {
  movie: '영화 & 드라마',
  documentary: '다큐멘터리',
  lecture: '강의 & 설교',
  music: '찬양 & 워십',
  animation: '애니메이션',
};

// 카테고리별 색상
export const categoryColors = {
  movie: '#c084fc',
  documentary: '#34d399',
  lecture: '#60a5fa',
  music: '#f472b6',
  animation: '#fbbf24',
};

// 유틸리티 함수
export function getYouTubeThumbnail(youtubeId) {
  return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
}

export function formatViews(views) {
  if (views >= 10000) return (views / 10000).toFixed(1) + '만';
  if (views >= 1000) return (views / 1000).toFixed(1) + '천';
  return views.toString();
}

export function formatDate(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now - date;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return '오늘';
  if (days === 1) return '어제';
  if (days < 7) return `${days}일 전`;
  if (days < 30) return `${Math.floor(days / 7)}주 전`;
  if (days < 365) return `${Math.floor(days / 30)}개월 전`;
  return `${Math.floor(days / 365)}년 전`;
}

export function getContentById(id) {
  return contents.find(c => c.id === parseInt(id));
}

export function getContentsByCategory(categoryId) {
  if (categoryId === 'all') return contents;
  return contents.filter(c => c.category === categoryId);
}

export function getFeaturedContents() {
  return contents.filter(c => c.featured);
}
