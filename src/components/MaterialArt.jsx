import React from "react";

export default function MaterialArt({ type = "board", label }) {
  return (
    <div className={"material-art " + type} role="img" aria-label={label}>
      <div className="art-lines" />
      <span>{label}</span>
    </div>
  );
}
