import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import ScrollTop from "./components/ScrollTop";
import Action from "./components/Action";
import Home from "./pages/Home";
import Company from "./pages/Company";
import Products from "./pages/Products";
import BoardDetail from "./pages/BoardDetail";
import BoxDetail from "./pages/BoxDetail";
import Business from "./pages/Business";
import Support from "./pages/Support";

export default function App() {
  return (
    <>
      <ScrollTop />
      <Reveal />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/company" element={<Company />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/board" element={<BoardDetail />} />
          <Route path="/products/box" element={<BoxDetail />} />
          <Route path="/business" element={<Business />} />
          <Route path="/support" element={<Support />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <section className="notfound shell">
      <p className="eyebrow">404</p>
      <h1>페이지를 찾을 수 없습니다.</h1>
      <Action to="/">홈으로 돌아가기</Action>
    </section>
  );
}
