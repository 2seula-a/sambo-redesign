import React from "react";
import SubHero from "../components/SubHero";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Products() {
  return (
    <>
      <SubHero
        backgroundImage="PRODUCTS_HERO.webp"
        backgroundPosition="center 52%"
        eyebrow="PRODUCTS"
        title="포장의 시작부터 완성까지"
        copy="제품 특성과 유통 환경을 고려한 골판지 원단과 상자를 소개합니다."
      />
      <section className="section shell">
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard p={p} key={p.to} />
          ))}
        </div>
      </section>
    </>
  );
}
