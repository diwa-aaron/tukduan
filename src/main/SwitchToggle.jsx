import React, { useState } from "react";
import "./SwitchToggle.css";

const SwitchToggle = () => {
  const [active, setActive] = useState("NLLB");

  return (
    <div className="switch-toggle">
      {/* Sliding highlight */}
      <div className={`highlight ${active === "mT5" ? "right" : "left"}`} />

      <button
        className={`toggle-btn ${active === "NLLB" ? "active" : ""}`}
        onClick={() => setActive("NLLB")}
      >
        NLLB
      </button>
      <button
        className={`toggle-btn ${active === "mT5" ? "active" : ""}`}
        onClick={() => setActive("mT5")}
      >
        mT5
      </button>
    </div>
  );
};

export default SwitchToggle;
