import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import confetti from "canvas-confetti";
import "./BirthdaySurprise.css";

const FALLING_EMOJIS = [
  { emoji: "🎂", left: "6%",  size: "28px", dur: "11s", delay: "-1s" },
  { emoji: "🎈", left: "15%", size: "26px", dur: "12.5s", delay: "-5s" },
  { emoji: "🎉", left: "24%", size: "24px", dur: "10.5s", delay: "-8s" },
  { emoji: "💖", left: "34%", size: "22px", dur: "11.5s", delay: "-3s" },
  { emoji: "🧁", left: "44%", size: "26px", dur: "13s", delay: "-7s" },
  { emoji: "🌸", left: "54%", size: "22px", dur: "10s", delay: "-2s" },
  { emoji: "🎁", left: "64%", size: "24px", dur: "12s", delay: "-9s" },
  { emoji: "🎂", left: "74%", size: "28px", dur: "13.5s", delay: "-4s" },
  { emoji: "✨", left: "82%", size: "20px", dur: "9.5s", delay: "-6s" },
  { emoji: "🎀", left: "90%", size: "24px", dur: "11.8s", delay: "-10s" },
  { emoji: "🎈", left: "49%", size: "24px", dur: "14s", delay: "-11s" },
  { emoji: "💕", left: "11%", size: "20px", dur: "12.2s", delay: "-6.5s" },
  { emoji: "🍰", left: "69%", size: "25px", dur: "11.2s", delay: "-2.5s" },
  { emoji: "🎊", left: "94%", size: "22px", dur: "10.8s", delay: "-7.5s" },
];

const SOFT_CONFETTI = [
  { color: "#ff5c97", left: "8%",  w: "14px", h: "7px", dur: "8s", delay: "-1s" },
  { color: "#ffd166", left: "19%", w: "12px", h: "6px", dur: "9.5s", delay: "-5s" },
  { color: "#ff85b3", left: "31%", w: "15px", h: "7px", dur: "7.8s", delay: "-3s" },
  { color: "#c776b8", left: "42%", w: "11px", h: "6px", dur: "10s", delay: "-7s" },
  { color: "#ffb3c6", left: "58%", w: "13px", h: "7px", dur: "8.6s", delay: "-2s" },
  { color: "#ffd6a5", left: "71%", w: "12px", h: "6px", dur: "9.2s", delay: "-6s" },
  { color: "#ff4d8d", left: "83%", w: "14px", h: "7px", dur: "8.2s", delay: "-4s" },
  { color: "#d8a3f0", left: "92%", w: "11px", h: "6px", dur: "9.8s", delay: "-8s" },
];

export default function BirthdaySurprise({ onOpenGift }) {
  const sectionRef = useRef(null);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".surprise-card", {
        y: 35,
        opacity: 0,
        scale: 0.92,
        duration: 0.85,
        ease: "power3.out",
      });

      gsap.to(".surprise-card", {
        y: -7,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.85,
      });

      gsap.to(".surprise-gift-icon", {
        y: -10,
        rotation: 8,
        scale: 1.06,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleOpenGift = () => {
    setOpened(true);

    confetti({
      particleCount: 110,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#ff4d8d", "#ff85b3", "#ffd166", "#ffffff", "#c776b8"],
    });

    if (typeof onOpenGift === "function") {
      onOpenGift();
    }
  };

  return (
    <section className="surprise-section" ref={sectionRef} id="surprise">
      {/* Soft bokeh glow orbs */}
      <div className="surprise-bokeh s-bokeh-1" aria-hidden="true" />
      <div className="surprise-bokeh s-bokeh-2" aria-hidden="true" />
      <div className="surprise-bokeh s-bokeh-3" aria-hidden="true" />

      {/* Falling cakes, emojis & confetti flowing from above */}
      <div className="surprise-falling-layer" aria-hidden="true">
        {FALLING_EMOJIS.map((item, idx) => (
          <span
            key={`s-emoji-${idx}`}
            className="surprise-falling-emoji"
            style={{
              left: item.left,
              fontSize: item.size,
              animationDuration: item.dur,
              animationDelay: item.delay,
            }}
          >
            {item.emoji}
          </span>
        ))}

        {SOFT_CONFETTI.map((item, idx) => (
          <span
            key={`s-conf-${idx}`}
            className="surprise-falling-confetti"
            style={{
              left: item.left,
              width: item.w,
              height: item.h,
              backgroundColor: item.color,
              animationDuration: item.dur,
              animationDelay: item.delay,
            }}
          />
        ))}
      </div>

      {/* Main Surprise Card */}
      <div className="surprise-card">
        <div className="surprise-gift-icon" role="img" aria-label="Gift box">
          🎁
        </div>

        <h2 className="surprise-title">Birthday Surprise</h2>
        <p className="surprise-subtitle">
          Click the button below to reveal your surprise!
        </p>

        <button
          type="button"
          className={`open-gift-btn ${opened ? "is-opened" : ""}`}
          onClick={handleOpenGift}
        >
          OPEN GIFT
        </button>
      </div>
    </section>
  );
}
    