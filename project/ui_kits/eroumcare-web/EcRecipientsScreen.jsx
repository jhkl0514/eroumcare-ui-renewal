// eslint-disable
// EroumCare — Recipients list screen (PC)
const RECIPIENTS = [
  { name: '김이로', age: 78, grade: 3, phone: '010-1234-5678', contract: '2024.03.01 ~ 2025.02.28', manager: '박요양', status: 'active' },
  { name: '이케어', age: 82, grade: 2, phone: '010-2345-6789', contract: '2024.02.15 ~ 2025.01.14', manager: '정보호', status: 'review' },
  { name: '박돌봄', age: 71, grade: 4, phone: '010-3456-7890', contract: '2023.11.01 ~ 2024.10.31', manager: '김이수', status: 'pending' },
  { name: '최시니', age: 85, grade: 5, phone: '010-4567-8901', contract: '2024.01.10 ~ 2024.12.31', manager: '박요양', status: 'closed' },
  { name: '정안심', age: 76, grade: 3, phone: '010-5678-9012', contract: '2024.04.01 ~ 2025.03.31', manager: '정보호', status: 'active' },
  { name: '강건강', age: 79, grade: 2, phone: '010-6789-0123', contract: '2024.03.15 ~ 2025.03.14', manager: '박요양', status: 'active' },
  { name: '한요양', age: 88, grade: 1, phone: '010-7890-1234', contract: '2024.02.01 ~ 2025.01.31', manager: '김이수', status: 'rejected' },
  { name: '조활력', age: 74, grade: 4, phone: '010-8901-2345', contract: '2024.03.20 ~ 2025.03.19', manager: '정보호', status: 'active' },
];

const STATUS_MAP = {
  active:   { label: '활성',    cls: 'active' },
  review:   { label: '검토중',  cls: 'review' },
  pending:  { label: '대기',    cls: 'pending' },
  closed:   { label: '종료',    cls: 'closed' },
  rejected: { label: '반려',    cls: 'rejected' },
};

function EcRecipientsScreen({ onOpenRow = () => {} }) {
  const [filter, setFilter] = React.useState('all');
  const [selected, setSelected] = React.useState([]);
  const filtered = filter === 'all' ? RECIPIENTS : RECIPIENTS.filter(r => r.status === filter);
  const allSelected = filtered.length > 0 && filtered.every(r => selected.includes(r.name));

  return (
    <>
      <div className="ec-page-title">
        <h1>수급자 관리</h1>
        <span className="ec-page-title__sub">총 {RECIPIENTS.length}명 · 활성 {RECIPIENTS.filter(r=>r.status==='active').length}명</span>
        <div style={{marginLeft:'auto', display:'flex', gap:8}}>
          <button className="ec-btn ec-btn--neutral ec-btn--md">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
            내보내기
          </button>
          <button className="ec-btn ec-btn--primary ec-btn--md">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
            수급자 등록하기
          </button>
        </div>
      </div>

      <div className="ec-section" style={{padding:16}}>
        <div className="ec-toolbar">
          <button className={`ec-chip ${filter==='all'?'ec-chip--active':''}`} onClick={()=>setFilter('all')}>전체 {RECIPIENTS.length}</button>
          <button className={`ec-chip ${filter==='active'?'ec-chip--active':''}`} onClick={()=>setFilter('active')}>활성</button>
          <button className={`ec-chip ${filter==='review'?'ec-chip--active':''}`} onClick={()=>setFilter('review')}>검토중</button>
          <button className={`ec-chip ${filter==='pending'?'ec-chip--active':''}`} onClick={()=>setFilter('pending')}>대기</button>
          <button className={`ec-chip ${filter==='closed'?'ec-chip--active':''}`} onClick={()=>setFilter('closed')}>종료</button>

          <div style={{flex:1}}/>

          <div className="ec-toolbar__search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input placeholder="이름·주민번호 검색"/>
          </div>
        </div>

        <table className="ec-table">
          <thead>
            <tr>
              <th style={{width:40}}>
                <input type="checkbox" checked={allSelected} onChange={e=>{
                  setSelected(e.target.checked ? filtered.map(r=>r.name) : []);
                }}/>
              </th>
              <th>성함</th>
              <th>연령</th>
              <th>등급</th>
              <th>연락처</th>
              <th>계약 기간</th>
              <th>담당자</th>
              <th>상태</th>
              <th style={{width:40}}></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r,i) => {
              const isOn = selected.includes(r.name);
              return (
                <tr key={i} style={{cursor:'pointer'}} onClick={()=>onOpenRow(r)}>
                  <td onClick={e=>e.stopPropagation()}>
                    <input type="checkbox" checked={isOn} onChange={e=>{
                      setSelected(isOn ? selected.filter(n=>n!==r.name) : [...selected, r.name]);
                    }}/>
                  </td>
                  <td><b>{r.name}</b></td>
                  <td>{r.age}세</td>
                  <td><span className="ec-badge ec-badge--brand-outline">{r.grade}등급</span></td>
                  <td style={{fontFamily:'SF Mono, Menlo, monospace', fontSize:13}}>{r.phone}</td>
                  <td style={{color:'var(--ec-text-tertiary)'}}>{r.contract}</td>
                  <td>{r.manager}</td>
                  <td>
                    <span className={`ec-status ec-status--${STATUS_MAP[r.status].cls}`}>
                      {STATUS_MAP[r.status].label}
                    </span>
                  </td>
                  <td onClick={e=>e.stopPropagation()}>
                    <button className="ec-header-icon-btn" style={{width:32,height:32}} aria-label="더보기">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="ec-pager">
          <button>‹</button>
          <button className="is-active">1</button>
          <button>2</button>
          <button>3</button>
          <button>›</button>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { EcRecipientsScreen, RECIPIENTS, STATUS_MAP });
