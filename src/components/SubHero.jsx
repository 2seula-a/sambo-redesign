import React from "react";

export default function SubHero({
  eyebrow,
  title,
  copy,
  backgroundImage,
  backgroundPosition,
  mobileBackgroundPosition,
  children,
}) {
  const imageUrl = `${import.meta.env.BASE_URL}images/${encodeURI(backgroundImage)}`;
  return (
    <section
      className="subhero"
      style={{
        "--subhero-image": `url("${imageUrl}")`,
        "--subhero-position": backgroundPosition,
        "--subhero-mobile-position": mobileBackgroundPosition,
      }}
    >
      <div className="shell">
        {children}
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {copy && <p className="subhero-copy">{copy}</p>}
      </div>
    </section>
  );
}
