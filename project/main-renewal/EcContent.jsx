// eslint-disable
// EroumCare Main · Content (Banners + WorkAlert + QuickOrder + Notices + StatusDash + QuickReorder)

const BIG_SLIDES = [
{
  tag: '이벤트', tagColor: 'brand',
  title: '상반기 우수 사업소 전용\n전동침대 특별 리베이트',
  sub: '이번 달 대여 주문 건당 추가 5% 인센티브 즉시 지급',
  bg: '#EFF1FD', accent: '#323DA3', tagBg: '#CED2F4', tagColor2: '#323DA3'
},
{
  tag: '이벤트', tagColor: 'pink',
  title: '프로모션 품목 골라 담으면\n할인쿠폰이 쏘옥!',
  sub: '5월 한정 · 인기 복지용구 특가 상품 확인하기',
  bg: '#FCE4EC', accent: '#AD1457', tagBg: '#F8BBD0', tagColor2: '#AD1457'
},
{
  tag: '신규고시', tagColor: 'green',
  title: '26년 5월 신규 고시\n제품 안내',
  sub: '이동변기 · 욕창예방매트리스 외 7종 급여가격 변경',
  bg: '#E8F5E9', accent: '#1B5E20', tagBg: '#C8E6C9', tagColor2: '#1B5E20'
}];


const SMALL_BANNER = {
  tag: '설치 서비스', title: '안전손잡이\n전문 설치',
  sub: '전문 기사 방문\n당일 시공 가능',
  bg: '#FFF3E0', accent: '#E65100', tagBg: '#FFCC80'
};

const NOTICES = [
{ tag: '필독', date: '05.27', title: '복지용구 급여 고시 변경 시스템 점검 안내', urgent: true },
{ tag: '안내', date: '05.25', title: '신규 수동휠체어 당일 배송 마감 시간 변경', urgent: false },
{ tag: '안내', date: '05.23', title: '6월 1일부터 정산 신청 프로세스 개편 안내', urgent: false },
{ tag: '필독', date: '05.20', title: '신규 회원 가입 시 등급 인증 절차 변경', urgent: true },
{ tag: '안내', date: '05.18', title: '이로움케어 모바일 앱 v2.4 업데이트 안내', urgent: false }];


const QUICK_LINKS_DATA = [
{ label: '간편 조회', icon: 'search' },
{ label: '간편 제안', icon: 'file' },
{ label: '주문하기', icon: 'cart' },
{ label: '재고 관리', icon: 'package' },
{ label: '정산 신청', icon: 'chart' },
{ label: '계약 관리', icon: 'contract' },
{ label: '직원 관리', icon: 'users' },
{ label: '원격 지원', icon: 'monitor' }];


const ORDER_STATS = [
{ label: '주문확인', v: 5 },
{ label: '배송준비', v: 2 },
{ label: '배송중', v: 12 },
{ label: '배송완료', v: 45 }];

const CONTRACT_STATS = [
{ label: '계약서 미작성', v: 3, alert: true },
{ label: '공단 전송중', v: 1 },
{ label: '정상 대여중', v: 128 },
{ label: '연장/회수 임박', v: 2, alert: true }];


const REORDER_ITEMS = [
{ code: 'YH-801', name: '요실금팬티 (남)', cnt: 3, days: 3, price: 3050 },
{ code: 'CPT-1000', name: '이동변기', cnt: 6, days: 5, price: 234600 },
{ code: 'BC-200', name: '목욕의자', cnt: 4, days: 7, price: 87500 },
{ code: 'PRM-001', name: '욕창예방방석', cnt: 2, days: 8, price: 156000 }];


function formatKRW(n) {
  return '₩ ' + n.toLocaleString();
}

