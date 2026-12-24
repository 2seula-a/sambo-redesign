import React, { useEffect, useState } from "react";
import {
  Box,
  FileText,
  Layers,
  Network,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import SubHero from "../components/SubHero";
import SectionTitle from "../components/SectionTitle";
const imageBase = `${import.meta.env.BASE_URL}images/`;
const productionSteps = [
  [FileText, "원지 생산"],
  [Layers, "골판지 원단"],
  [Box, "상자 가공"],
];

function SustainabilityImages() {
  const [secondReady, setSecondReady] = useState(false);
  const [showSecond, setShowSecond] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!secondReady || reducedMotion) return;
    const timer = window.setInterval(
      () => setShowSecond((current) => !current),
      5000,
    );
    return () => window.clearInterval(timer);
  }, [secondReady, reducedMotion]);

  const secondVisible = showSecond && !reducedMotion;
  return (
    <div className="material-art company-image-rotation">
      <img
        src={`${imageBase}Paperboard.png`}
        alt="골판지 소재"
        aria-hidden={secondVisible}
      />
      <img
        className={
          secondVisible
            ? "company-image-overlay is-visible"
            : "company-image-overlay"
        }
        src={`${imageBase}Recycled%20paper.png`}
        alt="재생 종이 소재"
        aria-hidden={!secondVisible}
        onLoad={async (event) => {
          try {
            await event.currentTarget.decode();
            setSecondReady(true);
          } catch {
            // Keep the first image visible if the second cannot be decoded.
          }
        }}
      />
    </div>
  );
}

export default function Company() {
  return (
    <div className="company-page">
      <SubHero
        backgroundImage="COMPANY.webp"
        backgroundPosition="center 25%"
        mobileBackgroundPosition="85% 25%"
        eyebrow="COMPANY"
        title="소재를 이해하는 기술, 신뢰를 만드는 품질"
        copy="1973년부터 이어온 골판지 제조 경험을 바탕으로 포장의 다음 가치를 만듭니다."
      />
      <section className="section company-about">
        <div className="shell intro-grid">
          <SectionTitle
            eyebrow="ABOUT SAMBO"
            title="원지에서 상자까지 이어지는 전문성"
          />
          <div className="lead">
            <p>
              삼보판지그룹은 원지 생산부터 골판지상자 가공까지 수직 계열화를
              이룬 골판지 전문 생산기업입니다.
            </p>
            <p>
              시화공장과 익산공장을 중심으로 생산 체계를 운영하며, 고객이 원하는
              제품을 신속하고 정확하게 공급할 수 있는 환경을 구축해 왔습니다.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <SectionTitle
            eyebrow="PRODUCTION SYSTEM"
            title="원지부터 완성된 포장재까지"
            copy="수직 계열화를 통한 포장재 생산 체계"
          />
          <ol className="production-flow">
            {productionSteps.map(([Icon, title]) => (
              <li key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section company-history">
        <div className="shell">
          <SectionTitle
            eyebrow="HISTORY"
            title="50여 년, 포장 산업과 함께한 시간"
          />
          <div className="timeline">
            {[
              ["1973", "삼보판지공업사 설립"],
              ["1981", "주식회사 삼보판지로 상호 변경"],
              ["1994", "코스닥시장 상장"],
              ["2019", "익산공장 완공"],
            ].map(([y, t]) => (
              <div className="time reveal" key={y}>
                <strong>{y}</strong>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section company-strengths" id="technology">
        <div className="shell">
          <SectionTitle eyebrow="MANUFACTURING" title="제조 경쟁력" />
          <div className="feature-grid">
            {[
              [
                "VERTICAL SYSTEM",
                "수직 계열화",
                "원지 생산부터 골판지 상자 가공까지 연결된 생산 체계",
                Network,
              ],
              [
                "AUTOMATION",
                "자동화 설비",
                "생산과 물류의 효율을 높이는 자동화 시스템",
                Settings2,
              ],
              [
                "QUALITY",
                "품질 경영",
                "ISO 9001 기반의 체계적인 품질 관리",
                ShieldCheck,
              ],
            ].map(([label, title, copy, Icon]) => (
              <article className="feature reveal" key={label}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section sustainability" id="sustainability">
        <div className="shell split">
          <div>
            <SectionTitle
              eyebrow="SUSTAINABILITY"
              title="환경을 고려한 제조 기준"
            />
            <p className="lead">
              삼보판지그룹은 ISO 14001과 FSC® 인증을 공개하고 있습니다. 확인
              가능한 인증 범위 안에서 책임 있는 소재와 제조 환경을 지향합니다.
            </p>
          </div>
          <SustainabilityImages />
        </div>
      </section>
    </div>
  );
}
