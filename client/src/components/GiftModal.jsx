import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import pp4 from "../assets/pp4.jpeg";
import "./GiftModal.css";

export default function GiftModal({ isOpen, onClose }) {
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      gsap.from(".gift-modal-photo-card", {
        y: -40,
        scale: 0.88,
        opacity: 0,
        duration: 0.65,
        ease: "back.out(1.4)",
      });

      gsap.from(".gift-modal-message-card", {
        y: 35,
        opacity: 0,
        duration: 0.65,
        delay: 0.18,
        ease: "power3.out",
      });
    }, overlayRef);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="gift-modal-overlay"
      ref={overlayRef}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Birthday Surprise Message"
    >
      {/* Top-Right Close Button */}
      <button
        type="button"
        className="gift-modal-close"
        onClick={onClose}
        aria-label="Close surprise"
      >
        <X size={22} strokeWidth={2.5} />
      </button>

      {/* Stop click propagation so clicking inside cards doesn't close the modal */}
      <div
        className="gift-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Framed Polaroid Photo Card */}
        <div className="gift-modal-photo-card">
          <h3 className="photo-card-heading">
            HAPPY BIRTHDAY,
            <br />
            <span>PANDA!</span>
          </h3>

          <div className="photo-card-frame">
            <img src={pp4} alt="Happy Birthday Panda" className="photo-card-img" />
            <span className="frame-deco deco-left" aria-hidden="true">🎈</span>
            <span className="frame-deco deco-right" aria-hidden="true">🎁</span>
          </div>

          <p className="photo-card-caption">
            Wishing you a day as beautiful as you are!
            <br />
            <span>— With Love</span>
          </p>
        </div>

        {/* Frosted Pink Message Card */}
        <div className="gift-modal-message-card">
          <h2 className="message-card-title">Dearest Panda,</h2>
          <p className="message-card-body">
            Happy 23rd Birthday! Wishing you a day filled with love, laughter, and joy.
            May this new year bring you endless happiness and success.
          </p>
          <p className="message-card-sign">
            With all my love,
            <br />
            Your Husband ❤️
          </p>
        </div>
      </div>
    </div>
  );
}
