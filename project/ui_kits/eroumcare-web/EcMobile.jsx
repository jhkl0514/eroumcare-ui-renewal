// eslint-disable
// EroumCare — Mobile app recreation
function EcMobileApp() {
  const [screen, setScreen] = React.useState('list'); // 'list' | 'detail'
  const [selected, setSelected] = React.useState(null);

  if (screen === 'detail' && selected) {
    return <EcMobileDetail recipient={selected} onBack={() => setScreen('list')} />;
  }

  const recipients = window.RECIPIENTS || [];

  return (
    <div className="ec-mshell">
      <div className="ec-mheader">
        <button className="ec-mheader__back" aria-label="메뉴">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <div className="ec-mheader__title">수급자</div>
        <button className="ec-mheader__action" aria-label="검색">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </div>

      <div className="ec-mcontent">
        <div style={{display:'flex', gap:6, marginBottom:12, overflowX:'auto', paddingBottom:4}}>
          <button className="ec-chip ec-chip--active">전체 {recipients.length}</button>
          <button className="ec-chip">활성</button>
          <button className="ec-chip">검토중</button>
          <button className="ec-chip">대기</button>
          <button className="ec-chip">종료</button>
        </div>

        {recipients.slice(0,6).map((r,i) => {
          const s = STATUS_MAP[r.status];
          return (
            <div key={i} className="ec-mobile-list-item" onClick={() => { setSelected(r); setScreen('detail'); }}>
              <div className="ec-mobile-list-item__row">
                <div style={{display:'flex',alignItems:'center',gap:10}}>
                  <div className="ec-avatar" style={{width:36,height:36,fontSize:14}}>{r.name.charAt(0)}</div>
                  <div>
                    <div className="ec-mobile-list-item__name">{r.name}</div>
                    <div className="ec-mobile-list-item__meta">{r.age}세 · {r.grade}등급</div>
                  </div>
                </div>
                <span className={`ec-status ec-status--${s.cls}`}>{s.label}</span>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:8,fontSize:12,color:'var(--ec-text-tertiary)'}}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/></svg>
                <span>{r.contract}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="ec-mbottom">
        <button className="ec-btn ec-btn--primary ec-btn--lg">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
          수급자 등록하기
        </button>
      </div>
    </div>
  );
}

function EcMobileDetail({ recipient, onBack }) {
  const s = STATUS_MAP[recipient.status];
  return (
    <div className="ec-mshell">
      <div className="ec-mheader">
        <button className="ec-mheader__back" onClick={onBack} aria-label="뒤로">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div className="ec-mheader__title">{recipient.name}</div>
        <button className="ec-mheader__action" aria-label="더보기">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
        </button>
      </div>

      <div className="ec-mcontent">
        <div style={{background:'#fff',borderRadius:12,border:'1px solid var(--ec-border-default)',padding:'20px 16px',textAlign:'center',marginBottom:12}}>
          <div className="ec-avatar" style={{width:64,height:64,fontSize:22,margin:'0 auto 10px'}}>{recipient.name.charAt(0)}</div>
          <div style={{fontSize:18,fontWeight:800}}>{recipient.name}</div>
          <div style={{fontSize:13,color:'var(--ec-text-tertiary)',marginTop:4}}>{recipient.age}세 · {recipient.phone}</div>
          <div style={{display:'flex',gap:6,justifyContent:'center',marginTop:10}}>
            <span className="ec-badge ec-badge--brand-outline">{recipient.grade}등급</span>
            <span className={`ec-status ec-status--${s.cls}`}>{s.label}</span>
          </div>
        </div>

        <div style={{background:'#fff',borderRadius:12,border:'1px solid var(--ec-border-default)',padding:16,marginBottom:12}}>
          <h3 style={{margin:'0 0 12px',fontSize:14,fontWeight:700}}>계약 정보</h3>
          {[
            ['담당자', recipient.manager],
            ['계약 기간', recipient.contract],
            ['주소', '서울 종로구 창경궁로 00길 00'],
          ].map(([k,v],i,a) => (
            <div key={i} style={{display:'flex',padding:'10px 0',borderBottom:i<a.length-1?'1px solid var(--ec-border-default)':'none'}}>
              <div style={{width:80,fontSize:13,color:'var(--ec-text-tertiary)'}}>{k}</div>
              <div style={{fontSize:14,fontWeight:600,flex:1}}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{background:'#fff',borderRadius:12,border:'1px solid var(--ec-border-default)',padding:16}}>
          <h3 style={{margin:'0 0 12px',fontSize:14,fontWeight:700}}>임대 중인 복지용구</h3>
          {[{n:'전동침대 (3모터)',f:'₩ 120,000/월'},{n:'이동변기',f:'₩ 18,000/월'}].map((it,i,a)=>(
            <div key={i} style={{padding:'10px 0',borderBottom:i<a.length-1?'1px solid var(--ec-border-default)':'none',display:'flex',alignItems:'center'}}>
              <div style={{flex:1}}>
                <div style={{fontSize:14,fontWeight:700}}>{it.n}</div>
                <div style={{fontSize:12,color:'var(--ec-text-tertiary)',marginTop:2}}>임대중</div>
              </div>
              <div style={{fontSize:14,fontWeight:700,color:'var(--ec-brand)'}}>{it.f}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="ec-mbottom" style={{display:'flex',gap:8}}>
        <button className="ec-btn ec-btn--secondary ec-btn--lg" style={{flex:1}}>전화</button>
        <button className="ec-btn ec-btn--primary ec-btn--lg" style={{flex:2}}>정보 수정하기</button>
      </div>
    </div>
  );
}

Object.assign(window, { EcMobileApp, EcMobileDetail });
