// eslint-disable
// EroumCare — Sidebar (PC GNB)
function EcSidebar({ active = 'recipients', onNavigate = () => {} }) {
  const Icon = ({ d, fill }) => (
    <svg className="ec-nav-item__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {d}
    </svg>
  );

  const nav = [
    { id: 'dashboard', label: '대시보드', icon: (
      <Icon d={<><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></>} />
    )},
    { id: 'recipients', label: '수급자 관리', badge: 24, icon: (
      <Icon d={<><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-3.5 4-5 7-5s6 1.5 7 5"/></>} />
    )},
    { id: 'welfare', label: '복지용구', icon: (
      <Icon d={<><path d="M4 7h16l-1.5 11a2 2 0 0 1-2 1.75H7.5A2 2 0 0 1 5.5 18L4 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></>} />
    )},
    { id: 'contracts', label: '계약 · 요양', icon: (
      <Icon d={<><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></>} />
    )},
    { id: 'settlement', label: '정산 관리', icon: (
      <Icon d={<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/></>} />
    )},
    { id: 'staff', label: '직원 관리', icon: (
      <Icon d={<><circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 19c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5"/><path d="M15 19c.5-2 1.8-3.2 3.5-3.2S21.5 17 22 19"/></>} />
    )},
  ];

  return (
    <aside className="ec-shell__sidebar">
      <div className="ec-shell__logo">
        <img src="../../assets/logo-wordmark.svg" alt="이로움Care"/>
        <span style={{fontSize:11, color:'var(--ec-text-quartiary)', fontWeight:600}}>Care</span>
      </div>

      <div className="ec-shell__section-title">주요 메뉴</div>
      <nav className="ec-shell__nav">
        {nav.map(n => (
          <React.Fragment key={n.id}>
            <button
              className={`ec-nav-item ${active === n.id ? 'is-active' : ''}`}
              onClick={() => onNavigate(n.id)}
            >
              {n.icon}<span>{n.label}</span>
              {n.badge && <span className="ec-nav-item__badge">{n.badge}</span>}
            </button>
            {active === n.id && n.id === 'recipients' && (
              <div className="ec-nav-children">
                <div className="ec-nav-child is-active">수급자 목록</div>
                <div className="ec-nav-child">신규 등록</div>
                <div className="ec-nav-child">등급 변경 이력</div>
              </div>
            )}
          </React.Fragment>
        ))}
      </nav>

      <div className="ec-shell__section-title">설정</div>
      <nav className="ec-shell__nav">
        <button className="ec-nav-item">
          <svg className="ec-nav-item__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.1a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.1a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.1a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.1a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
          <span>환경 설정</span>
        </button>
      </nav>

      <div className="ec-shell__foot">ⓒEroumcare All rights reserved.</div>
    </aside>
  );
}

Object.assign(window, { EcSidebar });
