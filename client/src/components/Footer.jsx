import React from "react";
import { Heart, ArrowUp } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bdy-footer">
      <div className="footer-glow" aria-hidden="true" />

      <div className="footer-content">
        <p className="footer-wish">
          Once again, Happy 23rd Birthday, Priyadarshini!{" "}
          <span className="footer-panda" aria-hidden="true">🐼</span>
        </p>

        <div className="footer-divider" aria-hidden="true">
          <span />
          <Heart size={16} fill="#ff4d8d" color="#ff4d8d" />
          <span />
        </div>

        <p className="footer-credit">
          Created with <Heart size={15} fill="#ff4d8d" color="#ff4d8d" className="inline-heart" /> by{" "}
          <strong>Gourab</strong>, your hubby
        </p>

        <p className="footer-subtext">Forever &amp; always yours • Dec 31</p>

        <button
          type="button"
          className="back-to-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
        >
          <ArrowUp size={15} />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
}
