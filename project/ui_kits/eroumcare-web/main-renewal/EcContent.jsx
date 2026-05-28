// eslint-disable
// EroumCare Main · Content (Banners + WorkAlert + QuickOrder + Notices + StatusDash + QuickReorder)

const BIG_SLIDES = [
  {
    tag: '이벤트', tagColor: 'gold',
    title: '상반기 우수 사업소 전용\n전동침대 특별 리베이트',
    sub: '이번 달 대여 주문 건당 추가 5% 인센티브 즉시 지급',
    bg: '#FFF8E1', accent: '#8C6A1A', tagBg: '#FFE082', tagColor2: '#8C6A1A',
    image: '../../assets/banner_01.png',
  },
  {
    tag: '이벤트', tagColor: 'pink',
    title: '프로모션 품목 골라 담으면\n할인쿠폰이 쏘옥!',
    sub: '5월 한정 · 인기 복지용구 특가 상품 확인하기',
    bg: '#FCE4EC', accent: '#AD1457', tagBg: '#F8BBD0', tagColor2: '#AD1457',
    image: '../../assets/banner_02.png',
  },
  {
    tag: '신규고시', tagColor: 'green',
    title: '26년 5월 신규 고시\n제품 안내',
    sub: '이동변기 · 욕창예방매트리스 외 7종 급여가격 변경',
    bg: '#E8F5E9', accent: '#1B5E20', tagBg: '#C8E6C9', tagColor2: '#1B5E20',
    image: '../../assets/banner_03.png',
  },
];

const SMALL_BANNER = {
  tag: '설치 서비스', title: '안전손잡이\n전문 설치',
  sub: '전문 기사 방문\n당일 시공 가능',
  bg: '#FFF3E0', accent: '#E65100', tagBg: '#FFCC80',
};

const NOTICES = [
  { tag: '필독', date: '05.27', title: '복지용구 급여 고시 변경 시스템 점검 안내', urgent: true },
  { tag: '안내', date: '05.25', title: '신규 수동휠체어 당일 배송 마감 시간 변경', urgent: false },
  { tag: '안내', date: '05.23', title: '6월 1일부터 정산 신청 프로세스 개편 안내', urgent: false },
  { tag: '필독', date: '05.20', title: '신규 회원 가입 시 등급 인증 절차 변경', urgent: true },
];

const QUICK_LINKS_DATA = [
  { label: '간편 조회', icon: 'search' },
  { label: '간편 제안', icon: 'file' },
  { label: '주문하기', icon: 'cart' },
  { label: '재고 관리', icon: 'package' },
  { label: '정산 신청', icon: 'chart' },
  { label: '계약 관리', icon: 'contract' },
  { label: '회원 정보', icon: 'users' },
  { label: '원격 지원', icon: 'monitor' },
];

const ORDER_STATS = [
  { label: '주문확인', v: 5 },
  { label: '배송준비', v: 2 },
  { label: '배송중', v: 12 },
  { label: '배송완료', v: 45 },
];
const CONTRACT_STATS = [
  { label: '계약서 미작성', v: 3, alert: true },
  { label: '공단 전송중', v: 1 },
  { label: '정상 대여중', v: 128 },
  { label: '연장/회수 임박', v: 2, alert: true },
];

const REORDER_ITEMS = [
  { code: 'YH-801',   name: '요실금팬티 (남)',     cnt: 3, days: 3,  price: 3050 },
  { code: 'CPT-1000', name: '이동변기',             cnt: 6, days: 5,  price: 234600 },
  { code: 'BC-200',   name: '목욕의자',             cnt: 4, days: 7,  price: 87500 },
  { code: 'PRM-001',  name: '욕창예방방석',         cnt: 2, days: 8,  price: 156000 },
];

function formatKRW(n) {
  return '₩ ' + n.toLocaleString();
}

