import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import confetti from "canvas-confetti";
import { Heart, MailOpen, Languages } from "lucide-react";
import "./LoveLetter.css";

const FALLING_LOVE = [
  { emoji: "💖", left: "7%",  size: "22px", dur: "11s",  delay: "-1s" },
  { emoji: "🌹", left: "16%", size: "24px", dur: "13s",  delay: "-5s" },
  { emoji: "💕", left: "26%", size: "20px", dur: "10.5s", delay: "-8s" },
  { emoji: "✨", left: "36%", size: "18px", dur: "9.5s", delay: "-3s" },
  { emoji: "💗", left: "48%", size: "24px", dur: "12s",  delay: "-7s" },
  { emoji: "🌸", left: "60%", size: "22px", dur: "11.5s", delay: "-2s" },
  { emoji: "💝", left: "72%", size: "24px", dur: "12.8s", delay: "-6s" },
  { emoji: "🌹", left: "82%", size: "22px", dur: "13.2s", delay: "-4s" },
  { emoji: "✨", left: "92%", size: "18px", dur: "9.8s", delay: "-9s" },
];

const MESSAGE_ODIA =
  "ମୁଁ ତମକୁ ନିଜଠୁ ବି ଅଧିକ ଭଲ ପାଏ, ତମକୁ କେବେ କଷ୍ଟରେ ଦେଖିବା ପାଇଁ ଚାହେଁନି। ସବୁବେଳେ ଖୁସିରେ ରୁହ, ଆଗକୁ ଯାଅ, ସଫଳ ହୁଅ — ମୁଁ ତମ ସହ ସବୁବେଳେ ଅଛି। ତମ ଜନ୍ମଦିନରେ ମୁଁ ପାଖରେ ନାହିଁ ବୋଲି ମନ ଖରାପ କରନି, ମୁଁ ସବୁବେଳେ ତମ ସହ ଅଛି।";

const MESSAGE_ROMAN =
  "Mu tama ku nija thu bi adhika bhala pae, tama ku kebe kasta re dekhiba pai chaheni. Sabu bele khusi re ruha, aga ku jao, success hua — mu tama saha sabu bele achi. Tama janma dina re mu pakhare nahi boli mana kharap karani, mu sabu bele tama saha achi.";

export default function LoveLetter() {
  const sectionRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [scriptMode, setScriptMode] = useState("odia"); // "odia" | "roman"
  const [hugs, setHugs] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".letter-header", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.to(".envelope-wrapper", {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openLetter = () => {
    setIsOpen(true);
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.6 },
      colors: ["#ff4d8d", "#ff85b3", "#ffd166", "#ffffff", "#c776b8"],
    });
  };

  const sendHug = () => {
    setHugs((prev) => prev + 1);
    confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.7 },
      colors: ["#ff4d8d", "#ff99c8", "#ffe0f0", "#ffd166"],
      shapes: ["circle"],
    });
  };

  return (
    <section className="letter-section" ref={sectionRef} id="love-letter">
      {/* Ambient Bokeh */}
      <div className="letter-bokeh l-bokeh-1" aria-hidden="true" />
      <div className="letter-bokeh l-bokeh-2" aria-hidden="true" />

      {/* Continuous Falling Hearts & Flowers */}
      <div className="letter-falling-layer" aria-hidden="true">
        {FALLING_LOVE.map((item, idx) => (
          <span
            key={idx}
            className="letter-falling-emoji"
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
      </div>

      <div className="letter-container">
        <div className="letter-header">
          <p className="letter-eyebrow">
            <Heart size={14} fill="currentColor" /> From My Heart To Yours
          </p>
          <h2 className="letter-heading">
            Happy Birthday My Panda,
            <br />
            I Love You Mumma ❤️🐼
          </h2>
        </div>

        {!isOpen ? (
          /* Closed Animated Envelope */
          <button
            type="button"
            className="envelope-wrapper"
            onClick={openLetter}
            aria-label="Open love letter"
          >
            <div className="envelope-body">
              <div className="envelope-flap" />
              <div className="envelope-seal">
                <Heart size={26} fill="#ffffff" color="#ffffff" />
              </div>
              <p className="envelope-prompt">
                <MailOpen size={17} /> Tap to read my message for you
              </p>
            </div>
          </button>
        ) : (
          /* Opened Glass Letter Card */
          <div className="letter-card">
            <div className="letter-top-bar">
              <span className="letter-date">With All My Heart 💌</span>

              <button
                type="button"
                className="script-toggle-btn"
                onClick={() =>
                  setScriptMode((m) => (m === "odia" ? "roman" : "odia"))
                }
              >
                <Languages size={15} />
                <span>{scriptMode === "odia" ? "English Letters" : "ଓଡ଼ିଆ"}</span>
              </button>
            </div>

            <div className="letter-message-box">
              <p
                className={`letter-body ${
                  scriptMode === "odia" ? "odia-text" : "roman-text"
                }`}
              >
                {scriptMode === "odia" ? MESSAGE_ODIA : MESSAGE_ROMAN}
              </p>
            </div>

            <div className="letter-divider" aria-hidden="true">
              <span>❤️</span>
            </div>

            <p className="letter-closing">I love you forever, Mumma 💖🐼</p>

            {/* Extra Interactive Hug Feature */}
            <div className="letter-actions">
              <button type="button" className="hug-btn" onClick={sendHug}>
                <Heart size={16} fill="currentColor" />
                {hugs === 0
                  ? "Send Me a Hug 🤗"
                  : `Virtual Hugs Sent: ${hugs} 💕`}
              </button>

              <button
                type="button"
                className="close-envelope-btn"
                onClick={() => setIsOpen(false)}
              >
                Fold Letter
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
