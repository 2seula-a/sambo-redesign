import React from "react";
import SubHero from "../components/SubHero";
import { MapPin } from "lucide-react";
import { factories } from "../data/factories";
const A = import.meta.env.BASE_URL;

export default function Business() {
  return (
    <>
      <SubHero
        backgroundImage="BUSINESS_HERO.webp"
        backgroundPosition="center 42%"
        eyebrow="BUSINESS"
        title="생산과 물류를 연결하는 두 거점"
        copy="시화와 익산, 고객의 요구에 대응하는 생산 기반을 소개합니다."
      />
      <section className="section shell factory-list">
        {factories.map((f) => (
          <article id={f.id} className="factory-detail reveal" key={f.id}>
            <img className="factory-detail-image" src={`${A}images/${f.id.toUpperCase()}.webp`} alt={f.title} />
            <div>
              <p className="eyebrow">{f.en}</p>
              <h2>{f.title}</h2>
              <p>{f.copy}</p>
              <dl>
                <dt>
                  <MapPin />
                  위치
                </dt>
                <dd>{f.address}</dd>
                <dt>생산능력</dt>
                <dd>{f.capacity}</dd>
                <dt>생산제품</dt>
                <dd>골판지 · 골판지상자</dd>
              </dl>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
