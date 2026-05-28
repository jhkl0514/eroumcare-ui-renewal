import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Search, X, Clock, ShoppingCart, Package, Monitor, HelpCircle,
  MessageSquare, FileText, Users, BarChart2, Gift, Wrench,
  FolderOpen, RefreshCw, Bell, ChevronDown, FileCheck,
  Building2, Laptop, BookOpen, Newspaper, ChevronRight,
  Menu as MenuIcon, RotateCcw,
} from 'lucide-react';

// ─── 디자인 토큰 ─────────────────────────────────────────────────
const T = {
  brand:'#323DA3', brandDk:'#141E76', brandLt:'#EFF1FD', brandBd:'#CED2F4',
  sub:'#09AF00', subBg:'#F0FDF4', subBd:'#A7F3D0',
  t1:'#1A1A1A', t2:'#555555', t3:'#999999',
  bg:'#F5F5F5', card:'#FFFFFF', border:'#E8E8E8', borderMd:'#BDBDBD',
  danger:'#E53935', warn:'#F59E0B', ok:'#22C55E', info:'#1477F8',
};

// ─── 검색 데이터 ─────────────────────────────────────────────────
const INIT_RECENT = ['요실금팬티','이동변기','목욕의자','수동휠체어'];
const RECOMMENDED = [
  { rank:1, term:'전동침대'        },
  { rank:2, term:'안전손잡이'      },
  { rank:3, term:'욕창예방매트리스'},
  { rank:4, term:'미끄럼방지양말'  },
  { rank:5, term:'성인용보행기'    },
  { rank:6, term:'배회감지기'      },
  { rank:7, term:'이동변기'        },
  { rank:8, term:'요실금팬티'      },
];

// ─── 콘텐츠 데이터 ───────────────────────────────────────────────
const BIG_SLIDES = [
  { tag:'이벤트',   title:'상반기 우수 사업소 전용\n전동침대 특별 리베이트', sub:'이번 달 대여 주문 건당 추가 5% 인센티브 즉시 지급', bg:'#EFF6FF', accent:'#1D4ED8', tagBg:'#DBEAFE', tagColor:'#1D4ED8', shape:'circle' },
  { tag:'이벤트',   title:'프로모션 품목 골라 담으면\n할인쿠폰이 쏘-옥!',   sub:'5월 한정 · 인기 복지용구 특가 상품 확인하기',        bg:'#FFF0F9', accent:'#9D174D', tagBg:'#FCE7F3', tagColor:'#9D174D', shape:'wave'   },
  { tag:'신규고시', title:'26년 5월 신규 고시\n제품 안내',                  sub:'이동변기·욕창예방매트리스 외 7종 급여가격 변경',      bg:'#F0FDF4', accent:'#166534', tagBg:'#DCFCE7', tagColor:'#166534', shape:'dots'   },
];
const SMALL_BANNER = { tag:'설치 서비스', title:'안전손잡이\n전문 설치', sub:'전문 기사 방문 · 당일 시공 가능', bg:'#FFF7ED', accent:'#9A3412', tagBg:'#FED7AA', tagColor:'#9A3412' };

const NOTICES = [
  { tag:'필독', date:'05.27', title:'복지용구 급여 고시 변경 시스템 점검',           urgent:true  },
  { tag:'안내', date:'05.25', title:'신규 수동휠체어 당일 배송 마감 시간 변경',       urgent:false },
  { tag:'안내', date:'05.21', title:'이로움 파트너 정기 교육 줌(Zoom) 안내',          urgent:false },
  { tag:'안내', date:'05.18', title:'[26년 5월] 미끄럼방지매트 공급가 안상 안내',     urgent:false },
  { tag:'안내', date:'05.15', title:'이로움 대대여 전용 서비스 오픈 예정 안내',       urgent:false },
];

const QUICK_LINKS = [
  { label:'간편 조회',      icon:Search,        desc:'수급자 현황 빠른 조회' },
  { label:'간편 제안',      icon:FileText,       desc:'수급자에게 제품 제안'  },
  { label:'간편 주문',      icon:ShoppingCart,   desc:'빠른 복지용구 주문'    },
  { label:'간편 계약',      icon:FileCheck,      desc:'주문 후 계약 처리'     },
  { label:'주문/배송 관리', icon:Package,        desc:'주문 현황 확인'         },
  { label:'수급자 관리',    icon:Users,          desc:'수급자 정보 관리'       },
  { label:'운영 자료실',    icon:FolderOpen,     desc:'사업소 운영 자료 모음'  },
  { label:'이벤트',         icon:Gift,           desc:'진행 중인 이벤트'      },
];

const WORK_CARDS = [
  { type:'danger', title:'수급자 주문 요청', value:'3건', desc:'아직 처리되지 않은 주문 요청이 있어요', cta:'요청 확인하기' },
  { type:'warn',   title:'계약 만료 임박',  value:'2건', desc:'김태양 외 1명 — 이번 주 내 갱신 필요', cta:'계약 갱신하기' },
  { type:'info',   title:'출고 지연 발생',  value:'1건', desc:'ASH-103 · 출고 예정일 초과 상태',       cta:'배송 현황 보기'},
];
const DEMO_AI = `오늘은 수급자 주문 요청 3건이 가장 먼저 처리되어야 합니다. 특히 박민선 수급자의 요청이 어제부터 대기 중이니 오전 중으로 처리해 주시면 좋겠습니다.\n\n김태양 수급자의 계약이 7일 후 만료되므로 이번 주 내로 갱신 안내 연락을 드리는 것을 권장합니다. 출고 지연 건(ASH-103)은 오늘 오후 배송사와 확인이 필요합니다.`;

const ORDER_STAT    = [{ label:'주문확인',v:5 },{ label:'배송준비',v:2 },{ label:'배송중',v:12 },{ label:'배송완료',v:45 }];
const CONTRACT_STAT = [{ label:'계약서 미작성',v:3,alert:true },{ label:'공단 전송중',v:1 },{ label:'정상 대여중',v:128 },{ label:'연장/회수 임박',v:2,alert:true }];

const REORDER_ITEMS = [
  { code:'YH-801',   name:'요실금팬티(남)', cnt:3, days:3,  price:3050   },
  { code:'CPT-1000', name:'이동변기',        cnt:6, days:5,  price:234600 },
  { code:'ASC-502',  name:'목욕의자',        cnt:4, days:14, price:139600 },
  { code:'BLS-800',  name:'미끄럼방지양말', cnt:3, days:null,price:21200 },
  { code:'CSH-500',  name:'안전손잡이',      cnt:3, days:null,price:141000},
];

