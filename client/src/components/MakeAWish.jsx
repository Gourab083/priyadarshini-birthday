import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import confetti from "canvas-confetti";
import { Sparkles, RotateCcw } from "lucide-react";
import "./MakeAWish.css";

const CANDLES = [
  { id: 1, color: "#ff5f9a", stripe: "#ffd6e7" },
  { id: 2, color: "#c06cd4", stripe: "#f5d0fe" },
  { id: 3, color: "#ffb703", stripe: "#fff3b0" },
  { id: 4, color: "#ff4d8d", stripe: "#ffc2d9" },
  { id: 5, color: "#a56bd2", stripe: "#e9d5ff" },
];

const FALLING_ITEMS = [
  { emoji: "✨", left: "6%",  size: "20px", dur: "9s",   delay: "-1s" },
  { emoji: "💖", left: "14%", size: "22px", dur: "11.5s", delay: "-5s" },
  { emoji: "🌸", left: "23%", size: "22px", dur: "10.5s", delay: "-8s" },
  { emoji: "🎈", left: "34%", size: "25px", dur: "12.5s", delay: "-3s" },
  { emoji: "⭐", left: "44%", size: "18px", dur: "9.8s", delay: "-6s" },
  { emoji: "🧁", left: "54%", size: "24px", dur: "12s",  delay: "-2s" },
  { emoji: "💕", left: "64%", size: "20px", dur: "11s",  delay: "-7s" },
  { emoji: "🎉", left: "74%", size: "24px", dur: "10.2s", delay: "-4s" },
  { emoji: "🌸", left: "84%", size: "22px", dur: "11.8s", delay: "-9s" },
  { emoji: "✨", left: "92%", size: "19px", dur: "8.8s", delay: "-3.5s" },
  { emoji: "🍰", left: "48%", size: "24px", dur: "13s",  delay: "-10s" },
  { emoji: "🦋", left: "78%", size: "22px", dur: "13.5s", delay: "-1.5s" },
];

const FALLING_CONFETTI = [
  { color: "#ff5f9a", left: "8%",  dur: "7.8s", delay: "-2s" },
  { color: "#ffd166", left: "19%", dur: "9.2s", delay: "-6s" },
  { color: "#ffffff", left: "30%", dur: "8.4s", delay: "-1s" },
  { color: "#ffb3d1", left: "41%", dur: "10s",  delay: "-5s" },
  { color: "#e9d5ff", left: "58%", dur: "8.8s", delay: "-3s" },
  { color: "#ffd166", left: "69%", dur: "9.5s", delay: "-7s" },
  { color: "#ff85b3", left: "81%", dur: "7.5s", delay: "-4s" },
  { color: "#ffffff", left: "91%", dur: "9s",   delay: "-8s" },
];

