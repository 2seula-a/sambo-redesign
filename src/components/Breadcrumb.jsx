import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb({ current }) {
  return (
    <nav className="crumb" aria-label="현재 위치">
      <Link to="/">HOME</Link>
      <ChevronRight />
      <Link to="/products">제품소개</Link>
      <ChevronRight />
      <span>{current}</span>
    </nav>
  );
}