// ── 배너 ─────────────────────────────────────────────────────────
function BannerRow({ onNotReady }) {
  const [idx, setIdx] = React.useState(0);
  const timer = React.useRef();
  React.useEffect(() => {
    timer.current = setInterval(() => setIdx((i) => (i + 1) % BIG_SLIDES.length), 5000);
    return () => clearInterval(timer.current);
  }, []);
  const s = BIG_SLIDES[idx];
  return (
    <div className="mr-banners">
      <div className="mr-banner" style={{ background: s.bg, color: s.accent }}>
        <div className="mr-banner__shape" style={{ background: s.accent }} />
        <div>
          <div className="mr-banner__tag" style={{ background: s.tagBg, color: s.tagColor2 }}>{s.tag}</div>
          <div className="mr-banner__title" style={{ marginTop: 12 }}>{s.title}</div>
          <div className="mr-banner__sub" style={{ color: s.accent }}>{s.sub}</div>
        </div>
        <button className="ec-btn ec-btn--sm ec-btn--secondary" style={{ width: 'fit-content', background: '#fff', borderColor: s.accent, color: s.accent }} onClick={() => onNotReady('배너 상세')}>
          자세히 보기
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
        </button>
        <div className="mr-banner__dots">
          {BIG_SLIDES.map((_, i) =>
          <button key={i} className={`mr-banner__dot ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)} aria-label={`슬라이드 ${i + 1}`} />
          )}
        </div>
      </div>

      <div className="mr-banner" style={{ background: SMALL_BANNER.bg, color: SMALL_BANNER.accent }}>
        <div className="mr-banner__shape" style={{ background: SMALL_BANNER.accent }} />
        <div>
          <div className="mr-banner__tag" style={{ background: SMALL_BANNER.tagBg, color: SMALL_BANNER.accent }}>{SMALL_BANNER.tag}</div>
          <div className="mr-banner__title" style={{ marginTop: 12, fontSize: 20 }}>{SMALL_BANNER.title}</div>
          <div className="mr-banner__sub" style={{ color: SMALL_BANNER.accent }}>{SMALL_BANNER.sub}</div>
        </div>
        <button className="ec-btn ec-btn--sm" style={{ width: 'fit-content', background: SMALL_BANNER.accent, color: '#fff' }} onClick={() => onNotReady('설치 서비스 신청')}>
          신청 안내
        </button>
      </div>
    </div>);

}

// ── 오늘의 업무 알림 ─────────────────────────────────────────────
function WorkAlert({ onNotReady }) {
  const [aiLoading, setAiLoading] = React.useState(false);
  const [aiResult, setAiResult] = React.useState('');

  const analyze = async () => {
    if (aiLoading) return;
    setAiLoading(true);
    setAiResult('');
    try {
      const text = await window.claude.complete(
        '당신은 한국 노인장기요양 복지용구 사업소의 업무 비서입니다. 다음 알림을 1~2문장 한국어로 간결하게 정리해 어떤 일을 먼저 해야 할지 우선순위를 알려주세요. (1) 수급자 주문 요청 3건이 미처리 상태 - 박민선 수급자 어제부터 대기 (2) 계약 만료 임박 2건 - 김태양 외 1명 이번 주 갱신 필요 (3) 출고 지연 1건 - ASH-103 출고예정일 초과. 따뜻하고 차분한 어조로 답해주세요.'
      );
      setAiResult(text);
    } catch (e) {
      setAiResult('AI 분석을 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setAiLoading(false);
    }
  };

  const tiles = [
  { type: 'danger', title: '수급자 주문 요청', value: '3건', desc: '아직 처리되지 않은 주문 요청이 있어요', cta: '요청 확인하기' },
  { type: 'warn', title: '계약 만료 임박', value: '2건', desc: '김태양 외 1명 — 이번 주 내 갱신 필요', cta: '계약 갱신하기' },
  { type: 'info', title: '출고 지연 발생', value: '1건', desc: 'ASH-103 · 출고 예정일 초과 상태', cta: '배송 현황 보기' }];


  return (
    <div className="mr-card">
      <div className="mr-card__head">
        <div className="mr-card__title">
          오늘의 업무 알림
          <span className="mr-card__title-sub">2026년 5월 28일 기준</span>
        </div>
        <button className="mr-card__more" onClick={() => onNotReady('업무 알림 전체보기')}>
          전체보기
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </div>

      <div className="mr-work__grid">
        {tiles.map((t, i) =>
        <div key={i} className="mr-work__tile" onClick={() => onNotReady(t.cta)}>
            <div className="mr-work__tile-head">
              <span className={`mr-work__tile-dot mr-work__tile-dot--${t.type}`} />
              {t.title}
            </div>
            <div className={`mr-work__tile-value mr-work__tile-value--${t.type}`}>{t.value}</div>
            <div className="mr-work__tile-desc">{t.desc}</div>
            <div className="mr-work__tile-cta">
              {t.cta}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
            </div>
          </div>
        )}
      </div>

      <div className="mr-work__ai">
        <div className="mr-work__ai-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" /><circle cx="12" cy="12" r="4" /></svg>
        </div>
        <div className="mr-work__ai-body">
          <div className="mr-work__ai-title">
            AI 업무 도우미
            <span className="mr-work__ai-pill">BETA</span>
          </div>
          {!aiResult && !aiLoading &&
          <div className="mr-work__ai-text" style={{ color: 'var(--ec-text-tertiary)' }}>
              오늘의 업무를 AI가 우선순위 순으로 정리해 드릴까요?
            </div>
          }
          {aiLoading &&
          <div className="mr-work__ai-text" style={{ color: 'var(--ec-text-tertiary)' }}>분석 중...</div>
          }
          {aiResult &&
          <div className="mr-work__ai-text">{aiResult}</div>
          }
        </div>
        <button className="mr-work__ai-btn" onClick={analyze} disabled={aiLoading}>
          {aiLoading ? '분석 중...' : aiResult ? '다시 분석' : 'AI 분석'}
        </button>
      </div>
    </div>);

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
          <span className="mr-card__title-sub">수급자 이름 / L번호(장기요양번호)로 즉시 조회</span>
        </div>
      </div>

      <div className="mr-quick__row">
        <div className="ec-input-group" style={{ flex: 1 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--ec-text-quartiary)' }}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            placeholder="수급자 이름 또는 생년월일을 입력하세요 (예: 홍길동 / 480815)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && search()} />
          
        </div>
        <button className="ec-btn ec-btn--primary ec-btn--md" onClick={search} disabled={loading}>
          {loading ? '조회 중...' : '조회하기'}
        </button>
      </div>

      {recipient &&
      <div className="mr-quick__result">
          <div className="mr-quick__avatar">{recipient.name.charAt(0)}</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="mr-quick__name">{recipient.name}</span>
              <span className="ec-badge ec-badge--brand-outline">대여 가능</span>
            </div>
            <div className="mr-quick__grade">{recipient.grade}</div>
            <div className="mr-quick__gauge">
              <div className="mr-quick__gauge-bar">
                <div className="mr-quick__gauge-fill" style={{ width: `${pct}%` }} />
              </div>
              <div className="mr-quick__gauge-meta">
                <span>사용 {formatKRW(recipient.used)} ({pct}%)</span>
                <span>잔여 한도 <strong style={{ color: 'var(--ec-brand)' }}>{formatKRW(recipient.remain)}</strong> / {formatKRW(recipient.total)}</span>
              </div>
            </div>
          </div>
          <button className="ec-btn ec-btn--primary ec-btn--md" onClick={() => onNotReady('상품 담기')} style={{ flex: 'none' }}>
            상품 담기
          </button>
        </div>
      }
    </div>);

}

// ── 공지 + 자주쓰는 메뉴 ──────────────────────────────────────────
function NoticesLinks({ onNotReady }) {
  const ICONS = {
    search: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
    file: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>,
    cart: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" /></svg>,
    package: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 9.4 7.55 4.24M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>,
    chart: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10M12 20V4M6 20v-6" /></svg>,
    contract: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>,
    users: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3" /><circle cx="17" cy="10" r="2.5" /><path d="M3 19c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" /></svg>,
    monitor: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
  };

  return (
    <div className="mr-row-2col">
      <div className="mr-card" style={{ marginBottom: 0 }}>
        <div className="mr-card__head">
          <div className="mr-card__title">공지사항</div>
          <button className="mr-card__more" onClick={() => onNotReady('공지사항 전체')}>
            전체보기
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
          </button>
        </div>
        <div className="mr-notices__list">
          {NOTICES.map((n, i) =>
          <div key={i} className="mr-notices__item" onClick={() => onNotReady(n.title)}>
              <span className={`ec-badge ec-badge--${n.urgent ? 'danger' : 'grey'}-outline`} style={{ flex: 'none' }}>{n.tag}</span>
              <span className="mr-notices__title">{n.title}</span>
              <span className="mr-notices__date">{n.date}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mr-card" style={{ marginBottom: 0 }}>
        <div className="mr-card__head">
          <div className="mr-card__title">자주 쓰는 메뉴</div>
        </div>
        <div className="mr-quick-links">
          {QUICK_LINKS_DATA.map((q) =>
          <div key={q.label} className="mr-quick-link" onClick={() => onNotReady(q.label)}>
              <div className="mr-quick-link__icon">{ICONS[q.icon]}</div>
              <div className="mr-quick-link__label">{q.label}</div>
            </div>
          )}
        </div>
      </div>
    </div>);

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
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </div>

      <div className="mr-status__group">
        <div className="mr-status__group-label">주문 · 배송</div>
        {ORDER_STATS.map((s) =>
        <div key={s.label} className="mr-status__tile" onClick={() => onNotReady(s.label)} style={{ cursor: 'pointer' }}>
            <div className="mr-status__tile-label">{s.label}</div>
            <div className="mr-status__tile-value">{s.v}</div>
          </div>
        )}
      </div>

      <div className="mr-status__group">
        <div className="mr-status__group-label">계약 · 대여</div>
        {CONTRACT_STATS.map((s) =>
        <div key={s.label} className={`mr-status__tile ${s.alert ? 'is-alert' : ''}`} onClick={() => onNotReady(s.label)} style={{ cursor: 'pointer' }}>
            <div className="mr-status__tile-label">{s.label}</div>
            <div className="mr-status__tile-value">{s.v}</div>
          </div>
        )}
      </div>
    </div>);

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
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </div>

      <div>
        {REORDER_ITEMS.map((item) =>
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
        )}
      </div>
    </div>);

}

// ── 콘텐츠 루트 ───────────────────────────────────────────────────
function EcContent({ onNotReady }) {
  return (
    <main className="mr-content">
      <BannerRow onNotReady={onNotReady} />
      <WorkAlert onNotReady={onNotReady} />
      <QuickOrder onNotReady={onNotReady} />
      <NoticesLinks onNotReady={onNotReady} />
      <StatusDash onNotReady={onNotReady} />
      <QuickReorder onNotReady={onNotReady} />
    </main>);

}

Object.assign(window, { EcContent });