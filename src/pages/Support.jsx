import React from "react";
import SubHero from "../components/SubHero";
import SectionTitle from "../components/SectionTitle";
import { Phone, MapPin, FileText, ExternalLink } from "lucide-react";

export default function Support() {
  return (
    <>
      <SubHero
        backgroundImage="SUPPORT_HERO.webp"
        backgroundPosition="center 18%"
        mobileBackgroundPosition="76% 18%"
        eyebrow="SUPPORT"
        title="고객지원"
        copy="제품 문의부터 공개 자료까지 필요한 정보를 안내합니다."
      />
      <section className="section shell support-layout">
        <div id="contact" className="support-section">
          <SectionTitle eyebrow="CONTACT" title="제품 문의처" />
          <div className="contact-panel">
            <div>
              <Phone />
              <span>대표 전화</span>
              <a href="tel:0313196523">031-319-6523</a>
            </div>
            <div>
              <MapPin />
              <span>본사</span>
              <p>경기도 시흥시 공단1대로28번길 120</p>
            </div>
          </div>
          <p className="source-note">
            제품 상담은 공식 대표 전화로 문의해 주세요. 이 포트폴리오 사이트는
            문의 내용을 수집하거나 전송하지 않습니다.
          </p>
        </div>
        <div id="brochure" className="support-section">
          <SectionTitle eyebrow="BROCHURE" title="브로슈어" />
          <a
            className="resource-row"
            href="https://www.isambo.com/81/?q=YToxOntzOjEyOiJrZXl3b3JkX3R5cGUiO3M6MzoiYWxsIjt9&bmode=view&idx=5651905&t=board"
            target="_blank"
            rel="noreferrer"
          >
            <FileText />
            <div>
              <b>회사소개서</b>
              <span>공식 홈페이지에서 최신 자료 확인</span>
            </div>
            <ExternalLink />
          </a>
        </div>
        <div id="library" className="support-section">
          <SectionTitle eyebrow="LIBRARY" title="자료실" />
          <a
            className="resource-row"
            href="https://www.isambo.com/"
            target="_blank"
            rel="noreferrer"
          >
            <FileText />
            <div>
              <b>공식 자료실 바로가기</b>
              <span>공시 · 공고 · 제품 관련 공개 자료</span>
            </div>
            <ExternalLink />
          </a>
        </div>
      </section>
    </>
  );
}
