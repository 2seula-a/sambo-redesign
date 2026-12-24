import React from "react";
import { ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <div className="footer-company">주식회사 삼보판지</div>
          <p>소재의 가능성을 포장의 가치로 연결합니다.</p>
        </div>
        <div>
          <b>CONTACT</b>
          <p>
            경기도 시흥시 공단1대로28번길 120
            <br />
            031-319-6523
          </p>
        </div>
        <div>
          <b>LINK</b>
          <p>
            <a href="https://www.isambo.com/" target="_blank" rel="noreferrer">
              공식 홈페이지 <ExternalLink size={14} />
            </a>
            <br />
            <a
              href="https://www.isambo.com/?mode=privacy"
              target="_blank"
              rel="noreferrer"
            >
              개인정보처리방침
            </a>
          </p>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© SAMBO REDESIGN STUDY</span>
        <span>개인 포트폴리오용 비공식 리뉴얼 사이트입니다.</span>
      </div>
    </footer>
  );
}
