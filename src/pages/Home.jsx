import React from "react";
import Action from "../components/Action";
import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";
import { ArrowRight, Mail, Download, FileText, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
const A = import.meta.env.BASE_URL;

export default function Home() {
  return (
    <>
      <section className="hero">
        <div
          className="hero-art"
          style={{ backgroundImage: `url("${A}images/hero.svg")` }}
          aria-hidden="true"
        />
        <div className="shell hero-content">
          <p className="eyebrow">MATERIAL TO VALUE</p>
          <h1>
            기술로 완성하는{" "}
            <br className="hero-title-break" />
            포장의 가치
          </h1>
          <p className="hero-copy">골판지부터 포장 솔루션까지</p>
          <div className="hero-actions">
            <a className="action light" href="#products">
              제품 알아보기
              <ArrowRight size={18} />
            </a>
            <Action to="/company" light>
              기업 소개
            </Action>
          </div>
        </div>
      </section>
      <section className="section shell" id="products">
        <SectionTitle
          eyebrow="OUR PRODUCTS"
          title="삼보판지의 제품"
          copy="목적에 맞는 소재에서 완성도 높은 포장까지, 제품의 가치를 안전하게 전달합니다."
        />
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard p={p} key={p.to} />
          ))}
        </div>
      </section>
      <section className="strength">
        <div className="shell">
          <SectionTitle
            eyebrow="OUR STRENGTH"
            title="축적된 경험과 제조 기술"
          />
          <div className="stats">
            {[
              ["1973", "설립 연도"],
              ["50년+", "제조 경험"],
              ["2개", "생산 사업장"],
            ].map(([n, l]) => (
              <div className="stat reveal" key={l}>
                <strong>{n}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Split
        type="technology"
        eyebrow="TECHNOLOGY"
        title="원지부터 완성된 포장재까지"
        copy="원지 생산부터 골판지 원단과 상자 가공까지 이어지는 수직 계열화와 자동화 설비를 기반으로 안정적인 품질을 추구합니다."
        to="/company#technology"
      />
      <Split
        reverse
        type="paper"
        eyebrow="SUSTAINABILITY"
        title="지속가능한 포장 문화를 만듭니다."
        copy="ISO 14001과 FSC® 인증을 바탕으로 소재의 순환과 환경을 고려한 제조 문화를 이어갑니다."
        to="/company#sustainability"
      />
      <section className="section shell">
        <SectionTitle eyebrow="BUSINESS" title="사업장 소개" />
        <div className="factory-grid">
          <FactoryCard id="sihwa" title="시화공장" sub="SIHWA FACTORY" />
          <FactoryCard id="iksan" title="익산공장" sub="IKSAN FACTORY" />
        </div>
      </section>
      <section className="support-strip">
        <div className="shell">
          <SectionTitle
            eyebrow="CUSTOMER SUPPORT"
            title="필요한 정보를 빠르게 확인하세요"
          />
          <div className="support-cards">
            {[
              [Mail, "제품 문의", "공식 문의처 안내"],
              [Download, "브로슈어", "공식 회사소개서 확인"],
              [FileText, "자료실", "공개 자료 및 링크"],
            ].map(([I, t, d], i) => (
              <Link
                to={"/support#" + ["contact", "brochure", "library"][i]}
                className="support-card reveal"
                key={t}
              >
                <I />
                <div>
                  <b>{t}</b>
                  <span>{d}</span>
                </div>
                <ChevronRight />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
function Split({ reverse, type, eyebrow, title, copy, to }) {
  const image = type === "technology" ? "TECHNOLOGY.svg" : "SUSTAINABILITY.svg";
  return (
    <section className={"split-section " + (reverse ? "reverse" : "")}>
      <div className="shell split">
        <div className="split-visual reveal">
          <img src={`${A}images/${image}`} alt={title} />
        </div>
        <div className="split-copy reveal">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p>{copy}</p>
          <Action to={to}>자세히 보기</Action>
        </div>
      </div>
    </section>
  );
}
function FactoryCard({ id, title, sub }) {
  const image = id === "sihwa" ? "SIHWA.webp" : "IKSAN.webp";
  return (
    <article className="factory-card reveal" id={id}>
      <img className="factory-image" src={`${A}images/${image}`} alt={title} />
      <div>
        <p className="eyebrow">{sub}</p>
        <h3>{title}</h3>
        <Action to={"/business#" + id}>상세보기</Action>
      </div>
    </article>
  );
}
