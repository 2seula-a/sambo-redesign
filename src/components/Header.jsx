import React from "react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
const A = import.meta.env.BASE_URL;

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="삼보 홈">
      <img src={`${A}images/sambo-logo.svg`} alt="SAMBO" />
      <span>주식회사 삼보판지</span>
    </Link>
  );
}
const nav = [
  ["/company", "회사소개"],
  ["/products", "제품"],
  ["/business", "사업장"],
  ["/support", "고객지원"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  return (
    <header className="header">
      <div className="header-inner">
        <Brand />
        <button
          className="menu-btn"
          aria-label="메뉴 열기"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav open" : "nav"} aria-label="주 메뉴">
          {nav.map(([to, label]) => (
            <div className="nav-item" key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  isActive || loc.pathname.startsWith(to + "/") ? "active" : ""
                }
              >
                {label}
              </NavLink>
              {to === "/products" && (
                <div className="subnav">
                  <Link to="/products/board">골판지 원단</Link>
                  <Link to="/products/box">골판지 상자</Link>
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
