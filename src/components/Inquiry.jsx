import React from "react";
import Action from "./Action";

export default function Inquiry() {
  return (
    <div className="inquiry">
      <div>
        <p className="eyebrow">PRODUCT INQUIRY</p>
        <h2>제품에 대해 더 알고 싶으신가요?</h2>
      </div>
      <Action to="/support#contact">제품 문의 안내</Action>
    </div>
  );
}
