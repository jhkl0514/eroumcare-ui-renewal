// eslint-disable
// EroumCare — Top Header for PC
function EcHeader({ crumbs = ['수급자 관리', '수급자 목록'] }) {
  return (
    <header className="ec-shell__header">
      <div className="ec-shell__crumbs">
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            <span style={i === crumbs.length - 1 ? {color:'var(--ec-text-primary)', fontWeight:600} : null}>{c}</span>
            {i < crumbs.length - 1 && (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="ec-shell__header-actions">
        <div className="ec-toolbar__search" style={{minWidth:280}}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input placeholder="수급자 이름 · 주민번호 · 담당자로 검색" />
        </div>

        <button className="ec-header-icon-btn" aria-label="알림">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
          <span style={{position:'absolute',width:8,height:8,borderRadius:999,background:'var(--ec-danger-500)',transform:'translate(8px,-8px)',border:'1.5px solid #fff'}}/>
        </button>
        <button className="ec-header-icon-btn" aria-label="도움말">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 1-1 1.7"/><circle cx="12" cy="17" r=".5" fill="currentColor"/></svg>
        </button>

        <div style={{width:1,height:20,background:'var(--ec-border-default)',margin:'0 4px'}}/>

        <div className="ec-avatar" title="박요양 관리자">박</div>
        <div style={{display:'flex',flexDirection:'column',lineHeight:1.2}}>
          <div style={{fontSize:13, fontWeight:700}}>박요양 관리자</div>
          <div style={{fontSize:11, color:'var(--ec-text-tertiary)'}}>이로움 재가센터</div>
        </div>
      </div>
    </header>
  );
}

Object.assign(window, { EcHeader });
