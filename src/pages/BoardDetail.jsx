import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import SubHero from "../components/SubHero";
import Inquiry from "../components/Inquiry";
import { useSearchParams } from "react-router-dom";
const A = import.meta.env.BASE_URL;

const boards = [
  {
    cat: "편면",
    filter: "single",
    ko: "편면 골판지",
    en: "Single Faced Board",
    desc: "골심지 한쪽에 라이너를 접착한 구조로, 완충재와 고정재 및 합지용 소재 등에 활용됩니다.",
    use: "완충재 · 고정재 · 합지 가공",
    image: "Single.webp",
  },
  {
    cat: "양면",
    filter: "single-wall",
    ko: "양면 골판지",
    en: "Single Wall Board",
    desc: "골심지 양쪽에 라이너를 접착한 가장 일반적인 구조로, 다양한 포장 상자 제작에 활용됩니다.",
    use: "일반 상품 · 택배 · 유통 포장",
    image: "Single_wall.webp",
  },
  {
    cat: "이중양면",
    filter: "double-wall",
    ko: "이중양면 골판지",
    en: "Double Wall Board",
    desc: "두 겹의 골 구조와 세 장의 라이너로 구성되어 내구성과 완충성이 필요한 포장에 활용됩니다.",
    use: "중량물 · 수출 · 보호 포장",
    image: "Double_wall.webp",
  },
];
export default function BoardDetail() {
  const [params, setParams] = useSearchParams();
  const f = boards.find((board) => board.filter === params.get("filter"))?.cat ?? "전체";
  const shown = f === "전체" ? boards : boards.filter((x) => x.cat === f);
  return (
    <>
      <SubHero
        eyebrow="CORRUGATED BOARD"
        title="골판지 원단"
        backgroundImage="BOARD_HERO.webp"
        backgroundPosition="center 55%"
      >
        <Breadcrumb current="골판지 원단" />
      </SubHero>
      <section className="shell detail-body">
        <div className="filters" role="group" aria-label="제품 필터">
          {["전체", "편면", "양면", "이중양면"].map((x) => (
            <button
              className={f === x ? "active" : ""}
              aria-pressed={f === x}
              onClick={() => {
                const filter = boards.find((board) => board.cat === x)?.filter;
                setParams(filter ? { filter } : {});
              }}
              key={x}
            >
              {x}
            </button>
          ))}
        </div>
        <div className="board-list">
          {shown.map((b) => (
            <article className="board-row" key={b.ko}>
              <img className="board-image" src={`${A}images/${b.image}`} alt={b.ko + " 단면 구조"} />
              <div>
                <p className="eyebrow">{b.en}</p>
                <h2>{b.ko}</h2>
                <p>{b.desc}</p>
                <dl>
                  <dt>주요 용도</dt>
                  <dd>{b.use}</dd>
                </dl>
              </div>
            </article>
          ))}
        </div>
        <Inquiry />
      </section>
    </>
  );
}