// ── 배너 ─────────────────────────────────────────────────────────
function BigBanner({ onNotReady }) {
  const [idx, setIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const timer = React.useRef();

  React.useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => setIdx(i => (i + 1) % BIG_SLIDES.length), 5000);
    return () => clearInterval(timer.current);
  }, [paused]);

  const prev = () => setIdx(i => (i - 1 + BIG_SLIDES.length) % BIG_SLIDES.length);
  const next = () => setIdx(i => (i + 1) % BIG_SLIDES.length);

  const s = BIG_SLIDES[idx];
  return (
    <div
      className="mr-banner mr-banner--big"
      style={{
        backgroundColor: s.bg,
        backgroundImage: `url(${s.image})`,
        color: s.accent,
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mr-banner__content">
        <div className="mr-banner__tag" style={{background: s.tagBg, color: s.tagColor2}}>{s.tag}</div>
        <div className="mr-banner__title" style={{marginTop: 12}}>{s.title}</div>
        <div className="mr-banner__sub" style={{color: s.accent}}>{s.sub}</div>
        <button className="ec-btn ec-btn--sm ec-btn--secondary" style={{width: 'fit-content', marginTop: 18, background: '#fff', borderColor: s.accent, color: s.accent}} onClick={() => onNotReady('배너 상세')}>
          자세히 보기
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
        </button>
      </div>

      {/* 좌/우 네비게이션 */}
      <button className="mr-banner__nav mr-banner__nav--prev" onClick={prev} aria-label="이전 배너">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m15 6-6 6 6 6"/></svg>
      </button>
      <button className="mr-banner__nav mr-banner__nav--next" onClick={next} aria-label="다음 배너">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
      </button>

      {/* 인디케이터 */}
      <div className="mr-banner__indicator">
        <div className="mr-banner__dots">
          {BIG_SLIDES.map((_, i) => (
            <button key={i} className={`mr-banner__dot ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)} aria-label={`슬라이드 ${i + 1}`}/>
          ))}
        </div>
        <span className="mr-banner__count">{idx + 1} / {BIG_SLIDES.length}</span>
      </div>
    </div>
  );
}

function SmallBanner({ onNotReady }) {
  return (
    <div className="mr-banner" style={{background: SMALL_BANNER.bg, color: SMALL_BANNER.accent, height: '100%'}}>
      <div className="mr-banner__shape" style={{background: SMALL_BANNER.accent}}/>
      <div>
        <div className="mr-banner__tag" style={{background: SMALL_BANNER.tagBg, color: SMALL_BANNER.accent}}>{SMALL_BANNER.tag}</div>
        <div className="mr-banner__title" style={{marginTop: 12, fontSize: 20}}>{SMALL_BANNER.title}</div>
        <div className="mr-banner__sub" style={{color: SMALL_BANNER.accent}}>{SMALL_BANNER.sub}</div>
      </div>
      <button className="ec-btn ec-btn--sm" style={{width: 'fit-content', background: SMALL_BANNER.accent, color: '#fff'}} onClick={() => onNotReady('설치 서비스 신청')}>
        신청 안내
      </button>
    </div>
  );
}

// ── 오늘의 업무 알림 ─────────────────────────────────────────────
function WorkAlert({ onNotReady, onToast }) {
  const [aiLoading, setAiLoading] = React.useState(false);
  const [aiResult, setAiResult] = React.useState('');
  const [prompt, setPrompt] = React.useState('');

  const HINTS = [
    '오늘의 우선순위 정리해줘',
    '긴급 처리 건만 보여줘',
    '이번 주 일정 요약',
  ];

  const SYSTEM_CONTEXT = `당신은 한국 노인장기요양 복지용구 사업소의 업무 비서입니다.
오늘의 업무 알림: (1) 수급자 주문 요청 3건 미처리 - 박민선 수급자 어제부터 대기 (2) 계약 만료 임박 2건 - 김태양 외 1명 이번 주 갱신 필요 (3) 출고 지연 1건 - ASH-103 출고예정일 초과.
규칙: 한국어로 1~3문장 이내, 따뜻하고 차분한 어조, 업무 외 질문에는 "복지용구 업무와 관련된 질문을 부탁드려요"라고 답하세요.`;

  const analyze = async (customQuery) => {
    if (aiLoading) return;
    const userQuery = (customQuery || prompt || '오늘 어떤 일을 먼저 해야 하나요?').trim();
    setAiLoading(true);
    setAiResult('');
    try {
      const text = await window.claude.complete(
        `${SYSTEM_CONTEXT}\n\n[사용자 요청]\n${userQuery}`
      );
      setAiResult(text);
    } catch (e) {
      setAiResult('AI 분석을 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setAiLoading(false);
    }
  };

  const reset = () => { setAiResult(''); setPrompt(''); };

  const sendEmail = () => {
    const subject = encodeURIComponent('[이로움케어] AI 업무 분석 결과');
    const body = encodeURIComponent(`AI 업무 도우미 분석 결과 (${new Date().toLocaleString('ko-KR')})\n\n${aiResult}\n\n— 이로움케어`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const sendKakao = async () => {
    const text = `[이로움케어 AI 업무 분석]\n\n${aiResult}`;
    try {
      await navigator.clipboard.writeText(text);
      onToast && onToast('결과를 복사했어요. 카카오톡에 붙여넣기 하세요.');
    } catch (e) {
      onNotReady && onNotReady('카카오톡으로 보내기');
    }
  };

  const tiles = [
    { type: 'danger', title: '수급자 주문 요청', value: '3건', desc: '아직 처리되지 않은 주문 요청이 있어요', cta: '요청 확인하기' },
    { type: 'warn',   title: '계약 만료 임박',   value: '2건', desc: '김태양 외 1명 — 이번 주 내 갱신 필요',     cta: '계약 갱신하기' },
    { type: 'info',   title: '출고 지연 발생',   value: '1건', desc: 'ASH-103 · 출고 예정일 초과 상태',           cta: '배송 현황 보기' },
  ];

  return (
    <div className="mr-card">
      <div className="mr-card__head">
        <div className="mr-card__title">
          오늘의 업무 알림
          <span className="mr-card__title-sub">2026년 5월 28일 기준</span>
        </div>
        <button className="mr-card__more" onClick={() => onNotReady('업무 알림 전체보기')}>
          전체보기
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
        </button>
      </div>

      <div className="mr-work__grid">
        {tiles.map((t, i) => (
          <div key={i} className="mr-work__tile" onClick={() => onNotReady(t.cta)}>
            <div className="mr-work__tile-head">
              <span className={`mr-work__tile-dot mr-work__tile-dot--${t.type}`}/>
              {t.title}
            </div>
            <div className={`mr-work__tile-value mr-work__tile-value--${t.type}`}>{t.value}</div>
            <div className="mr-work__tile-desc">{t.desc}</div>
            <div className="mr-work__tile-cta">
              {t.cta}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
            </div>
          </div>
        ))}
      </div>

      <div className="mr-ai">
        <div className="mr-ai__shine"/>
        <div className="mr-ai__main">
          <div className="mr-ai__head">
            <div className="mr-ai__icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5z"/>
              </svg>
            </div>
            <div className="mr-ai__title-wrap">
              <div className="mr-ai__title">
                AI 업무 도우미
                <span className="mr-ai__pill">BETA</span>
              </div>
              <div className="mr-ai__sub">오늘 처리할 일이 많으신가요? AI가 우선순위를 정리해 드릴게요.</div>
            </div>
            {(aiResult || prompt) && !aiLoading && (
              <button className="mr-ai__reset" onClick={reset} title="초기화">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
                초기화
              </button>
            )}
          </div>

          {(aiLoading || aiResult) && (
            <div className="mr-ai__result">
              {aiLoading ? (
                <div className="mr-ai__loading">
                  <span className="mr-ai__loading-dot"/>
                  <span className="mr-ai__loading-dot"/>
                  <span className="mr-ai__loading-dot"/>
                  <span style={{marginLeft: 6}}>오늘의 업무를 분석하고 있어요</span>
                </div>
              ) : (
                <div className="mr-ai__text">{aiResult}</div>
              )}
            </div>
          )}

          {aiResult && !aiLoading && (
            <div className="mr-ai__share">
              <span className="mr-ai__share-label">결과 공유하기</span>
              <button className="mr-ai__share-btn mr-ai__share-btn--kakao" onClick={sendKakao}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 3C6.48 3 2 6.58 2 11c0 2.79 1.79 5.24 4.51 6.66l-.97 3.56c-.09.33.27.59.57.41l4.26-2.81c.54.06 1.08.1 1.63.1 5.52 0 10-3.58 10-8S17.52 3 12 3z"/>
                </svg>
                카카오로 보내기
              </button>
              <button className="mr-ai__share-btn mr-ai__share-btn--mail" onClick={sendEmail}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2"/>
                  <path d="m3 7 9 6 9-6"/>
                </svg>
                메일로 보내기
              </button>
            </div>
          )}

          {!aiResult && !aiLoading && (
            <React.Fragment>
              <div className="mr-ai__hints">
                {HINTS.map(h => (
                  <button key={h} className="mr-ai__hint" onClick={() => analyze(h)}>{h}</button>
                ))}
              </div>

              <div className="mr-ai__input-row">
                <div className="mr-ai__input-wrap">
                  <input
                    className="mr-ai__input"
                    placeholder="직접 질문해보세요 (예: 박민선 수급자 어떻게 해야 할까요?)"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && analyze()}
                  />
                </div>
                <button className="mr-ai__cta" onClick={() => analyze()} disabled={aiLoading}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                  분석
                </button>
              </div>
            </React.Fragment>
          )}
        </div>
      </div>
    </div>
  );
}

// ── 수급자 원클릭 주문 ────────────────────────────────────────────
function QuickOrder({ onNotReady }) {
  const [query, setQuery] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [recipient, setRecipient] = React.useState(null);

  const search = () => {
    if (!query.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setRecipient({ name: '홍길동', grade: '4등급 (경증) · 75세 · 남', total: 1612000, used: 342000, remain: 1270000 });
      setLoading(false);
    }, 500);
  };
  const pct = recipient ? Math.round(recipient.used / recipient.total * 100) : 0;

  return (
    <div className="mr-card">
      <div className="mr-card__head">
        <div className="mr-card__title">
          수급자 원클릭 주문
          <span className="mr-card__title-sub">이름, 장기요양번호로 즉시 조회</span>
        </div>
      </div>

      <div className="mr-quick__row">
        <div className="mr-quick__input-group">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'var(--ec-text-quartiary)'}}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input
            placeholder="수급자 이름 또는 장기요양번호를 입력하세요 (예: 홍길동 / L1234567890)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && search()}
          />
        </div>
        <button className="mr-quick__btn" onClick={search} disabled={loading}>
          {loading ? '조회 중...' : '조회하기'}
        </button>
      </div>

      {recipient && (
        <div className="mr-quick__result">
          <button className="mr-quick__close" onClick={() => setRecipient(null)} aria-label="닫기">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>

          <div className="mr-quick__result-head">
            <div className="mr-quick__avatar">{recipient.name.charAt(0)}</div>
            <div className="mr-quick__result-id">
              <div className="mr-quick__result-name-row">
                <span className="mr-quick__name">{recipient.name}</span>
                <span className="ec-badge ec-badge--brand-outline">대여 가능</span>
              </div>
              <div className="mr-quick__grade">{recipient.grade}</div>
            </div>
          </div>

          <div className="mr-quick__limit">
            <div className="mr-quick__limit-row">
              <span className="mr-quick__limit-label">잔여 한도</span>
              <span className="mr-quick__limit-remain">{formatKRW(recipient.remain)}</span>
              <span className="mr-quick__limit-total">/ {formatKRW(recipient.total)}</span>
            </div>
            <div className="mr-quick__gauge-bar">
              <div className="mr-quick__gauge-fill" style={{width: `${pct}%`}}/>
            </div>
            <div className="mr-quick__limit-used">사용 {formatKRW(recipient.used)} ({pct}%)</div>
          </div>

          <div className="mr-quick__result-actions">
            <button className="mr-quick__action-secondary" onClick={() => onNotReady('수급자 상세')}>
              상세보기
            </button>
            <button className="mr-quick__action-primary" onClick={() => onNotReady('상품 담기')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/></svg>
              상품 담기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── 공지 + 자주쓰는 메뉴 ──────────────────────────────────────────
function NoticesCard({ onNotReady }) {
  return (
    <div className="mr-card" style={{marginBottom: 0}}>
      <div className="mr-card__head">
        <div className="mr-card__title">공지사항</div>
        <button className="mr-card__more" onClick={() => onNotReady('공지사항 전체')}>
          전체보기
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
        </button>
      </div>
      <div className="mr-notices__list">
        {NOTICES.map((n, i) => (
          <div key={i} className="mr-notices__item" onClick={() => onNotReady(n.title)}>
            <span className={`ec-badge ec-badge--${n.urgent ? 'danger' : 'grey'}-outline`} style={{flex: 'none'}}>{n.tag}</span>
            <span className="mr-notices__title">{n.title}</span>
            <span className="mr-notices__date">{n.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickLinksCard({ onNotReady }) {
  const ICONS = {
    search: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>,
    file: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
    cart: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/></svg>,
    package: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 9.4 7.55 4.24M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
    chart: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,
    contract: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>,
    users: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 19c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5"/></svg>,
    monitor: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  };
  return (
    <div className="mr-card" style={{marginBottom: 0}}>
      <div className="mr-card__head">
        <div className="mr-card__title">자주 쓰는 메뉴</div>
      </div>
      <div className="mr-quick-links">
        {QUICK_LINKS_DATA.map(q => (
          <div key={q.label} className="mr-quick-link" onClick={() => onNotReady(q.label)}>
            <div className="mr-quick-link__icon">{ICONS[q.icon]}</div>
            <div className="mr-quick-link__label">{q.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 통합 현황 ───────────────────────────────────────────────────
function StatusDash({ onNotReady }) {
  return (
    <div className="mr-card">
      <div className="mr-card__head">
        <div className="mr-card__title">
          통합 현황
          <span className="mr-card__title-sub">최근 1개월</span>
        </div>
        <button className="mr-card__more" onClick={() => onNotReady('현황 리포트')}>
          상세 리포트
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
        </button>
      </div>

      <div className="mr-status__group">
        <div className="mr-status__group-label">주문 · 배송</div>
        {ORDER_STATS.map(s => (
          <div key={s.label} className="mr-status__tile" onClick={() => onNotReady(s.label)} style={{cursor: 'pointer'}}>
            <div className="mr-status__tile-label">{s.label}</div>
            <div className="mr-status__tile-value">{s.v}</div>
          </div>
        ))}
      </div>

      <div className="mr-status__group">
        <div className="mr-status__group-label">계약 · 대여</div>
        {CONTRACT_STATS.map(s => (
          <div key={s.label} className={`mr-status__tile ${s.alert ? 'is-alert' : ''}`} onClick={() => onNotReady(s.label)} style={{cursor: 'pointer'}}>
            <div className="mr-status__tile-label">{s.label}</div>
            <div className="mr-status__tile-value">{s.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 빠른 재주문 ──────────────────────────────────────────────────
function QuickReorder({ onNotReady }) {
  return (
    <div className="mr-card">
      <div className="mr-card__head">
        <div className="mr-card__title">
          빠른 재주문
          <span className="mr-card__title-sub">최근 주문 · 재고 임박 상품</span>
        </div>
        <button className="mr-card__more" onClick={() => onNotReady('전체 주문이력')}>
          주문 이력 전체보기
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
        </button>
      </div>

      <div>
        {REORDER_ITEMS.map(item => (
          <div key={item.code} className="mr-reorder__row">
            <span className="mr-reorder__code">{item.code}</span>
            <div>
              <div className="mr-reorder__name">{item.name}</div>
              <div className="mr-reorder__meta">{item.days}일 전 주문 · 수량 {item.cnt}개</div>
            </div>
            <span className="mr-reorder__price">{formatKRW(item.price)}</span>
            <button className="ec-btn ec-btn--neutral ec-btn--sm" onClick={() => onNotReady(`${item.name} 상세`)}>상세</button>
            <button className="ec-btn ec-btn--primary ec-btn--sm" onClick={() => onNotReady(`${item.name} 재주문`)}>재주문</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 콘텐츠 루트 ───────────────────────────────────────────────────
function EcContent({ onNotReady, onToast }) {
  return (
    <main className="mr-content">
      <div className="mr-hero-row">
        <BigBanner onNotReady={onNotReady}/>
        <NoticesCard onNotReady={onNotReady}/>
      </div>
      <WorkAlert onNotReady={onNotReady} onToast={onToast}/>
      <QuickOrder onNotReady={onNotReady}/>
      <div className="mr-promo-row">
        <QuickLinksCard onNotReady={onNotReady}/>
        <SmallBanner onNotReady={onNotReady}/>
      </div>
      <QuickReorder onNotReady={onNotReady}/>
    </main>
  );
}

Object.assign(window, { EcContent });
