// eslint-disable
// EroumCare Main · GNB (3-tier: utility / main / category nav) + Mega menu

const RECENT_SEARCH = ['요실금팬티', '이동변기', '목욕의자', '수동휠체어'];
const RANK_TERMS = [
'전동침대', '안전손잡이', '목욕의자', '수동휠체어', '이동변기', '지팡이', '욕창예방매트', '미끄럼방지매트'];


// 카테고리 네비 (3단 GNB 하단)
const CATEGORY_NAV = ['판매상품', '대여상품', '설치서비스', '장애인보장구', '부품', '비급여상품'];

// 메가메뉴 데이터 (스크린샷 기준)
const MEGA_DATA = {
  '복지용구': [
  { title: '판매상품', items: ['이동변기', '목욕의자', '미끄럼방지매트', '미끄럼방지양말', '간이변기', '지팡이', '욕창예방매트리스', '욕창예방방석', '성인용보행기', '경사로(실내용)', '수동휠체어', '전동침대', '수동침대', '욕창예방매트리스', '이동욕조', '목욕리프트', '배회감지기', '경사로(실외용)', '추천 안전손잡이'] },
  { title: '대여상품', items: ['침대', '휠체어', '실외경사로', '침대', '휠체어', '욕창예방매트리스'] },
  { title: '장애인보장구', items: ['수동휠체어 보조기기', '욕창예방매트리스 보조기기', '이동식전동리프트 보조기기'] },
  { title: '비급여상품', items: ['영양식', '건강식품', '이동변기', '목욕의자', '미끄럼방지양말', '요실금팬티', '경사로'] }],

  '운영관리': [
  { title: '주문관리', items: ['장바구니', '주문/배송 관리', '수급자 관리', '수급자 계약서관리', '상품 재고관리'] },
  { title: '대여상품관리', items: ['이용 현황', '정산 내역'] },
  { title: '돌봄앱 관리', items: ['수급자 상담관리', '수급자 주문요청관리', '돌봄앱 추천링크 관리'] },
  { title: '간편서비스', items: ['간편조회', '간편제안', '간편주문', '간편계약'] },
  { title: '마이페이지', items: ['회원정보 수정', '계정 관리', '배송 정보', '서비스 정보'] },
  { title: '고객지원', items: ['공지사항', '이벤트', '자주하는질문', '1:1문의하기', '원격지원서비스', '운영 자료실', '복지용구 뉴스', '샘플신청', '카탈로그', '통장사본/사업자등록증'] }]

};

