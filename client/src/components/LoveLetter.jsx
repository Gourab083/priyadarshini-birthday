import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import confetti from "canvas-confetti";
import { Heart, MailOpen, Languages, Sparkles } from "lucide-react";
import "./LoveLetter.css";

const FALLING_LOVE = [
  { emoji: "🐼", left: "5%",  size: "22px", dur: "13s",  delay: "-2s" },
  { emoji: "💖", left: "13%", size: "22px", dur: "11s",  delay: "-1s" },
  { emoji: "🌹", left: "22%", size: "24px", dur: "12.5s", delay: "-5s" },
  { emoji: "💕", left: "32%", size: "20px", dur: "10.5s", delay: "-8s" },
  { emoji: "✨", left: "42%", size: "18px", dur: "9.5s", delay: "-3s" },
  { emoji: "💗", left: "52%", size: "24px", dur: "12s",  delay: "-7s" },
  { emoji: "🌸", left: "62%", size: "22px", dur: "11.5s", delay: "-2s" },
  { emoji: "💝", left: "72%", size: "24px", dur: "12.8s", delay: "-6s" },
  { emoji: "🐼", left: "80%", size: "22px", dur: "14s",  delay: "-4s" },
  { emoji: "🌹", left: "88%", size: "22px", dur: "13.2s", delay: "-9s" },
  { emoji: "✨", left: "94%", size: "18px", dur: "9.8s", delay: "-1.5s" },
];

const MESSAGES = {
  odia: {
    label: "ଓଡ଼ିଆ",
    body: "ଜନ୍ମଦିନର ଅନେକ ଅନେକ ଶୁଭେଚ୍ଛା ଓ ଅଭିନନ୍ଦନ! ଭଗବାନ ତମର ମଙ୍ଗଳ କରନ୍ତୁ, ସବୁବେଳେ ଖୁସିରେ ରୁହ, ସବୁବେଳେ ହସୁଥାଅ, ଆଉ ସବୁବେଳେ ସୁରକ୍ଷିତ ରୁହ। ମୁଁ ତମକୁ ନିଜଠୁ ବି ଅଧିକ ଭଲ ପାଏ, ବହୁତ ଭଲ ପାଏ। ତମକୁ କେବେ କଷ୍ଟରେ ଦେଖିବା ପାଇଁ ଚାହେଁନି। ସବୁବେଳେ ଖୁସିରେ ରୁହ, ଆଗକୁ ଯାଅ, ସଫଳ ହୁଅ — ମୁଁ ତମ ସହ ସବୁବେଳେ ଅଛି। ତମ ଜନ୍ମଦିନରେ ମୁଁ ପାଖରେ ନାହିଁ ବୋଲି ମନ ଖରାପ କରନି, ମୁଁ ସବୁବେଳେ ତମ ସହ ଅଛି, ଚିନ୍ତା କରନି।",
    closing: "I love you forever, My Panda 🐼❤️",
    className: "odia-text",
  },
  roman: {
    label: "Roman Odia",
    body: "Janmadina ra anek anek subhecha o abhinandana! God bless you, always stay happy, keep always smiling, always stay safe. Mu tama ku nija thu bi adhika bhala pae, bohut bhala pae. Tama ku kebe kasta re dekhiba pai chaheni. Sabu bele khusi re ruha, aga ku jao, success hua — mu tama saha sabu bele achi. Tama janma dina re mu pakhare nahi boli mona kharap karani, mu sabu bele tama saha achi, don't worry.",
    closing: "I love you forever, My Panda 🐼❤️",
    className: "roman-text",
  },
  english: {
    label: "English",
    body: "Many, many happy returns of the day and warmest birthday wishes! God bless you, always stay happy, keep smiling always, and always stay safe. I love you even more than myself — I love you so, so much. I never want to see you in any pain or sadness. Always stay happy, keep moving forward, and achieve great success — I am always by your side. Don't feel sad that I'm not physically near you on your birthday; I am always with you, don't worry.",
    closing: "I love you forever, My Panda 🐼❤️",
    className: "roman-text",
  },
};

const PROMISES = [
  "Always With You 🤝",
  "Forever My Panda 🐼",
  "Never Alone 💖",
  "Keep Smiling Always 😊",
];

export default function LoveLetter() {
  const sectionRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState("odia"); // "odia" | "roman" | "english"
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
      particleCount: 100,
      spread: 88,
      origin: { y: 0.58 },
      colors: ["#ff4d8d", "#ff85b3", "#ffd166", "#ffffff", "#c776b8"],
    });
  };

  const sendHug = () => {
    setHugs((prev) => prev + 1);
    confetti({
      particleCount: 50,
      spread: 75,
      origin: { y: 0.7 },
      colors: ["#ff4d8d", "#ff99c8", "#ffe0f0", "#ffd166"],
      shapes: ["circle"],
    });
  };

  const currentMsg = MESSAGES[lang];

  return (
    <section className="letter-section" ref={sectionRef} id="love-letter">
      {/* Ambient Bokeh */}
      <div className="letter-bokeh l-bokeh-1" aria-hidden="true" />
      <div className="letter-bokeh l-bokeh-2" aria-hidden="true" />

      {/* Continuous Falling Hearts, Flowers & Pandas */}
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
            I Love You forever ❤️🐼💖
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
                <MailOpen size={17} /> Tap to read my special wish
              </p>
            </div>
          </button>
        ) : (
          /* Opened Glass Letter Card */
          <div className="letter-card">
            <div className="letter-top-bar">
              <span className="letter-date">
                <Sparkles size={14} /> With All My Love 💌
              </span>

              {/* 3-Way Odia / Roman Odia / English Translate Toggle */}
              <div className="lang-toggle-group" role="group" aria-label="Translate message">
                <Languages size={15} className="lang-icon" />
                {Object.entries(MESSAGES).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    className={`lang-btn ${lang === key ? "active" : ""}`}
                    onClick={() => setLang(key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="letter-message-box" key={lang}>
              <p className={`letter-body ${currentMsg.className}`}>
                {currentMsg.body}
              </p>
            </div>

            {/* Extra Romantic Promise Badges */}
            <div className="promise-badges">
              {PROMISES.map((text, idx) => (
                <span key={idx} className="promise-pill">
                  {text}
                </span>
              ))}
            </div>

            <div className="letter-divider" aria-hidden="true">
              <span>❤️</span>
            </div>

            <p className="letter-closing">{currentMsg.closing}</p>

            {/* Virtual Hug & Fold Controls */}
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
