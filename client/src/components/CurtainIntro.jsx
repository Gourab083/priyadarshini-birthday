import React, { useEffect, useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import "./CurtainIntro.css";

export default function CurtainIntro({ onOpenStart }) {
  const [isOpening, setIsOpening] = useState(false);
  const [isGone, setIsGone] = useState(false);

  // Lock page scroll while curtain is closed
  useEffect(() => {
    if (!isGone) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isGone]);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Optional callback (also triggers the first-click audio autoplay in Hero)
    if (typeof onOpenStart === "function") {
      onOpenStart();
    }

    // Remove overlay from DOM after the curtain finishes sliding open
    setTimeout(() => {
      setIsGone(true);
    }, 1800);
  };

  if (isGone) return null;

  return (
    <div
      className={`curtain-intro ${isOpening ? "is-opening" : ""}`}
      aria-label="Birthday curtain reveal"
    >
      {/* Left Sliding Curtain Panel */}
      <div className="curtain-panel curtain-left">
        <div className="curtain-edge edge-right" />
      </div>

      {/* Right Sliding Curtain Panel */}
      <div className="curtain-panel curtain-right">
        <div className="curtain-edge edge-left" />
      </div>

      {/* Center Card / Heart Seal */}
      <div className="curtain-center">
        <p className="curtain-eyebrow">
          <Sparkles size={14} /> A Special Surprise
        </p>

        <h1 className="curtain-title">
          For My Panda,
          <br />
          Priyadarshini ❤️
        </h1>

        <button
          type="button"
          className="curtain-open-btn"
          onClick={handleOpen}
        >
          <Heart size={18} fill="#ffffff" />
          <span>Tap to Open</span>
        </button>

        <p className="curtain-hint">Sound on for the full surprise 🎵</p>
      </div>
    </div>
  );
}
