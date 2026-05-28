// eslint-disable
// EroumCare Main · SNB / LNB
// 구조는 스크린샷 기준, 디자인은 이로움케어 DS

const NAV_DATA = [
{
  key: 'sale', label: '판매',
  items: [
  { label: '급여상품(판매)' },
  { label: '급여상품(대여)' },
  { label: '비급여상품' },
  { label: '장애인보장구' },
  { label: '부품' }]

},
{
  key: 'rent', label: '대여 (플러스+)',
  items: [
  { label: '플러스+(대대여)' },
  { label: '이용 현황' },
  { label: '정산 내역' }]

},
{
  key: 'op', label: '사업소 운영관리',
  items: [
  { label: '주문/배송 관리', badge: 'N', alert: true },
  { label: '자주 구매한 상품', ai: true, newBadge: true },
  { label: '수급자 관리' },
  { label: '수급자 계약서관리' },
  { label: '상품 재고관리' },
  { label: '보유 급여상품 관리' },
  { label: '정산내역' }]

},
{
  key: 'careapp', label: '돌봄앱 운영관리',
  items: [
  { label: '수급자 상담관리' },
  { label: '수급자 주문요청관리' },
  { label: '돌봄앱 추천링크 관리' }]

},
{
  key: 'cs', label: '고객지원',
  items: [
  { label: '공지사항' },
  { label: '이벤트' },
  { label: '자주하는질문' },
  { label: '1:1문의하기' },
  { label: '원격지원서비스' },
  { label: '운영 자료실' },
  { label: '복지용구 뉴스' }]

}];


const QUICK_ACTIONS = [
{ label: '간편조회' },
{ label: '간편제안' },
{ label: '간편주문' },
{ label: '간편계약' }];


const BOTTOM_LINKS = [
{ label: '카탈로그', icon: 'file' },
{ label: '통장사본', icon: 'book' },
{ label: '사업자등록증', icon: 'cert' },
{ label: '원격지원', icon: 'monitor' }];


const BOTTOM_ICONS = {
  file: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>,
  book: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>,
  cert: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 10h18" /><path d="M8 14h4" /></svg>,
  monitor: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
};

function EcSnb({ active = '주문/배송 관리', onNavigate = () => {}, onNotReady, cartCount = 1 }) {
  const [open, setOpen] = React.useState({ sale: true, rent: false, op: true, careapp: false, cs: false });
  const toggle = (k) => setOpen((prev) => ({ ...prev, [k]: !prev[k] }));

  return (
    <aside className="mr-snb">
      {/* 사용자 카드 (그레이 톤) */}
      <div className="mr-snb__user">
        <div className="mr-snb__user-row">
          <div className="mr-snb__user-avatar">이</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="mr-snb__user-name">이로움복지용구&nbsp;님</div>
          </div>
        </div>

        {/* 사업소 장바구니 (강조) */}
        <button className="mr-snb__user-cart" onClick={() => onNotReady('사업소 장바구니')} style={{ backgroundColor: "rgb(255, 255, 255)" }}>
          <span className="mr-snb__user-cart-label" style={{ color: "rgb(26, 26, 26)" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "rgb(26, 26, 26)" }}><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" /></svg>
            사업소 장바구니
            <span className="mr-snb__user-cart-count" style={{ backgroundColor: "rgb(229, 57, 53)" }}>{cartCount}건</span>
          </span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "rgb(26, 26, 26)" }}><path d="m9 6 6 6-6 6" /></svg>
        </button>

        {/* 회원정보 수정 (약한 위계) */}
        <button className="mr-snb__user-edit" onClick={() => onNotReady('회원정보 수정')}>
          회원정보 수정
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </div>

      {/* 고객센터 (2개) */}
      <div className="mr-snb__centers">
        <div className="mr-snb__center">
          <div className="mr-snb__center-label">이로움 고객센터</div>
          <div className="mr-snb__center-tel">1533-5088</div>
        </div>
        <div className="mr-snb__center">
          <div className="mr-snb__center-label">플러스+(대대여) 고객센터</div>
          <div className="mr-snb__center-tel" style={{ color: "rgb(42, 52, 160)" }}>1588-4624</div>
        </div>
      </div>

      {/* 간편 액션 4-grid */}
      <div className="mr-snb__quick-actions">
        {QUICK_ACTIONS.map((q) =>
        <button key={q.label} className="mr-snb__quick-action" onClick={() => onNotReady(q.label)} style={{ borderWidth: "1px", borderStyle: "solid", backgroundColor: "rgb(255, 255, 255)" }}>
            {q.label}
          </button>
        )}
      </div>

      {/* 네비게이션 그룹 */}
      <nav className="mr-snb__nav">
        {NAV_DATA.map((group) =>
        <div key={group.key} className="mr-snb__group">
            <button
            className={`mr-snb__group-header ${open[group.key] ? '' : 'is-collapsed'}`}
            onClick={() => toggle(group.key)}>
            
              <span>{group.label}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            {open[group.key] &&
          <div className="mr-snb__group-items">
                {group.items.map((item) =>
            <button
              key={item.label}
              className={`mr-snb__item ${active === item.label ? 'is-active' : ''}`}
              onClick={() => {onNavigate(item.label);onNotReady(item.label);}}>
              
                    <span className="mr-snb__item-label">{item.label}</span>
                    <span className="mr-snb__item-flags">
                      {item.ai && <span className="mr-snb__flag mr-snb__flag--ai">AI</span>}
                      {item.newBadge && <span className="mr-snb__flag mr-snb__flag--new-dot">N</span>}
                      {item.badge &&
                <span className={`mr-snb__flag ${item.alert ? 'mr-snb__flag--alert' : 'mr-snb__flag--badge'}`}>{item.badge}</span>
                }
                    </span>
                  </button>
            )}
              </div>
          }
          </div>
        )}
      </nav>

      {/* 원격지원 서비스 카드 */}
      <div className="mr-snb__remote">
        <div className="mr-snb__remote-head">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
          <span>원격지원 서비스</span>
        </div>
        <div className="mr-snb__remote-desc">전문 상담원이 화면을 직접 보며 문제를 해결해드립니다.</div>
        <button className="mr-snb__remote-cta" onClick={() => onNotReady('원격지원 서비스')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /></svg>
          서비스 시작하기
        </button>
      </div>

      {/* 하단 4-grid 링크 */}
      <div className="mr-snb__bottom-grid">
        {BOTTOM_LINKS.map((b) =>
        <button key={b.label} className="mr-snb__bottom-link" onClick={() => onNotReady(b.label)}>
            {BOTTOM_ICONS[b.icon]}
            <span>{b.label}</span>
          </button>
        )}
      </div>
    </aside>);

}

Object.assign(window, { EcSnb });