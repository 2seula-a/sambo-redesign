import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Action({ to, children, light = false }) {
  return (
    <Link className={"action " + (light ? "light" : "")} to={to}>
      {children}
      <ArrowRight size={18} />
    </Link>
  );
}
