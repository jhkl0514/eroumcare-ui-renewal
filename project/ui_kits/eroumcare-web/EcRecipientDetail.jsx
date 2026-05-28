// eslint-disable
// EroumCare — Recipient Detail drawer (PC) + shared overlay
function EcRecipientDetail({ recipient, onClose }) {
  if (!recipient) return null;
  const s = STATUS_MAP[recipient.status];
  return (
    <>
      <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.5)',zIndex:100}} onClick={onClose}/>
      <aside style={{
        position:'fixed',top:0,right:0,height:'100vh',width:480,background:'#fff',
        zIndex:101,boxShadow:'var(--ec-shadow-5-left)',display:'flex',flexDirection:'column'
      }}>
        <header style={{padding:'18px 20px',borderBottom:'1px solid var(--ec-border-default)',display:'flex',alignItems:'center',gap:12}}>
          <div className="ec-avatar" style={{width:40,height:40,fontSize:14}}>{recipient.name.charAt(0)}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:18,fontWeight:800,letterSpacing:'-0.01em'}}>{recipient.name} <span style={{fontSize:13,fontWeight:500,color:'var(--ec-text-tertiary)'}}>· {recipient.age}세</span></div>
            <div style={{marginTop:4,display:'flex',gap:6}}>
              <span className="ec-badge ec-badge--brand-outline">{recipient.grade}등급</span>
              <span className={`ec-status ec-status--${s.cls}`}>{s.label}</span>
            </div>
          </div>
          <button className="ec-header-icon-btn" onClick={onClose} aria-label="닫기">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </header>

        <div className="ec-tabs" style={{padding:'0 20px',borderBottom:'1px solid var(--ec-border-default)'}} role="tablist">
          <button className="ec-tab" aria-selected="true">기본 정보</button>
          <button className="ec-tab" aria-selected="false">계약 · 요양</button>
          <button className="ec-tab" aria-selected="false">복지용구</button>
          <button className="ec-tab" aria-selected="false">정산</button>
        </div>

        <div style={{flex:1, overflowY:'auto', padding:'20px'}}>
          <DetailBlock title="기본 정보" rows={[
            ['성함', recipient.name],
            ['연령', `${recipient.age}세`],
            ['연락처', recipient.phone],
            ['주소', '서울 종로구 창경궁로 00길 00'],
          ]}/>
          <DetailBlock title="요양 등급" rows={[
            ['등급', `${recipient.grade}등급`],
            ['인정 유효기간', recipient.contract],
            ['담당자', recipient.manager],
          ]}/>
          <DetailBlock title="임대 중인 복지용구" items={[
            { name: '전동침대 (3모터)', from: '2024.03.01', fee: '₩ 120,000 / 월', state: 'active' },
            { name: '이동변기', from: '2024.03.01', fee: '₩ 18,000 / 월', state: 'active' },
          ]}/>
        </div>

        <footer style={{padding:'16px 20px',borderTop:'1px solid var(--ec-border-default)',display:'flex',gap:8,justifyContent:'flex-end'}}>
          <button className="ec-btn ec-btn--neutral ec-btn--md">계약 이력</button>
          <button className="ec-btn ec-btn--primary ec-btn--md">정보 수정하기</button>
        </footer>
      </aside>
    </>
  );
}

function DetailBlock({ title, rows, items }) {
  return (
    <section style={{marginBottom:20}}>
      <h3 style={{margin:'0 0 10px',fontSize:13,fontWeight:700,color:'var(--ec-text-tertiary)',textTransform:'uppercase',letterSpacing:'0.02em'}}>{title}</h3>
      {rows && (
        <div style={{display:'flex',flexDirection:'column',gap:2,border:'1px solid var(--ec-border-default)',borderRadius:8,overflow:'hidden'}}>
          {rows.map(([k,v],i) => (
            <div key={i} style={{display:'flex',padding:'12px 14px',borderBottom:i<rows.length-1?'1px solid var(--ec-border-default)':'none',background:i%2?'#FAFAFA':'#fff'}}>
              <div style={{width:110,fontSize:13,color:'var(--ec-text-tertiary)'}}>{k}</div>
              <div style={{fontSize:14,fontWeight:600}}>{v}</div>
            </div>
          ))}
        </div>
      )}
      {items && (
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          {items.map((it,i) => (
            <div key={i} style={{border:'1px solid var(--ec-border-default)',borderRadius:8,padding:'12px 14px',display:'flex',alignItems:'center',gap:12}}>
              <div style={{flex:1}}>
                <div style={{fontSize:14,fontWeight:700}}>{it.name}</div>
                <div style={{fontSize:12,color:'var(--ec-text-tertiary)',marginTop:2}}>임대 시작 · {it.from}</div>
              </div>
              <div style={{fontSize:13,fontWeight:700,color:'var(--ec-brand)'}}>{it.fee}</div>
              <span className="ec-status ec-status--active">임대중</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

Object.assign(window, { EcRecipientDetail, DetailBlock });
