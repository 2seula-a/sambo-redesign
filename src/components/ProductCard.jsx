import React from "react";
import { Link } from "react-router-dom";
import Action from "./Action";
const A = import.meta.env.BASE_URL;

export default function ProductCard({ p }) {
  return (
    <article className="product-card reveal">
      <Link to={p.to} className="image-zoom">
        <img src={`${A}images/${p.image}`} alt={p.ko} />
      </Link>
      <p className="eyebrow">{p.en}</p>
      <h3>{p.ko}</h3>
      <p>{p.desc}</p>
      <div className="tags">
        {p.tags.map(([label, query]) => (
          <Link key={query} to={`${p.to}?${query}`}>{label}</Link>
        ))}
      </div>
      <Action to={p.to}>제품 상세보기</Action>
    </article>
  );
}
