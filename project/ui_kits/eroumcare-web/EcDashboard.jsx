// eslint-disable
// EroumCare — Dashboard screen (PC)
function EcDashboard() {
  const stats = [
    { label: '활성 수급자', value: '142', delta: '+6', up: true, brand: true },
    { label: '이번 달 계약 종료', value: '8', delta: '-2', up: false },
    { label: '임대 중인 복지용구', value: '89', delta: '+4', up: true },
    { label: '이번 달 정산 예정', value: '₩ 8,420,000', delta: '+12.4%', up: true },
  ];

  const recent = [
    { who: '김이로', what: '계약 갱신 요청', when: '10분 전', tag: 'action', tagColor: 'caution' },
    { who: '이케어', what: '복지용구 반납 완료 (전동침대)', when: '1시간 전', tag: '반납', tagColor: 'success' },
    { who: '박돌봄', what: '등급 심사 결과 등록됨 · 3등급', when: '3시간 전', tag: '심사', tagColor: 'info' },
    { who: '최시니', what: '정산 내역 승인 대기', when: '어제', tag: '대기', tagColor: 'caution' },
  ];

  return (
    <>
      <div className="ec-page-title">
        <h1>대시보드</h1>
        <span className="ec-page-title__sub">2026년 4월 24일 · 이로움 재가센터</span>
      </div>

      <div className="ec-stat-grid">
        {stats.map(s => (
          <div key={s.label} className={`ec-stat ${s.brand ? 'ec-stat--brand' : ''}`}>
            <div className="ec-stat__label">{s.label}</div>
            <div className="ec-stat__value">{s.value}</div>
            <div className={`ec-stat__delta ${s.up ? 'up' : 'down'}`}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {s.up ? <path d="m6 15 6-6 6 6"/> : <path d="m6 9 6 6 6-6"/>}
              </svg>
              {s.delta}<span style={{color:'var(--ec-text-quartiary)',marginLeft:4}}>vs 지난 달</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:16}}>
        <div className="ec-section" style={{marginBottom:0}}>
          <div className="ec-section__title">
            <h2>월별 정산 추이</h2>
            <div style={{display:'flex',gap:6}}>
              <button className="ec-chip ec-chip--active">월</button>
              <button className="ec-chip">주</button>
              <button className="ec-chip">일</button>
            </div>
          </div>
          <EcMiniChart />
        </div>

        <div className="ec-section" style={{marginBottom:0}}>
          <div className="ec-section__title">
            <h2>최근 활동</h2>
            <button className="ec-btn ec-btn--tertiary ec-btn--sm">모두 보기</button>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            {recent.map((r,i) => (
              <div key={i} style={{display:'flex',gap:10,alignItems:'flex-start',padding:'10px 0',borderBottom: i < recent.length-1 ? '1px solid var(--ec-border-default)' : 'none'}}>
                <div className="ec-avatar" style={{width:32,height:32,fontSize:12}}>{r.who.charAt(0)}</div>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontSize:14, fontWeight:600}}>{r.who}</div>
                  <div style={{fontSize:13, color:'var(--ec-text-tertiary)', marginTop:2}}>{r.what}</div>
                  <div style={{fontSize:11, color:'var(--ec-text-quartiary)', marginTop:4}}>{r.when}</div>
                </div>
                <span className={`ec-badge ec-badge--${r.tagColor}-outline ec-badge--pill`}>
                  <span className={`ec-badge-dot ec-badge-dot--${r.tagColor}`}></span>{r.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function EcMiniChart() {
  const data = [4.2, 5.1, 4.8, 6.2, 7.1, 6.5, 7.8, 8.2, 7.6, 8.4, 8.1, 8.42];
  const max = Math.max(...data);
  const months = ['5','6','7','8','9','10','11','12','1','2','3','4'];
  return (
    <div>
      <div style={{display:'flex',alignItems:'flex-end',gap:8, height:180, padding:'0 4px'}}>
        {data.map((v,i) => (
          <div key={i} style={{flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:6}}>
            <div style={{fontSize:10, color:'var(--ec-text-quartiary)', fontWeight:600}}>₩{v.toFixed(1)}M</div>
            <div style={{
              width:'100%', maxWidth:28,
              height: `${(v/max)*140}px`,
              background: i === data.length-1 ? 'var(--ec-brand)' : 'var(--ec-brand-sub)',
              borderRadius: 4,
              transition: 'background .12s'
            }}/>
            <div style={{fontSize:11, color:'var(--ec-text-tertiary)'}}>{months[i]}월</div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { EcDashboard });