const MEGA = {
  복지용구:{ 판매상품:{ '복지용구 판매':['이동변기','목욕의자','미끄럼방지매트','미끄럼방지양말','간이변기','지팡이','욕창예방매트리스','욕창예방방석','성인용보행기','경사로(실내용)'], '복지용구 대여':['수동휠체어','전동침대','수동침대','욕창예방매트리스','이동욕조','목욕리프트','배회감지기','경사로(실외용)'], '이로운설치':['추천 안전손잡이','세비앙 안전손잡이','AME 안전손잡이'] }, 대여상품:{ '이로움플러스+':['침대','휠체어','실외경사로'],'설치서비스':['침대','휠체어','욕창예방매트리스'] }, 장애인보장구:{ '장애인보장구':['수동휠체어 보조기기','욕창예방매트리스 보조기기','이동식전동리프트 보조기기'] }, 비급여상품:{ '비급여상품':['영양식','건강식품','이동변기','목욕의자','미끄럼방지양말','요실금팬티','경사로'] } },
  운영관리:{ 주문관리:{ '주문관리':['장바구니','주문/배송 관리','수급자 관리','수급자 계약서관리','상품 재고관리'] }, 대여상품관리:{ '대여상품관리':['이용 현황','정산 내역'] }, '돌봄앱 관리':{ '돌봄앱 관리':['수급자 상담관리','수급자 주문요청관리','돌봄앱 추천링크 관리'] }, 간편서비스:{ '간편서비스':['간편조회','간편제안','간편주문','간편계약'] }, 마이페이지:{ '마이페이지':['회원정보 수정','계정 관리','배송 정보','서비스 정보'] }, 고객지원:{ '고객지원':['공지사항','이벤트','자주하는질문','1:1문의하기','원격지원서비스','운영 자료실','복지용구 뉴스','샘플신청','카탈로그','통장사본/사업자등록증'] } },
};
const FAMILY_SITES = ['이로움케어','이로움ON','플러스+(대대여)','THK Company','복지용구 뉴스'];

// ─── 유틸 ─────────────────────────────────────────────────────────
const Toast = ({ msg }) => msg ? (
  <div style={{ position:'fixed',bottom:24,right:24,zIndex:9999,background:T.t1,color:'#fff',padding:'10px 20px',borderRadius:8,fontSize:13,fontWeight:600 }}>{msg}</div>
) : null;

