import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import SubHero from "../components/SubHero";
import Inquiry from "../components/Inquiry";
import { useSearchParams } from "react-router-dom";
const A = import.meta.env.BASE_URL;

const boxProducts = [
  ["공산품", "Industrial.webp", "일반 공산품의 보관과 유통을 위한 포장 상자"],
  ["농산물", "agriculture.webp", "과일, 채소 등 농산물의 보관 및 운송을 위한 상자"],
  ["대형상자", "Large_box.webp", "부피가 큰 제품의 포장을 위한 대형 골판지 상자"],
  ["왁스코팅", "Wax_coating.webp", "습기에 노출되기 쉬운 제품을 위한 코팅 상자"],
  ["조립상자", "Assembly_box.webp", "접어서 조립할 수 있도록 설계된 포장 상자"],
  ["프리프린팅", "Pre-printing.webp", "원지에 사전 인쇄하여 제품과 브랜드 정보를 표현한 상자"],
];
const boxDrawings = [
    ["RSC형", "RSC.webp", "상·하부 날개가 맞닿는 대표적인 정규 슬롯형 상자 구조"],
    ["Die-cut형", "Die-cut.webp", "목적에 맞춘 칼선을 사용해 한 번에 타발하는 조립형 구조"],
    ["Tray형", "Tray.webp", "제품을 담고 진열하기 편리한 얕은 트레이형 구조"],
];
export default function BoxDetail() {
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") === "drawing" ? "drawing" : "intro";
  return (
    <>
      <SubHero
        eyebrow="CORRUGATED BOX"
        title="골판지 상자"
        backgroundImage="BOX_HERO.webp"
        backgroundPosition="center 48%"
      >
        <Breadcrumb current="골판지 상자" />
      </SubHero>
      <section className="section shell">
        <div className="tabs" role="tablist">
          <button
            role="tab"
            aria-selected={tab === "intro"}
            className={tab === "intro" ? "active" : ""}
            onClick={() => setParams({ tab: "intro" })}
          >
            제품 소개
          </button>
          <button
            role="tab"
            aria-selected={tab === "drawing"}
            className={tab === "drawing" ? "active" : ""}
            onClick={() => setParams({ tab: "drawing" })}
          >
            상자 전개도
          </button>
        </div>
        {tab === "intro" ? (
          <div className="box-grid box-product-grid">
            {boxProducts.map(([name, image, description]) => (
              <article className="box-item box-product reveal" key={name}>
                <h2>{name}</h2>
                <img src={`${A}images/CORRUGATED-BOX/${image}`} alt={name + " 포장 상자"} />
                <p>{description}</p>
              </article>
            ))}
          </div>
        ) : (
        <>
        <div className="box-grid">
          {boxDrawings.map(([t, image, d]) => (
            <article className="box-item reveal" key={t}>
              <img className="box-drawing" src={`${A}images/${image}`} alt={t + " 구조 전개도"} />
              <p className="eyebrow">STRUCTURE</p>
              <h2>{t}</h2>
              <p>{d}</p>
            </article>
          ))}
        </div>
        <p className="source-note">
          ※ 구조 이미지는 이해를 돕기 위한 도식이며 실제 생산 규격은 상담을 통해
          확인할 수 있습니다.
        </p>
        </>
        )}
        <Inquiry />
      </section>
    </>
  );
}
