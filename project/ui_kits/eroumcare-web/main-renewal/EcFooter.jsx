// eslint-disable
// EroumCare Main · Footer
const FAMILY_SITES = ['이로움케어', '이로움ON', '플러스+ (대대여)', 'THK Company', '복지용구 뉴스'];

function EcFooter({ onNotReady }) {
  const [fs, setFs] = React.useState('');
  const handleFs = (e) => {
    const v = e.target.value;
    if (!v) return;
    onNotReady(v);
    setTimeout(() => setFs(''), 50);
  };
  return (
    <footer className="mr-footer">
      <div className="mr-footer__inner">
        {/* 상단 영역: 로고 + 메뉴 / 패밀리사이트 */}
        <div className="mr-footer__top">
          <div className="mr-footer__brand-row">
            <img src="../../assets/logo-eroum.svg" alt="이로움" className="mr-footer__logo"/>
            <div className="mr-footer__links">
              <button className="mr-footer__link" onClick={() => onNotReady('회사소개')}>회사소개</button>
              <button className="mr-footer__link" onClick={() => onNotReady('이용약관')}>이용약관</button>
              <button className="mr-footer__link mr-footer__link--strong" onClick={() => onNotReady('개인정보처리방침')}>개인정보처리방침</button>
            </div>
          </div>
          <div className="mr-footer__family-wrap">
            <select className="mr-footer__family" value={fs} onChange={handleFs}>
              <option value="">패밀리 사이트</option>
              {FAMILY_SITES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <svg className="mr-footer__family-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>

        {/* 중간 영역: 회사 정보 + 고객센터 */}
        <div className="mr-footer__body">
          <div className="mr-footer__about">
            <strong>(주)티에이치케이컴퍼니</strong>
            <div className="mr-footer__info-row">
              대표 : 신종호
              <span className="mr-footer__info-sep">｜</span>사업자등록번호 : 617-86-14330
              <span className="mr-footer__info-sep">｜</span>통신판매업신고번호 : 2016-부산금정-0114
              <span className="mr-footer__info-sep">｜</span>
              <button className="mr-footer__info-link" onClick={() => onNotReady('사업자정보확인')}>사업자정보확인</button>
            </div>
            <div>주소 : 부산광역시 금정구 중앙대로 1815, 5층(구서동, 가루라빌딩)</div>
            <div>사무소 : 서울시 금천구 서부샛길 606, 대성디폴리스 B동 1401호</div>
            <div>기업부설연구소 : 경상남도 김해시 주촌면 소망길 88 메디컬실용화센터 504호</div>
            <div>물류센터 : 인천광역시 서구 이든1로 21</div>
          </div>

          <div className="mr-footer__contacts">
            <div className="mr-footer__contact">
              <div className="mr-footer__contact-label">이로움 고객센터</div>
              <div className="mr-footer__contact-tel">1533-5088</div>
            </div>
            <div className="mr-footer__contact">
              <div className="mr-footer__contact-label">플러스+(대대여) 고객센터</div>
              <div className="mr-footer__contact-tel">1588-4624</div>
            </div>
            <div className="mr-footer__contact-meta">
              <div>평일 08:30 ~ 17:30 (점심 12:20 ~ 13:20, 주말·공휴일 휴무)</div>
              <div>이메일 cs@thkc.co.kr ｜ 팩스 02-861-9084</div>
            </div>
          </div>
        </div>

        {/* 저작권 안내문 */}
        <div className="mr-footer__legal">
          본 쇼핑몰의 콘텐츠 및 모든 정보(UI, UX)는 (주)티에이치케이컴퍼니에 있으며, 어떠한 이유에서도 무단복제, 도용, 캡처, 스크래핑, 배포 등 저작물 사용 시에는 저작권법(제97조5항)에 의해 보호받는 저작물이므로 이를 위반 시에는 법적 처벌을 받을 수 있습니다.
        </div>
        <div className="mr-footer__copy">Copyright ⓒTHKCompany Inc. All rights reserved</div>
      </div>
    </footer>
  );
}

Object.assign(window, { EcFooter });