// ─── 네이버식 검색바 ──────────────────────────────────────────────
const SearchBar = () => {
  const [focused,  setFocused]  = useState(false);
  const [query,    setQuery]    = useState('');
  const [recent,   setRecent]   = useState(INIT_RECENT);
  const wrapRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setFocused(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (term) => {
    const val = term || query;
    if (!val.trim()) return;
    setRecent(prev => [val, ...prev.filter(r => r !== val)].slice(0, 6));
    setQuery(val);
    setFocused(false);
  };
  const removeOne = (e, term) => { e.stopPropagation(); setRecent(prev => prev.filter(r => r !== term)); };
  const clearAll  = ()       => setRecent([]);

  return (
    <div ref={wrapRef} style={{ position:'relative', width:'100%', maxWidth:460 }}>
      {/* 입력창 */}
      <div style={{ display:'flex', alignItems:'center', gap:8, padding:'9px 14px', border:`1px solid ${focused ? T.brand : T.borderMd}`, borderRadius:focused&&(recent.length||query)?'6px 6px 0 0':'6px', background:T.card, boxShadow:focused?`0 0 0 3px ${T.brandLt}`:'none', transition:'all 0.15s' }}>
        <Search size={16} color={T.t3} />
        <input value={query} onChange={e=>setQuery(e.target.value)} onFocus={()=>setFocused(true)}
          onKeyDown={e=>e.key==='Enter'&&handleSearch()}
          placeholder="상품명 / 급여코드 / 상품설명 검색"
          style={{ flex:1, border:'none', outline:'none', fontSize:13, fontFamily:'inherit', background:'transparent', color:T.t1 }} />
        {query && <button onClick={()=>setQuery('')} style={{ background:'none',border:'none',cursor:'pointer',padding:2,display:'flex' }}><X size={14} color={T.t3} /></button>}
        <button onClick={()=>handleSearch()} style={{ background:T.brand,color:'#fff',border:'none',borderRadius:4,padding:'4px 12px',fontSize:12,fontWeight:700,cursor:'pointer',fontFamily:'inherit',flexShrink:0 }}>검색</button>
      </div>

      {/* 드롭다운 */}
      {focused && (
        <div style={{ position:'absolute', top:'100%', left:0, right:0, background:T.card, border:`1px solid ${T.brand}`, borderTop:'none', borderRadius:'0 0 8px 8px', boxShadow:'0 8px 24px rgba(0,0,0,0.10)', zIndex:400, paddingBottom:12 }}>

          {/* 최근 검색어 */}
          {recent.length > 0 && (
            <div style={{ borderBottom:`1px solid ${T.border}`, paddingBottom:8, marginBottom:8 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px 6px' }}>
                <span style={{ fontSize:11, fontWeight:700, color:T.t3 }}>최근 검색어</span>
                <button onClick={clearAll} style={{ fontSize:11, color:T.t3, background:'none', border:'none', cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', gap:3 }}>
                  <RotateCcw size={10} /> 전체 삭제
                </button>
              </div>
              {recent.map(term => (
                <div key={term} onClick={()=>handleSearch(term)} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'7px 14px', cursor:'pointer' }}
                  onMouseOver={e=>e.currentTarget.style.background=T.bg} onMouseOut={e=>e.currentTarget.style.background='transparent'}>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <Clock size={13} color={T.t3} />
                    <span style={{ fontSize:13, color:T.t1 }}>{term}</span>
                  </div>
                  <button onClick={e=>removeOne(e,term)} style={{ background:'none',border:'none',cursor:'pointer',padding:2,display:'flex',opacity:0.5 }}><X size={12} color={T.t2} /></button>
                </div>
              ))}
            </div>
          )}

          {/* 추천 검색어 */}
          <div>
            <p style={{ fontSize:11, fontWeight:700, color:T.t3, padding:'2px 14px 8px' }}>추천 검색어</p>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:0 }}>
              {RECOMMENDED.map(({ rank, term }) => (
                <div key={term} onClick={()=>handleSearch(term)} style={{ display:'flex', alignItems:'center', gap:8, padding:'6px 14px', cursor:'pointer' }}
                  onMouseOver={e=>e.currentTarget.style.background=T.bg} onMouseOut={e=>e.currentTarget.style.background='transparent'}>
                  <span style={{ fontSize:11, fontWeight:700, color:rank<=3?T.danger:T.t3, width:14, textAlign:'center', flexShrink:0 }}>{rank}</span>
                  <span style={{ fontSize:13, color:T.t1 }}>{term}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── SVG 배너 장식 ────────────────────────────────────────────────
const BannerShape = ({ type, color }) => {
  if (type === 'circle') return (
    <svg style={{ position:'absolute',right:-30,top:-30,opacity:0.07,pointerEvents:'none' }} width="220" height="220" viewBox="0 0 220 220">
      <circle cx="110" cy="110" r="100" fill={color} />
      <circle cx="190" cy="30" r="50" fill={color} />
    </svg>
  );
  if (type === 'wave') return (
    <svg style={{ position:'absolute',right:0,bottom:0,opacity:0.07,pointerEvents:'none' }} width="200" height="140" viewBox="0 0 200 140">
      <ellipse cx="160" cy="100" rx="100" ry="80" fill={color} />
      <ellipse cx="60" cy="30" rx="60" ry="40" fill={color} />
    </svg>
  );
  if (type === 'dots') return (
    <svg style={{ position:'absolute',right:10,top:10,opacity:0.08,pointerEvents:'none' }} width="180" height="160" viewBox="0 0 180 160">
      {[0,1,2,3,4].map(row=>[0,1,2,3,4,5].map(col=>(
        <circle key={`${row}-${col}`} cx={col*30+15} cy={row*30+15} r={5} fill={color} />
      )))}
    </svg>
  );
  return null;
};

// ─── 큰 배너 슬라이드 ────────────────────────────────────────────
const BigBanner = ({ height=190 }) => {
  const [idx,setIdx] = useState(0);
  const timer = useRef();
  useEffect(() => { timer.current = setInterval(()=>setIdx(i=>(i+1)%BIG_SLIDES.length),4500); return ()=>clearInterval(timer.current); },[]);
  return (
    <div style={{ borderRadius:10,overflow:'hidden',height,flex:'5 5 0',position:'relative' }}>
      <div style={{ display:'flex',height:'100%',transform:`translateX(-${idx*100}%)`,transition:'transform 0.42s cubic-bezier(0.4,0,0.2,1)' }}>
        {BIG_SLIDES.map((sl,i) => (
          <div key={i} style={{ minWidth:'100%',height:'100%',background:sl.bg,padding:'22px 24px',display:'flex',flexDirection:'column',justifyContent:'space-between',flexShrink:0,position:'relative',overflow:'hidden' }}>
            <BannerShape type={sl.shape} color={sl.accent} />
            <div style={{ position:'relative',zIndex:1 }}>
              <span style={{ fontSize:11,fontWeight:700,padding:'3px 9px',borderRadius:99,background:sl.tagBg,color:sl.tagColor }}>{sl.tag}</span>
              <p style={{ fontSize:17,fontWeight:900,color:sl.accent,marginTop:10,lineHeight:1.45,whiteSpace:'pre-line' }}>{sl.title}</p>
              <p style={{ fontSize:12,color:sl.accent+'99',marginTop:6 }}>{sl.sub}</p>
            </div>
            <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',position:'relative',zIndex:1 }}>
              <button style={{ fontSize:12,fontWeight:700,color:sl.accent,background:'none',border:`1px solid ${sl.accent}55`,borderRadius:6,padding:'5px 12px',cursor:'pointer',fontFamily:'inherit' }}>자세히 보기</button>
              <div style={{ display:'flex',gap:5 }}>
                {BIG_SLIDES.map((_,j)=>(
                  <button key={j} onClick={()=>{clearInterval(timer.current);setIdx(j);}} style={{ width:j===idx?18:6,height:6,borderRadius:99,background:j===idx?BIG_SLIDES[idx].accent:BIG_SLIDES[idx].accent+'44',border:'none',cursor:'pointer',padding:0,transition:'all 0.3s' }} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── 작은 배너 (고정) ────────────────────────────────────────────
const SmallBanner = ({ height=190 }) => {
  const s = SMALL_BANNER;
  return (
    <div style={{ borderRadius:10,overflow:'hidden',height,background:s.bg,padding:'22px 20px',display:'flex',flexDirection:'column',justifyContent:'space-between',flex:'3 3 0',flexShrink:0,position:'relative' }}>
      <svg style={{ position:'absolute',right:-10,top:-10,opacity:0.08,pointerEvents:'none' }} width="140" height="140" viewBox="0 0 140 140">
        <rect x="40" y="40" width="80" height="80" rx="20" fill={s.accent} transform="rotate(20 80 80)" />
      </svg>
      <div style={{ position:'relative',zIndex:1 }}>
        <span style={{ fontSize:11,fontWeight:700,padding:'3px 9px',borderRadius:99,background:s.tagBg,color:s.tagColor }}>{s.tag}</span>
        <p style={{ fontSize:17,fontWeight:900,color:s.accent,marginTop:10,lineHeight:1.45,whiteSpace:'pre-line' }}>{s.title}</p>
        <p style={{ fontSize:12,color:s.accent+'99',marginTop:6 }}>{s.sub}</p>
      </div>
      <button style={{ fontSize:12,fontWeight:700,color:s.accent,background:'none',border:`1px solid ${s.accent}55`,borderRadius:6,padding:'5px 12px',cursor:'pointer',fontFamily:'inherit',alignSelf:'flex-start',position:'relative',zIndex:1 }}>설치 신청하기</button>
    </div>
  );
};

// ─── 수급자 원클릭 주문 ──────────────────────────────────────────
const QuickOrder = ({ onToast }) => {
  const [query,setQuery]=useState(''); const [loading,setLoading]=useState(false); const [recipient,setRecipient]=useState(null);
  const search=()=>{ if(!query.trim())return; setLoading(true); setTimeout(()=>{ setRecipient({name:'홍길동',grade:'4등급 (경증)',total:1612000,used:342000,remain:1270000}); setLoading(false); },700); };
  const pct=recipient?Math.round(recipient.used/recipient.total*100):0;
  const H=108;
  return (
    <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:'18px 22px',marginBottom:12 }}>
      <div style={{ marginBottom:14 }}>
        <p style={{ fontSize:16,fontWeight:800,color:T.t1 }}>수급자 원클릭 주문</p>
        <p style={{ fontSize:12,color:T.t2,marginTop:4 }}>수급자 조회부터 복지용구 주문까지 한 번에 처리하세요. <span style={{ color:T.t3 }}>공단 계약은 주문 완료 후 진행됩니다.</span></p>
      </div>
      <div style={{ display:'grid',gridTemplateColumns:'1fr 28px 1fr 28px 1fr',alignItems:'stretch' }}>
        {/* STEP 1 */}
        <div style={{ border:`1px solid ${T.border}`,borderRadius:8,padding:'14px',height:H,display:'flex',flexDirection:'column',justifyContent:'space-between' }}>
          <div style={{ display:'flex',alignItems:'center',gap:6 }}>
            <span style={{ fontSize:11,fontWeight:700,background:T.brand,color:'#fff',borderRadius:99,width:18,height:18,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>1</span>
            <span style={{ fontSize:12,fontWeight:700,color:T.t1 }}>수급자 조회</span>
          </div>
          <div>
            <div style={{ display:'flex',gap:6 }}>
              <input value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==='Enter'&&search()} placeholder="이름 또는 장기요양번호"
                style={{ flex:1,border:`1px solid ${T.border}`,borderRadius:6,padding:'7px 10px',fontSize:12,fontFamily:'inherit',outline:'none',minWidth:0 }} />
              <button onClick={search} disabled={loading} style={{ padding:'7px 12px',background:T.brand,color:'#fff',border:'none',borderRadius:6,cursor:'pointer',fontSize:12,fontWeight:700,fontFamily:'inherit',flexShrink:0,opacity:loading?0.6:1 }}>
                {loading?'…':'조회'}
              </button>
            </div>
            <p style={{ fontSize:11,color:T.t3,marginTop:5 }}>예) 홍길동 / L1234567890</p>
          </div>
        </div>
        <div style={{ display:'flex',alignItems:'center',justifyContent:'center',color:recipient?T.brand:T.border }}><ChevronRight size={18} /></div>
        {/* STEP 2 */}
        <div style={{ border:`1px solid ${recipient?T.brandBd:T.border}`,borderRadius:8,padding:'14px',height:H,display:'flex',flexDirection:'column',justifyContent:'space-between',background:recipient?T.brandLt:T.card }}>
          <div style={{ display:'flex',alignItems:'center',gap:6 }}>
            <span style={{ fontSize:11,fontWeight:700,background:recipient?T.brand:T.t3,color:'#fff',borderRadius:99,width:18,height:18,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>2</span>
            <span style={{ fontSize:12,fontWeight:700,color:recipient?T.t1:T.t3 }}>잔여 한도 확인</span>
          </div>
          {recipient ? (
            <div>
              <div style={{ display:'flex',justifyContent:'space-between',marginBottom:6 }}><span style={{ fontSize:13,fontWeight:700,color:T.t1 }}>{recipient.name}</span><span style={{ fontSize:11,color:T.brand,fontWeight:600 }}>{recipient.grade}</span></div>
              <div style={{ background:'#fff',borderRadius:4,height:5,overflow:'hidden',marginBottom:5 }}><div style={{ width:`${pct}%`,height:'100%',background:pct>80?T.danger:T.brand,borderRadius:4 }} /></div>
              <div style={{ display:'flex',justifyContent:'space-between' }}><span style={{ fontSize:11,color:T.t3 }}>사용 {recipient.used.toLocaleString()}원</span><span style={{ fontSize:12,fontWeight:700,color:T.brand }}>잔여 {recipient.remain.toLocaleString()}원</span></div>
            </div>
          ) : <p style={{ fontSize:12,color:T.t3,textAlign:'center' }}>수급자 조회 후 확인됩니다</p>}
        </div>
        <div style={{ display:'flex',alignItems:'center',justifyContent:'center',color:recipient?T.brand:T.border }}><ChevronRight size={18} /></div>
        {/* STEP 3 */}
        <div style={{ border:`1px solid ${recipient?T.brand:T.border}`,borderRadius:8,padding:'14px',height:H,display:'flex',flexDirection:'column',justifyContent:'space-between' }}>
          <div style={{ display:'flex',alignItems:'center',gap:6 }}>
            <span style={{ fontSize:11,fontWeight:700,background:recipient?T.brand:T.t3,color:'#fff',borderRadius:99,width:18,height:18,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>3</span>
            <span style={{ fontSize:12,fontWeight:700,color:recipient?T.t1:T.t3 }}>복지용구 주문하기</span>
          </div>
          <button onClick={recipient?()=>onToast('복지용구 선택 화면으로 이동합니다'):undefined}
            style={{ width:'100%',padding:'10px',background:recipient?T.brand:'#E0E0E0',color:'#fff',border:'none',borderRadius:6,cursor:recipient?'pointer':'default',fontSize:13,fontWeight:700,fontFamily:'inherit' }}>
            상품 담고 주문하기
          </button>
          {recipient&&<p style={{ fontSize:11,color:T.t3,textAlign:'center',marginTop:4 }}>잔여 한도 내에서 주문 가능합니다</p>}
        </div>
      </div>
      <div style={{ marginTop:10,paddingTop:10,borderTop:`1px solid ${T.border}`,display:'flex',justifyContent:'space-between' }}>
        <span style={{ fontSize:11,color:T.t3 }}>수급자 미등록 시 <span style={{ color:T.brand,fontWeight:600,cursor:'pointer' }}>신규 등록</span></span>
        <span style={{ fontSize:11,color:T.t3 }}>최근 조회: 김태양 · 박민선 · 채준혜은</span>
      </div>
    </div>
  );
};

// ─── 공지사항 + 자주 쓰는 메뉴 ───────────────────────────────────
const NoticesAndLinks = ({ onToast }) => (
  <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:12 }}>
    <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:10,overflow:'hidden' }}>
      <div style={{ padding:'13px 18px',borderBottom:`1px solid ${T.border}`,display:'flex',alignItems:'center',justifyContent:'space-between' }}>
        <span style={{ fontSize:14,fontWeight:700,color:T.t1 }}>공지사항</span>
        <button onClick={()=>onToast('공지사항 전체 보기')} style={{ fontSize:12,color:T.t3,background:'none',border:'none',cursor:'pointer',fontFamily:'inherit' }}>더보기</button>
      </div>
      {NOTICES.map((n,i)=>(
        <div key={i} style={{ display:'flex',alignItems:'center',gap:8,padding:'9px 18px',borderBottom:i<NOTICES.length-1?`1px solid ${T.border}`:'none',cursor:'pointer' }}
          onMouseOver={e=>e.currentTarget.style.background=T.bg} onMouseOut={e=>e.currentTarget.style.background='transparent'}>
          <span style={{ fontSize:10,fontWeight:700,padding:'2px 6px',borderRadius:4,flexShrink:0,background:n.urgent?'#FFF1F0':'#F5F5F5',color:n.urgent?T.danger:T.t2 }}>{n.tag}</span>
          <span style={{ fontSize:12,color:T.t1,flex:1,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{n.title}</span>
          <span style={{ fontSize:11,color:T.t3,flexShrink:0 }}>{n.date}</span>
        </div>
      ))}
    </div>
    <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:10,overflow:'hidden' }}>
      <div style={{ padding:'13px 18px',borderBottom:`1px solid ${T.border}` }}>
        <span style={{ fontSize:14,fontWeight:700,color:T.t1 }}>자주 쓰는 메뉴</span>
      </div>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)' }}>
        {QUICK_LINKS.map(({ label, icon:Icon, desc }, i) => (
          <button key={i} onClick={()=>onToast(`${label} 화면으로 이동합니다`)} style={{
            padding:'14px 8px',display:'flex',flexDirection:'column',alignItems:'center',gap:6,
            background:'none',border:'none',cursor:'pointer',fontFamily:'inherit',
            borderRight:i%4!==3?`1px solid ${T.border}`:'none',
            borderBottom:i<4?`1px solid ${T.border}`:'none',
          }} onMouseOver={e=>e.currentTarget.style.background=T.bg} onMouseOut={e=>e.currentTarget.style.background='transparent'}>
            <div style={{ width:36,height:36,borderRadius:8,background:T.brandLt,display:'flex',alignItems:'center',justifyContent:'center' }}>
              <Icon size={16} color={T.brand} />
            </div>
            <span style={{ fontSize:11,fontWeight:600,color:T.t1,textAlign:'center',lineHeight:1.3 }}>{label}</span>
          </button>
        ))}
      </div>
    </div>
  </div>
);

// ─── 오늘의 업무 알림 ─────────────────────────────────────────────
const WorkAlert = ({ onToast }) => {
  const [loading,setLoading]=useState(false); const [result,setResult]=useState(''); const [expanded,setExpanded]=useState(false);
  const dotColor={danger:T.danger,warn:T.warn,info:T.info};
  const analyze=async()=>{ setLoading(true);setResult('');setExpanded(true); try{ const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:300,messages:[{role:'user',content:`이로움케어 사업소 담당자에게 오늘 업무 우선순위를 브리핑해주세요.\n현황: 수급자 주문 3건 미처리, 계약만료 2건(김태양D-7,박민선D-12), 출고지연 1건(ASH-103)\n2~3문장, 번호 없이, 쉽고 따뜻하게.`}]})}); const d=await r.json(); setResult(d.content?.[0]?.text||DEMO_AI); }catch{setResult(DEMO_AI);} setLoading(false); };
  return (
    <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:'18px 20px',marginBottom:12 }}>
      <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14 }}>
        <div style={{ display:'flex',alignItems:'center',gap:8 }}>
          <Bell size={16} color={T.t1} />
          <span style={{ fontSize:14,fontWeight:700,color:T.t1 }}>오늘의 업무 알림</span>
          <span style={{ fontSize:11,color:T.t3 }}>지금 처리가 필요한 항목이에요</span>
        </div>
        <button onClick={analyze} disabled={loading} style={{ fontSize:12,fontWeight:600,padding:'6px 16px',borderRadius:6,cursor:'pointer',fontFamily:'inherit',background:expanded&&result?T.brandLt:T.brand,color:expanded&&result?T.brand:'#fff',border:expanded&&result?`1px solid ${T.brandBd}`:'none' }}>
          {loading?'분석 중...':(expanded&&result)?'다시 분석하기':'AI가 오늘 업무 정리해드릴게요'}
        </button>
      </div>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10 }}>
        {WORK_CARDS.map(({ type, title, value, desc, cta }, i) => (
          <div key={i} style={{ border:`1px solid ${T.border}`,borderRadius:8,padding:'14px 16px',borderLeft:`3px solid ${dotColor[type]}` }}>
            <div style={{ display:'flex',alignItems:'baseline',justifyContent:'space-between',marginBottom:8 }}>
              <span style={{ fontSize:13,fontWeight:700,color:T.t1 }}>{title}</span>
              <span style={{ fontSize:20,fontWeight:900,color:T.t1,lineHeight:1 }}>{value}</span>
            </div>
            <p style={{ fontSize:12,color:T.t2,lineHeight:1.6,marginBottom:12 }}>{desc}</p>
            <button onClick={()=>onToast(`${title} 화면으로 이동합니다`)} style={{ fontSize:12,fontWeight:600,color:T.brand,background:'none',border:`1px solid ${T.brandBd}`,borderRadius:6,padding:'5px 10px',cursor:'pointer',fontFamily:'inherit' }}>{cta}</button>
          </div>
        ))}
      </div>
      {expanded && (
        <div style={{ marginTop:12,padding:'14px 16px',background:T.brandLt,borderRadius:8,border:`1px solid ${T.brandBd}` }}>
          <div style={{ display:'flex',alignItems:'center',gap:6,marginBottom:8 }}>
            <span style={{ fontSize:11,fontWeight:700,color:T.brand,background:'#fff',borderRadius:99,padding:'2px 8px',border:`1px solid ${T.brandBd}` }}>✦ AI 업무 브리핑</span>
            <span style={{ fontSize:11,color:T.t3 }}>처리 우선순위 기준으로 정리했어요</span>
          </div>
          {loading ? (
            <div style={{ display:'flex',alignItems:'center',gap:8 }}><div style={{ width:16,height:16,border:`2px solid ${T.brandBd}`,borderTopColor:T.brand,borderRadius:'50%',animation:'spin 0.8s linear infinite' }} /><span style={{ fontSize:13,color:T.t2 }}>분석하는 중...</span></div>
          ) : <p style={{ fontSize:13,color:T.t1,lineHeight:1.85,whiteSpace:'pre-line' }}>{result}</p>}
        </div>
      )}
    </div>
  );
};

// ─── 통합 현황 ───────────────────────────────────────────────────
const StatusDash = ({ onToast }) => (
  <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:'16px 20px',marginBottom:12 }}>
    <p style={{ fontSize:13,fontWeight:700,color:T.t1,marginBottom:14 }}>통합 현황 <span style={{ fontSize:11,fontWeight:400,color:T.t3,marginLeft:4 }}>최근 1개월</span></p>
    <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr' }}>
      <div>
        <p style={{ fontSize:11,color:T.t3,marginBottom:10 }}>물류 / 배송 현황</p>
        <div style={{ display:'flex',alignItems:'center' }}>
          {ORDER_STAT.map(({ label, v }, i) => (
            <React.Fragment key={label}>
              {i>0 && <ChevronRight size={14} color={T.border} style={{ margin:'0 8px',flexShrink:0 }} />}
              <div onClick={()=>onToast(`${label} 목록 이동`)} style={{ textAlign:'center',cursor:'pointer' }}>
                <p style={{ fontSize:22,fontWeight:800,color:T.t1,lineHeight:1 }}>{v}</p>
                <p style={{ fontSize:11,color:T.t3,marginTop:3 }}>{label}</p>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{ borderLeft:`1px solid ${T.border}`,paddingLeft:20 }}>
        <p style={{ fontSize:11,color:T.t3,marginBottom:10 }}>공단 계약 및 대여 현황</p>
        <div style={{ display:'flex',gap:20 }}>
          {CONTRACT_STAT.map(({ label, v, alert }) => (
            <div key={label} onClick={()=>onToast(`${label} 상세 보기`)} style={{ textAlign:'center',cursor:'pointer' }}>
              <p style={{ fontSize:22,fontWeight:800,color:alert?T.danger:T.t1,lineHeight:1 }}>{v}</p>
              <p style={{ fontSize:11,color:alert?T.danger:T.t3,marginTop:3,fontWeight:alert?600:400 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ─── 빠른 재주문 ─────────────────────────────────────────────────
const QuickReorder = ({ onToast }) => (
  <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:'16px 20px',marginBottom:12 }}>
    <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:12 }}>
      <div style={{ display:'flex',alignItems:'center',gap:8 }}>
        <RefreshCw size={15} color={T.t1} />
        <span style={{ fontSize:14,fontWeight:700,color:T.t1 }}>빠른 재주문</span>
        <span style={{ fontSize:11,fontWeight:700,color:T.sub,background:T.subBg,border:`1px solid ${T.subBd}`,borderRadius:99,padding:'2px 8px' }}>✦ AI 구매주기 분석</span>
      </div>
      <span style={{ fontSize:11,color:T.t3 }}>최근 1년 구매 이력 기반</span>
    </div>
    <div style={{ display:'flex',gap:10,overflowX:'auto',paddingBottom:2 }}>
      {REORDER_ITEMS.map(item=>(
        <div key={item.code} style={{ minWidth:160,flexShrink:0,border:`1px solid ${item.days&&item.days<=5?T.danger+'44':T.border}`,borderRadius:8,padding:'12px 14px',background:item.days&&item.days<=5?'#FFF5F5':T.card }}>
          {item.days?<span style={{ fontSize:10,fontWeight:700,padding:'2px 7px',borderRadius:99,background:item.days<=5?T.danger:'#FFF8E1',color:item.days<=5?'#fff':T.warn }}>재주문 D-{item.days}</span>:<div style={{ height:20 }} />}
          <p style={{ fontSize:10,color:T.t3,marginTop:6,marginBottom:2 }}>{item.code}</p>
          <p style={{ fontSize:13,fontWeight:700,color:T.t1,marginBottom:5 }}>{item.name}</p>
          <p style={{ fontSize:13,fontWeight:800,color:T.brand,marginBottom:3 }}>{item.price.toLocaleString()}원</p>
          <p style={{ fontSize:10,color:T.t3,marginBottom:10 }}>{item.cnt}회 구매</p>
          <button onClick={()=>onToast(`${item.name} 재주문 완료 ✅`)} style={{ width:'100%',padding:'6px',fontSize:12,fontWeight:700,background:T.brand,color:'#fff',border:'none',borderRadius:6,cursor:'pointer',fontFamily:'inherit' }}>재주문</button>
        </div>
      ))}
    </div>
  </div>
);

// ─── 메가메뉴 ─────────────────────────────────────────────────────
const MegaMenu = ({ open, tab, setTab, onClose }) => {
  if (!open) return null;
  return (
    <div style={{ position:'absolute',top:'100%',left:0,right:0,zIndex:200,background:T.card,border:`1px solid ${T.border}`,boxShadow:'0 8px 40px rgba(0,0,0,0.10)',borderRadius:'0 0 12px 12px' }}>
      <div style={{ display:'flex',alignItems:'center',borderBottom:`1px solid ${T.border}`,padding:'0 32px' }}>
        {Object.keys(MEGA).map(k=>(
          <button key={k} onClick={()=>setTab(k)} style={{ padding:'14px 0',marginRight:28,fontSize:14,fontWeight:700,color:tab===k?T.brand:T.t2,borderBottom:tab===k?`2px solid ${T.brand}`:'2px solid transparent',background:'none',border:'none',cursor:'pointer',fontFamily:'inherit' }}>{k}</button>
        ))}
        <button onClick={onClose} style={{ marginLeft:'auto',width:32,height:32,background:T.bg,border:`1px solid ${T.border}`,borderRadius:6,cursor:'pointer',fontSize:16,color:T.t2,display:'flex',alignItems:'center',justifyContent:'center' }}>✕</button>
      </div>
      <div style={{ display:'flex',padding:'24px 32px',gap:32,flexWrap:'wrap' }}>
        {Object.entries(MEGA[tab]).map(([section,groups])=>(
          <div key={section} style={{ minWidth:120 }}>
            <p style={{ fontSize:13,fontWeight:700,color:T.brand,marginBottom:10,paddingBottom:6,borderBottom:`1px solid ${T.border}` }}>{section}</p>
            {Object.entries(groups).map(([,items])=>items.map(item=>(
              <p key={item} onClick={onClose} style={{ fontSize:12,color:T.t2,padding:'3px 0',cursor:'pointer',lineHeight:1.7 }}
                onMouseOver={e=>e.target.style.color=T.brand} onMouseOut={e=>e.target.style.color=T.t2}>{item}</p>
            )))}
          </div>
        ))}
      </div>
      <div style={{ padding:'14px 32px',background:T.bg,borderTop:`1px solid ${T.border}`,display:'flex',alignItems:'center',gap:10,borderRadius:'0 0 12px 12px' }}>
        {['간편조회','간편제안','간편주문','간편계약'].map(t=>(
          <button key={t} onClick={onClose} style={{ padding:'7px 18px',borderRadius:6,cursor:'pointer',fontSize:13,fontWeight:700,background:T.brandLt,color:T.brand,border:`1px solid ${T.brandBd}`,fontFamily:'inherit' }}>{t}</button>
        ))}
        <div style={{ marginLeft:'auto',background:'#FFF7ED',borderRadius:8,padding:'9px 18px',border:'1px solid #FED7AA' }}>
          <span style={{ fontSize:13,fontWeight:800,color:'#E65100' }}>프로모션 품목 골라 담으면 할인쿠폰이 쏘-옥!</span>
        </div>
      </div>
    </div>
  );
};

// ─── SNB (원격지원 별도 분리) ─────────────────────────────────────
const SNB = ({ activeMenu, setActiveMenu, onToast }) => {
  const [open,setOpen]=useState({ sale:true,op:true,care:false,cs:false });
  const Sec=({ k, label, children })=>(
    <div>
      <button onClick={()=>setOpen(p=>({...p,[k]:!p[k]}))} style={{ width:'100%',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'8px 16px',background:'none',border:'none',cursor:'pointer',fontFamily:'inherit' }}>
        <span style={{ fontSize:12,fontWeight:700,color:T.t1 }}>{label}</span>
        <ChevronDown size={12} color={T.t3} style={{ transform:open[k]?'rotate(180deg)':'none',transition:'transform 0.2s' }} />
      </button>
      {open[k]&&children}
    </div>
  );
  const Item=({ label, badge, ai, isNew })=>(
    <div onClick={()=>setActiveMenu(label)} style={{ display:'flex',alignItems:'center',justifyContent:'space-between',padding:'6px 16px 6px 24px',cursor:'pointer',background:activeMenu===label?T.brandLt:'transparent',borderLeft:activeMenu===label?`2px solid ${T.brand}`:'2px solid transparent' }}>
      <span style={{ fontSize:12,color:activeMenu===label?T.brand:T.t2,fontWeight:activeMenu===label?700:400 }}>{label}</span>
      <div style={{ display:'flex',gap:4 }}>
        {badge&&<span style={{ fontSize:9,fontWeight:700,background:T.danger,color:'#fff',borderRadius:99,padding:'1px 5px' }}>{badge}</span>}
        {ai&&<span style={{ fontSize:9,fontWeight:700,background:T.subBg,color:T.sub,border:`1px solid ${T.subBd}`,borderRadius:99,padding:'1px 5px' }}>AI</span>}
        {isNew&&<span style={{ fontSize:9,fontWeight:700,background:'#FEF3C7',color:'#92400E',borderRadius:99,padding:'1px 5px' }}>N</span>}
      </div>
    </div>
  );
  return (
    <aside style={{ width:192,background:T.card,borderRight:`1px solid ${T.border}`,flexShrink:0,display:'flex',flexDirection:'column',minHeight:'100%' }}>
      {/* 사용자 */}
      <div style={{ padding:'16px',borderBottom:`1px solid ${T.border}` }}>
        <p style={{ fontSize:13,fontWeight:700,color:T.t1 }}>이로움복지용구 님</p>
        <p style={{ fontSize:11,color:T.t3,marginTop:1 }}>회원정보 수정</p>
        <div style={{ marginTop:10,paddingTop:10,borderTop:`1px solid ${T.border}` }}>
          <p style={{ fontSize:10,color:T.t3,marginBottom:1 }}>이로움 고객센터</p>
          <p style={{ fontSize:13,fontWeight:700,color:T.brand }}>1533-5088</p>
          <p style={{ fontSize:10,color:T.t3,marginTop:5,marginBottom:1 }}>플러스+(대대여) 고객센터</p>
          <p style={{ fontSize:13,fontWeight:700,color:T.brand }}>1588-4624</p>
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:6,marginTop:12 }}>
          {['간편조회','간편제안','간편주문','간편계약'].map(t=>(
            <button key={t} style={{ background:T.brandLt,border:`1px solid ${T.brandBd}`,borderRadius:6,padding:'6px 4px',fontSize:11,fontWeight:700,color:T.brand,cursor:'pointer',fontFamily:'inherit' }}>{t}</button>
          ))}
        </div>
      </div>
      {/* 메뉴 */}
      <div style={{ flex:1,overflow:'auto',paddingTop:8 }}>
        <Sec k="sale" label="판매">
          {['급여상품(판매)','급여상품(대여)','비급여상품','장애인보장구','부품'].map(l=><Item key={l} label={l}/>)}
        </Sec>
        <div style={{ height:1,background:T.border,margin:'4px 0' }} />
        <div style={{ padding:'8px 16px' }}><p style={{ fontSize:12,fontWeight:700,color:T.t1 }}>대여 (플러스+)</p></div>
        {['플러스+(대대여)','이용 현황','정산 내역'].map(l=><Item key={l} label={l}/>)}
        <div style={{ height:1,background:T.border,margin:'4px 0' }} />
        <Sec k="op" label="사업소 운영관리">
          <Item label="주문/배송 관리" badge="N"/>
          <Item label="자주 구매한 상품" ai isNew/>
          <Item label="수급자 관리"/>
          <Item label="수급자 계약서관리"/>
          <Item label="상품 재고관리"/>
          <Item label="보유 급여상품 관리"/>
          <Item label="정산내역"/>
        </Sec>
        <div style={{ height:1,background:T.border,margin:'4px 0' }} />
        <Sec k="care" label="돌봄앱 운영관리">
          <Item label="수급자 상담관리" badge="2"/>
          <Item label="수급자 주문요청관리" badge="3"/>
          <Item label="돌봄앱 추천링크 관리"/>
        </Sec>
        <div style={{ height:1,background:T.border,margin:'4px 0' }} />
        {/* 고객지원 */}
        <Sec k="cs" label="고객지원">
          {[
            { label:'자주하는 질문',  Icon:HelpCircle    },
            { label:'1:1 문의하기',   Icon:MessageSquare },
            { label:'운영 자료실',    Icon:BookOpen      },
            { label:'복지용구 뉴스',  Icon:Newspaper     },
          ].map(({ label, Icon })=>(
            <div key={label} onClick={()=>setActiveMenu(label)} style={{ display:'flex',alignItems:'center',gap:8,padding:'6px 16px 6px 24px',cursor:'pointer',background:activeMenu===label?T.brandLt:'transparent',borderLeft:activeMenu===label?`2px solid ${T.brand}`:'2px solid transparent' }}
              onMouseOver={e=>e.currentTarget.style.background=T.bg} onMouseOut={e=>e.currentTarget.style.background=activeMenu===label?T.brandLt:'transparent'}>
              <Icon size={13} color={T.t3}/>
              <span style={{ fontSize:12,color:T.t2 }}>{label}</span>
            </div>
          ))}
        </Sec>
      </div>

      {/* ★ 원격지원 서비스 — 별도 분리 */}
      <div style={{ margin:'8px 12px',background:T.brandLt,borderRadius:8,padding:'12px 14px',border:`1px solid ${T.brandBd}` }}>
        <div style={{ display:'flex',alignItems:'center',gap:6,marginBottom:6 }}>
          <Monitor size={14} color={T.brand}/>
          <span style={{ fontSize:12,fontWeight:700,color:T.brand }}>원격지원 서비스</span>
        </div>
        <p style={{ fontSize:11,color:T.t2,lineHeight:1.5,marginBottom:8 }}>전문 상담원이 화면을 직접 보며 문제를 해결해드립니다.</p>
        <button onClick={()=>onToast('원격지원 서비스를 시작합니다')} style={{ width:'100%',padding:'7px',background:T.brand,color:'#fff',border:'none',borderRadius:6,fontSize:12,fontWeight:700,cursor:'pointer',fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',gap:6 }}>
          <Laptop size={13}/> 서비스 시작하기
        </button>
      </div>

      {/* 하단 */}
      <div style={{ padding:'10px 12px',borderTop:`1px solid ${T.border}` }}>
        <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:6 }}>
          {[{Icon:FileText,l:'카탈로그'},{Icon:Building2,l:'통장사본'},{Icon:FileText,l:'사업자등록증'},{Icon:Monitor,l:'원격지원'}].map(({Icon,l})=>(
            <button key={l} style={{ background:T.bg,border:`1px solid ${T.border}`,borderRadius:6,padding:'6px 4px',fontSize:10,color:T.t2,cursor:'pointer',fontFamily:'inherit',textAlign:'center',display:'flex',alignItems:'center',justifyContent:'center',gap:4 }}>
              <Icon size={11}/>{l}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

// ─── GNB ──────────────────────────────────────────────────────────
const GNB = ({ cartCount, menuOpen, setMenuOpen, megaTab, setMegaTab }) => {
  const [benefitOn,setBenefitOn]=useState(false);
  return (
    <div style={{ background:T.card,borderBottom:`1px solid ${T.border}`,position:'sticky',top:0,zIndex:300 }}>
      <div style={{ maxWidth:1280,margin:'0 auto' }}>
        {/* 최상단 */}
        <div style={{ background:'#FAFAFA',borderBottom:`1px solid ${T.border}`,display:'flex',alignItems:'center',justifyContent:'flex-end',height:32,padding:'0 24px',gap:16 }}>
          {['로그아웃','이벤트/기획전','샘플신청'].map(t=>(
            <button key={t} style={{ fontSize:11,color:T.t2,background:'none',border:'none',cursor:'pointer',fontFamily:'inherit' }}>{t}</button>
          ))}
          <div style={{ display:'flex',alignItems:'center',gap:6 }}>
            <span style={{ fontSize:11,color:T.t2 }}>급여가 안내</span>
            <div onClick={()=>setBenefitOn(o=>!o)} style={{ width:36,height:20,borderRadius:99,background:benefitOn?T.brand:T.borderMd,cursor:'pointer',position:'relative',transition:'background 0.2s',flexShrink:0 }}>
              <div style={{ width:16,height:16,borderRadius:99,background:'#fff',position:'absolute',top:2,left:benefitOn?18:2,transition:'left 0.2s',boxShadow:'0 1px 4px rgba(0,0,0,0.2)' }} />
            </div>
          </div>
        </div>
        {/* 로고 | 검색(중앙) | 아이콘 */}
        <div style={{ display:'grid',gridTemplateColumns:'200px 1fr 200px',alignItems:'center',padding:'0 24px',height:60 }}>
          <span style={{ fontSize:22,fontWeight:900,color:'#F97316',letterSpacing:'-0.5px' }}>이로움</span>
          {/* 검색 - 진짜 중앙 */}
          <div style={{ display:'flex',justifyContent:'center' }}>
            <SearchBar />
          </div>
          {/* 아이콘 */}
          <div style={{ display:'flex',gap:16,justifyContent:'flex-end' }}>
            {[{Icon:Package,label:'주문배송',cnt:13},{Icon:ShoppingCart,label:'사업소 장바구니',cnt:cartCount}].map(({Icon,label,cnt})=>(
              <div key={label} style={{ display:'flex',flexDirection:'column',alignItems:'center',cursor:'pointer',position:'relative',gap:2 }}>
                <div style={{ position:'relative',width:28,height:28,display:'flex',alignItems:'center',justifyContent:'center' }}>
                  <Icon size={22} color={T.t1}/>
                  {cnt>0&&<span style={{ position:'absolute',top:-4,right:-6,background:T.danger,color:'#fff',fontSize:9,fontWeight:700,borderRadius:99,minWidth:16,height:16,display:'flex',alignItems:'center',justifyContent:'center',padding:'0 3px' }}>{cnt}</span>}
                </div>
                <span style={{ fontSize:10,color:T.t2,fontWeight:600 }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        {/* 카테고리 바 */}
        <div style={{ position:'relative',borderTop:`1px solid ${T.border}` }}>
          <div style={{ display:'flex',alignItems:'center',padding:'0 24px',height:42 }}>
            <button onClick={()=>setMenuOpen(o=>!o)} style={{ display:'flex',alignItems:'center',gap:8,padding:'6px 14px',background:menuOpen?T.t1:T.bg,color:menuOpen?'#fff':T.t1,border:`1px solid ${menuOpen?T.t1:T.border}`,borderRadius:6,cursor:'pointer',fontSize:13,fontWeight:700,fontFamily:'inherit',marginRight:16,flexShrink:0 }}>
              <MenuIcon size={14}/> 전체 카테고리
            </button>
            {['판매상품','대여상품','설치서비스','장애인보장구','부품','비급여상품'].map(c=>(
              <button key={c} style={{ padding:'0 14px',height:42,fontSize:13,color:T.t2,background:'none',border:'none',cursor:'pointer',fontFamily:'inherit',borderBottom:'2px solid transparent' }}
                onMouseOver={e=>{e.currentTarget.style.color=T.brand;e.currentTarget.style.borderBottom=`2px solid ${T.brand}`}}
                onMouseOut={e=>{e.currentTarget.style.color=T.t2;e.currentTarget.style.borderBottom='2px solid transparent'}}>
                {c}
              </button>
            ))}
            <button style={{ marginLeft:'auto',fontSize:13,color:T.brand,fontWeight:700,background:'none',border:'none',cursor:'pointer',fontFamily:'inherit' }}>이로움이 궁금해요?</button>
          </div>
          <MegaMenu open={menuOpen} tab={megaTab} setTab={setMegaTab} onClose={()=>setMenuOpen(false)}/>
        </div>
      </div>
    </div>
  );
};

// ─── 풋터 ────────────────────────────────────────────────────────
const Footer = () => {
  const [fs,setFs]=useState('');
  return (
    <footer style={{ background:'#1A1A1A',color:'rgba(255,255,255,0.5)',marginTop:40,flexShrink:0 }}>
      <div style={{ maxWidth:1280,margin:'0 auto',padding:'28px 24px' }}>
        <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:18,paddingBottom:16,borderBottom:'1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display:'flex',alignItems:'center',gap:20 }}>
            <span style={{ fontSize:16,fontWeight:900,color:'#fff' }}>이로움</span>
            {['회사소개','이용약관','개인정보처리방침'].map(t=>(
              <button key={t} style={{ fontSize:12,color:'rgba(255,255,255,0.45)',background:'none',border:'none',cursor:'pointer',fontFamily:'inherit' }}>{t}</button>
            ))}
          </div>
          <div style={{ position:'relative' }}>
            <select value={fs} onChange={e=>setFs(e.target.value)} style={{ appearance:'none',WebkitAppearance:'none',background:'rgba(255,255,255,0.08)',border:'1px solid rgba(255,255,255,0.15)',borderRadius:6,color:'rgba(255,255,255,0.7)',fontSize:12,padding:'7px 36px 7px 14px',cursor:'pointer',fontFamily:'inherit',minWidth:140 }}>
              <option value="">패밀리 사이트</option>
              {FAMILY_SITES.map(s=><option key={s} value={s}>{s}</option>)}
            </select>
            <ChevronDown size={12} color="rgba(255,255,255,0.4)" style={{ position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',pointerEvents:'none' }} />
          </div>
        </div>
        <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start' }}>
          <div style={{ fontSize:11,lineHeight:1.95 }}>
            <p style={{ fontWeight:600,color:'rgba(255,255,255,0.65)',marginBottom:3 }}>(주)티에이치케이컴퍼니</p>
            <p>대표 : 신종호 | 사업자등록번호 : 617-86-14330 | 통신판매업신고번호 : 2016-부산금정-0114</p>
            <p>주소 : 부산광역시 금정구 중앙대로 1815, 5층(구서동, 가우리빌딩)</p>
            <p>서울사무소 : 서울시 금천구 서부샛길 606, 대성디폴리스 B동 1401호</p>
            <p style={{ marginTop:6,color:'rgba(255,255,255,0.25)' }}>ⓒTHKCompany Inc. All rights reserved</p>
          </div>
          <div style={{ textAlign:'right',flexShrink:0 }}>
            <div style={{ display:'flex',gap:28,justifyContent:'flex-end',marginBottom:10 }}>
              <div>
                <p style={{ fontSize:11,color:'rgba(255,255,255,0.35)',marginBottom:3 }}>이로움 고객센터</p>
                <p style={{ fontSize:22,fontWeight:900,color:'#fff' }}>1533-5088</p>
              </div>
              <div style={{ width:1,background:'rgba(255,255,255,0.1)',alignSelf:'stretch' }} />
              <div>
                <p style={{ fontSize:11,color:'rgba(255,255,255,0.35)',marginBottom:3 }}>플러스+(대대여) 고객센터</p>
                <p style={{ fontSize:22,fontWeight:900,color:'#fff' }}>1588-4624</p>
              </div>
            </div>
            <p style={{ fontSize:11,color:'rgba(255,255,255,0.3)' }}>평일 08:30~17:30 (점심 12:20~13:20, 주말·공휴일 휴무)</p>
            <p style={{ fontSize:11,color:'rgba(255,255,255,0.3)',marginTop:2 }}>이메일 cs@thkc.co.kr | 팩스 02-861-9084</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ─── 앱 ──────────────────────────────────────────────────────────
export default function App() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [megaTab,setMegaTab]=useState('복지용구');
  const [activeMenu,setActiveMenu]=useState('주문/배송 관리');
  const [cartCount]=useState(1);
  const [toast,setToast]=useState('');
  const showToast=useCallback((msg)=>{setToast(msg);setTimeout(()=>setToast(''),2500);},[]);

  return (
    <div style={{ fontFamily:"'Noto Sans KR','Apple SD Gothic Neo',sans-serif",background:T.bg,minHeight:'100vh',display:'flex',flexDirection:'column' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        button:hover{opacity:.85;}
        ::-webkit-scrollbar{width:4px;height:4px;}
        ::-webkit-scrollbar-thumb{background:#ccc;border-radius:99px;}
        input:focus{border-color:#323DA3!important;outline:none;}
        @keyframes spin{to{transform:rotate(360deg);}}
      `}</style>

      <GNB cartCount={cartCount} menuOpen={menuOpen} setMenuOpen={setMenuOpen} megaTab={megaTab} setMegaTab={setMegaTab}/>

      {menuOpen&&<div onClick={()=>setMenuOpen(false)} style={{ position:'fixed',inset:0,zIndex:250,background:'rgba(0,0,0,0.2)' }}/>}

      <div style={{ display:'flex',flex:1,maxWidth:1280,width:'100%',margin:'0 auto',alignItems:'flex-start' }}>
        <SNB activeMenu={activeMenu} setActiveMenu={setActiveMenu} onToast={showToast}/>
        <main style={{ flex:1,minWidth:0,padding:'18px 20px' }}>
          <div style={{ display:'flex',gap:12,marginBottom:12 }}><BigBanner height={190}/><SmallBanner height={190}/></div>
          <QuickOrder onToast={showToast}/>
          <NoticesAndLinks onToast={showToast}/>
          <WorkAlert onToast={showToast}/>
          <StatusDash onToast={showToast}/>
          <QuickReorder onToast={showToast}/>
        </main>
      </div>

      <Footer/>
      <Toast msg={toast}/>
    </div>
  );
}
