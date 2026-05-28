// eslint-disable
// EroumCare UI Kit — main app with view switcher
function App() {
  const [view, setView] = React.useState('pc'); // 'pc' | 'mobile'
  const [screen, setScreen] = React.useState('recipients'); // 'dashboard' | 'recipients'
  const [detailOf, setDetailOf] = React.useState(null);

  return (
    <>
      <ViewSwitcher view={view} setView={setView}/>
      {view === 'pc' ? (
        <div className="ec-shell">
          <EcSidebar active={screen} onNavigate={setScreen}/>
          <div className="ec-shell__main">
            <EcHeader crumbs={
              screen === 'dashboard' ? ['홈', '대시보드'] :
              screen === 'recipients' ? ['수급자 관리', '수급자 목록'] :
              ['기타']
            }/>
            <div className="ec-shell__content">
              {screen === 'dashboard' && <EcDashboard/>}
              {screen === 'recipients' && <EcRecipientsScreen onOpenRow={setDetailOf}/>}
              {!['dashboard','recipients'].includes(screen) && <PlaceholderScreen label={screen}/>}
            </div>
          </div>
          <EcRecipientDetail recipient={detailOf} onClose={()=>setDetailOf(null)}/>
        </div>
      ) : (
        <div style={{minHeight:'100vh',background:'#E3E5F5',padding:'32px 16px',display:'flex',justifyContent:'center'}}>
          <div style={{
            borderRadius:32,overflow:'hidden',
            boxShadow:'0 24px 60px rgba(0,0,0,.18)',
            border:'10px solid #111',background:'#111',
          }}>
            <EcMobileApp/>
          </div>
        </div>
      )}
    </>
  );
}

function ViewSwitcher({ view, setView }) {
  return (
    <div style={{
      position:'fixed',bottom:20,left:'50%',transform:'translateX(-50%)',
      zIndex:200,background:'#fff',borderRadius:999,
      border:'1px solid var(--ec-border-default)',
      boxShadow:'var(--ec-shadow-3)',
      padding:4,display:'flex',gap:2,fontFamily:'var(--ec-font-family-base)'
    }}>
      {[['pc','PC · 1060'],['mobile','Mobile · 390']].map(([id,label]) => (
        <button key={id} onClick={()=>setView(id)} style={{
          padding:'8px 16px',borderRadius:999,border:'none',cursor:'pointer',
          fontSize:13,fontWeight:700,fontFamily:'inherit',
          background: view===id ? 'var(--ec-brand)' : 'transparent',
          color: view===id ? '#fff' : 'var(--ec-text-secondary)'
        }}>{label}</button>
      ))}
    </div>
  );
}

function PlaceholderScreen({ label }) {
  const names = {
    welfare: '복지용구', contracts: '계약 · 요양', settlement: '정산 관리', staff: '직원 관리'
  };
  return (
    <>
      <div className="ec-page-title">
        <h1>{names[label] || label}</h1>
        <span className="ec-page-title__sub">화면 구성 예정</span>
      </div>
      <div className="ec-section" style={{textAlign:'center',padding:'48px 20px',color:'var(--ec-text-tertiary)'}}>
        이 화면은 UI Kit 범위 밖입니다. 좌측에서 <b>대시보드</b> 또는 <b>수급자 관리</b>를 선택하세요.
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