export default function MakeAWish() {
  const sectionRef = useRef(null);
  const cakeRef = useRef(null);
  const [extinguished, setExtinguished] = useState([]);
  const allOut = extinguished.length === CANDLES.length;

  // Continuous entrance & idle animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".wish-card", {
        y: 40,
        opacity: 0,
        scale: 0.92,
        duration: 0.85,
        ease: "power3.out",
      });

      gsap.from(".candle-btn", {
        y: -25,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        delay: 0.35,
        ease: "bounce.out",
      });

      // Gentle continuous float on the card
      gsap.to(".wish-card", {
        y: -7,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.9,
      });

      // Gentle breathing motion on the cake
      gsap.to(".cake-wrapper", {
        y: -8,
        scale: 1.02,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Floating corner accents
      gsap.to(".wish-floating-star", {
        y: -14,
        rotation: 12,
        opacity: 1,
        duration: 2.4,
        stagger: 0.35,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Celebrate when all candles are blown out
  useEffect(() => {
    if (!allOut) return;

    const colors = ["#ff5f9a", "#ffd166", "#c06cd4", "#ffffff", "#ffb6c1"];

    // Happy bounce on the cake
    if (cakeRef.current) {
      gsap.fromTo(
        cakeRef.current,
        { scale: 0.94 },
        { scale: 1.05, duration: 0.32, yoyo: true, repeat: 3, ease: "power2.out" }
      );
    }

    confetti({
      particleCount: 130,
      spread: 100,
      origin: { y: 0.55 },
      colors,
    });

    const timer1 = setTimeout(() => {
      confetti({
        particleCount: 75,
        angle: 60,
        spread: 65,
        origin: { x: 0.08, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 75,
        angle: 120,
        spread: 65,
        origin: { x: 0.92, y: 0.65 },
        colors,
      });
    }, 300);

    return () => clearTimeout(timer1);
  }, [allOut]);

  const blowCandle = (id) => {
    if (extinguished.includes(id)) return;
    setExtinguished((prev) => [...prev, id]);

    if (cakeRef.current) {
      gsap.fromTo(
        cakeRef.current,
        { scale: 1 },
        { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }
      );
    }
  };

  const blowAll = () => {
    CANDLES.forEach((c, index) => {
      setTimeout(() => {
        setExtinguished((prev) => (prev.includes(c.id) ? prev : [...prev, c.id]));
      }, index * 110);
    });
  };

  const relightAll = () => {
    setExtinguished([]);
    if (cakeRef.current) {
      gsap.fromTo(
        cakeRef.current,
        { scale: 0.95 },
        { scale: 1, duration: 0.35, ease: "back.out(1.7)" }
      );
    }
  };

  return (
    <section className="wish-section" ref={sectionRef} id="make-a-wish">
      {/* Animated Bokeh Glows */}
      <div className="wish-bokeh w-bokeh-1" aria-hidden="true" />
      <div className="wish-bokeh w-bokeh-2" aria-hidden="true" />
      <div className="wish-bokeh w-bokeh-3" aria-hidden="true" />

      {/* Continuous Falling Emojis & Confetti */}
      <div className="wish-falling-layer" aria-hidden="true">
        {FALLING_ITEMS.map((item, idx) => (
          <span
            key={`w-emoji-${idx}`}
            className="wish-falling-emoji"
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

        {FALLING_CONFETTI.map((item, idx) => (
          <span
            key={`w-conf-${idx}`}
            className="wish-falling-confetti"
            style={{
              left: item.left,
              backgroundColor: item.color,
              animationDuration: item.dur,
              animationDelay: item.delay,
            }}
          />
        ))}
      </div>

      {/* Floating corner accents */}
      <span className="wish-floating-star star-1" aria-hidden="true">✨</span>
      <span className="wish-floating-star star-2" aria-hidden="true">💖</span>
      <span className="wish-floating-star star-3" aria-hidden="true">✨</span>
      <span className="wish-floating-star star-4" aria-hidden="true">🌸</span>

      <div className={`wish-card ${allOut ? "is-celebrating" : ""}`}>
        <p className="wish-eyebrow">
          <Sparkles size={15} /> Close your eyes &amp; make a wish
        </p>

        <h2 className="wish-title">
          {allOut ? "Happy 23rd Birthday, Panda! 🎉" : "Blow Out Your Candles"}
        </h2>

        <p className="wish-subtitle">
          {allOut
            ? "May every dream in your heart come true this year and always. I'm so lucky to celebrate life with you! ❤️"
            : "Tap each candle flame or press the button below to make your birthday wish."}
        </p>

        {/* Interactive Animated Birthday Cake */}
        <div className="cake-stage">
          <div className="cake-wrapper" ref={cakeRef}>
            {/* Warm pulsing glow behind lit candles */}
            {!allOut && <div className="cake-candle-aura" aria-hidden="true" />}

            {/* Candles Row */}
            <div className="candles-row">
              {CANDLES.map((candle) => {
                const isOut = extinguished.includes(candle.id);
                return (
                  <button
                    key={candle.id}
                    type="button"
                    className={`candle-btn ${isOut ? "is-out" : ""}`}
                    onClick={() => blowCandle(candle.id)}
                    aria-label={isOut ? "Candle blown out" : "Tap to blow out candle"}
                  >
                    {!isOut ? (
                      <span className="candle-flame">
                        <span className="flame-core" />
                      </span>
                    ) : (
                      <span className="candle-smoke" />
                    )}
                    <span className="candle-wick" />
                    <span
                      className="candle-stick"
                      style={{
                        background: `repeating-linear-gradient(
                          -45deg,
                          ${candle.color},
                          ${candle.color} 5px,
                          ${candle.stripe} 5px,
                          ${candle.stripe} 9px
                        )`,
                      }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Cake Top Tier */}
            <div className="cake-tier cake-top">
              <div className="cake-icing" />
              <div className="cake-drip drip-1" />
              <div className="cake-drip drip-2" />
              <div className="cake-drip drip-3" />
              <div className="cake-drip drip-4" />
            </div>

            {/* Cake Bottom Tier */}
            <div className="cake-tier cake-bottom">
              <div className="cake-bottom-icing" />
              <span className={`cake-tag ${allOut ? "pulse-tag" : ""}`}>23</span>
            </div>

            {/* Cake Plate */}
            <div className="cake-plate" />
          </div>
        </div>

        {/* Action Button */}
        <div className="wish-actions">
          {!allOut ? (
            <button type="button" className="wish-btn" onClick={blowAll}>
              Blow Out Candles 💨
            </button>
          ) : (
            <button
              type="button"
              className="wish-btn relight-btn"
              onClick={relightAll}
            >
              <RotateCcw size={16} /> Relight Candles
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