// ── 검색바 ───────────────────────────────────────────────────────
function GnbSearch({ onNotReady }) {
  const [focused, setFocused] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [recent, setRecent] = React.useState(RECENT_SEARCH);
  const wrapRef = React.useRef(null);

  React.useEffect(() => {
    const handler = (e) => {if (wrapRef.current && !wrapRef.current.contains(e.target)) setFocused(false);};
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const submit = (term) => {
    const val = (term || query).trim();
    if (!val) return;
    setRecent((prev) => [val, ...prev.filter((r) => r !== val)].slice(0, 6));
    setQuery('');
    setFocused(false);
    onNotReady && onNotReady('검색');
  };
  const removeOne = (e, term) => {e.stopPropagation();setRecent((prev) => prev.filter((r) => r !== term));};

  return (
    <div className="mr-gnb__search" ref={wrapRef}>
      <svg className="mr-gnb__search-leadicon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input
        type="text"
        className="mr-gnb__search-input"
        placeholder="요실금팬티"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onKeyDown={(e) => e.key === 'Enter' && submit()} />
      
      {query &&
      <button className="mr-gnb__search-clear" onClick={() => setQuery('')} aria-label="입력 지우기">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" /></svg>
        </button>
      }
      <button type="button" className="mr-gnb__search-btn" onClick={() => submit()}>검색</button>

      {focused &&
      <div className="mr-gnb__search-panel">
          <div className="mr-gnb__search-section-title">
            <span>최근 검색어</span>
            {recent.length > 0 &&
          <button className="mr-gnb__search-tag" style={{ padding: '0 4px', background: 'none' }}
          onClick={() => setRecent([])}>전체 삭제</button>
          }
          </div>
          <div className="mr-gnb__search-tags">
            {recent.length === 0 ?
          <span style={{ fontSize: 13, color: 'var(--ec-text-quartiary)', padding: '4px 0' }}>최근 검색어가 없습니다</span> :
          recent.map((term) =>
          <button key={term} className="mr-gnb__search-tag" onClick={() => submit(term)}>
                {term}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" onClick={(e) => removeOne(e, term)}><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
          )}
          </div>
          <div className="mr-gnb__search-section-title">
            <span>인기 검색어</span>
            <span style={{ fontSize: 11, color: 'var(--ec-text-quartiary)', fontWeight: 400 }}>오늘 14:00 기준</span>
          </div>
          <div className="mr-gnb__search-rank">
            {RANK_TERMS.map((term, i) =>
          <div key={term} className="mr-gnb__search-rank-row" onClick={() => submit(term)}>
                <span className={`mr-gnb__search-rank-num ${i > 2 ? 'dim' : ''}`}>{i + 1}</span>
                <span style={{ color: 'var(--ec-text-primary)' }}>{term}</span>
              </div>
          )}
          </div>
        </div>
      }
    </div>);

}

// ── GNB 본체 ─────────────────────────────────────────────────────
function EcGnb({ orderCount = 13, cartCount = 1, dashboard = [], onMega, megaOpen, megaTab, setMegaTab, onMegaClose, onNotReady, onToast }) {
  const [benefitOn, setBenefitOn] = React.useState(false);

  const DASH_ICONS = {
    confirm: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>,
    prep: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 9.4 7.55 4.24" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>,
    ship: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 17h4V5H2v12h3" /><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5" /><circle cx="7.5" cy="17.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></svg>,
    done: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7" /><path d="M3 7l3-3h12l3 3" /><path d="M8 12v4a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4" /></svg>
  };

  return (
    <React.Fragment>
      {/* 1단: 유틸 바 */}
      <div className="mr-gnb-util">
        <div className="mr-inner mr-gnb-util__inner">
          <div className="mr-gnb-util__left" />
          <div className="mr-gnb-util__right">
            <button className="mr-gnb-util__btn" onClick={() => onNotReady('로그아웃')}>로그아웃</button>
            <button className="mr-gnb-util__btn" onClick={() => onNotReady('이벤트/기획전')}>이벤트/기획전</button>
            <button className="mr-gnb-util__btn" onClick={() => onNotReady('샘플신청')}>샘플신청</button>
            <button
              className="mr-gnb-util__toggle"
              onClick={() => {setBenefitOn((v) => !v);onToast && onToast(`급여가 안내 ${!benefitOn ? 'ON' : 'OFF'}`);}}
              aria-pressed={benefitOn}>
              
              <span>급여가 안내</span>
              <span className={`mr-toggle ${benefitOn ? 'is-on' : ''}`}><span className="mr-toggle__thumb" /></span>
            </button>
          </div>
        </div>
      </div>

      {/* 2단: 메인 (Logo + Search + Icons) */}
      <header className="mr-gnb">
        <div className="mr-inner mr-gnb__inner">
          <a href="#" className="mr-gnb__logo" onClick={(e) => {e.preventDefault();onToast && onToast('이미 메인 화면입니다');}}>
            <img src="../../assets/logo-eroum.svg" alt="이로움케어" />
          </a>

          <GnbSearch onNotReady={onNotReady} />

          <div className="mr-gnb__actions">
            {dashboard.map((d) =>
            <button key={d.key} className="mr-gnb__pill" onClick={() => onNotReady(d.label)}>
                <span className="mr-gnb__pill-icon">
                  {DASH_ICONS[d.key]}
                  {d.count > 0 && <small style={{ backgroundColor: "rgb(85, 85, 85)" }}>{d.count}</small>}
                </span>
                <span className="mr-gnb__pill-label">{d.label}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 3단: 카테고리 네비 */}
      <nav className="mr-gnb-cat">
        <div className="mr-inner mr-gnb-cat__inner">
          <button className="mr-gnb-cat__mega" onClick={onMega} aria-expanded={megaOpen}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            <span>전체 카테고리</span>
          </button>
          <div className="mr-gnb-cat__items">
            {CATEGORY_NAV.map((c) =>
            <button key={c} className="mr-gnb-cat__item" onClick={() => onNotReady(c)}>{c}</button>
            )}
          </div>
          <button className="mr-gnb-cat__help" onClick={() => onNotReady('이로움이 궁금해요')}>
            이로움이 궁금해요?
          </button>
        </div>

        {/* 메가 메뉴: nav 안쪽 absolute로 위치 → GNB 3단 바로 아래에 딱 붙음 */}
        {megaOpen &&
        <React.Fragment>
            <div className="mr-mega-overlay" onClick={onMegaClose} />
            <div className="mr-mega">
              <div className="mr-inner mr-mega__inner">
                <div className="mr-mega__bar">
                  <div className="mr-mega__tabs">
                    {Object.keys(MEGA_DATA).map((key) =>
                  <button
                    key={key}
                    className={`mr-mega__tab ${megaTab === key ? 'is-active' : ''}`}
                    onClick={() => setMegaTab(key)}>
                    {key}</button>
                  )}
                  </div>
                  <button className="mr-mega__close" onClick={onMegaClose} aria-label="메가메뉴 닫기">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
                  </button>
                </div>
                <div className={`mr-mega__cols mr-mega__cols--${MEGA_DATA[megaTab].length}`}>
                  {MEGA_DATA[megaTab].map((col) =>
                <div key={col.title} className="mr-mega__col">
                      <div className="mr-mega__col-title">{col.title}</div>
                      <div className="mr-mega__col-list">
                        {col.items.map((item, i) =>
                    <button key={col.title + i} className="mr-mega__col-link" onClick={() => onNotReady(item)}>{item}</button>
                    )}
                      </div>
                    </div>
                )}
                </div>
              </div>
            </div>
          </React.Fragment>
        }
      </nav>
    </React.Fragment>);

}

Object.assign(window, { EcGnb });