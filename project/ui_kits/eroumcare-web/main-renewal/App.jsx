// eslint-disable
// EroumCare Main · App root (모달 / 토스트 / 전역 상태)

function NotReadyModal({ open, label, onClose }) {
  if (!open) return null;
  return (
    <div className="mr-modal-scrim" onClick={onClose}>
      <div className="mr-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="mr-modal-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>
          </svg>
        </div>
        <div className="mr-modal-title">준비중입니다</div>
        <div className="mr-modal-desc">
          {label ? <><b style={{color:'var(--ec-text-primary)'}}>{label}</b> 기능은 준비 중입니다.<br/>곧 만나보실 수 있어요.</> : '곧 만나보실 수 있어요.'}
        </div>
        <div className="mr-modal-actions">
          <button className="ec-btn ec-btn--primary ec-btn--md" onClick={onClose}>확인</button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [megaOpen, setMegaOpen] = React.useState(false);
  const [megaTab, setMegaTab] = React.useState('복지용구');
  const [activeNav, setActiveNav] = React.useState('주문 / 배송 관리');

  const [modal, setModal] = React.useState({ open: false, label: '' });
  const [toast, setToast] = React.useState('');

  const handleNotReady = React.useCallback((label) => {
    setModal({ open: true, label: label || '' });
  }, []);
  const closeModal = () => setModal({ open: false, label: '' });

  const handleToast = React.useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  }, []);

  return (
    <div className="mr-page">
      <EcGnb
        dashboard={[
          { key: 'confirm', label: '주문확인', count: 5 },
          { key: 'prep',    label: '배송준비', count: 2 },
          { key: 'ship',    label: '배송중',   count: 12 },
          { key: 'done',    label: '배송완료', count: 45 },
        ]}
        onMega={() => setMegaOpen(o => !o)}
        megaOpen={megaOpen}
        megaTab={megaTab}
        setMegaTab={setMegaTab}
        onMegaClose={() => setMegaOpen(false)}
        onNotReady={handleNotReady}
        onToast={handleToast}
      />

      <div className="mr-body">
        <div className="mr-body__inner">
          <EcSnb active={activeNav} onNavigate={setActiveNav} onNotReady={handleNotReady} cartCount={1}/>
          <EcContent onNotReady={handleNotReady} onToast={handleToast}/>
        </div>
      </div>

      <EcFooter onNotReady={handleNotReady}/>

      <NotReadyModal open={modal.open} label={modal.label} onClose={closeModal}/>
      {toast && <div className="mr-toast">{toast}</div>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
