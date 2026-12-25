import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import confetti from "canvas-confetti";
import { Volume2, VolumeX } from "lucide-react";

import pp1 from "../assets/pp1.jpeg";
import pp2 from "../assets/pp2.jpeg";
import pp3 from "../assets/pp3.jpeg";
import bdySong from "../assets/bdy song.mp3";
import "./Hero.css";

const BIRTHDAY_MONTH = "DEC";
const BIRTHDAY_DAY = "31";
const BIRTHDAY_YEAR = "2025";
const BIRTHDAY_WEEKDAY = "THURSDAY";

// Emojis & flowers that continuously fall from top to bottom
const FALLING_EMOJIS = [
  { emoji: "🌸", left: "6%",  size: "22px", dur: "11s", delay: "-1s" },
  { emoji: "🦋", left: "16%", size: "26px", dur: "13s", delay: "-5s" },
  { emoji: "💐", left: "26%", size: "22px", dur: "12s", delay: "-8s" },
  { emoji: "🍁", left: "32%", size: "22px", dur: "10s", delay: "-3s" },
  { emoji: "🐝", left: "46%", size: "28px", dur: "14s", delay: "-7s" },
  { emoji: "🐢", left: "38%", size: "26px", dur: "15s", delay: "-10s" },
  { emoji: "🌺", left: "58%", size: "24px", dur: "11.5s", delay: "-2s" },
  { emoji: "🍁", left: "68%", size: "22px", dur: "12.5s", delay: "-9s" },
  { emoji: "🐢", left: "78%", size: "25px", dur: "14.5s", delay: "-4s" },
  { emoji: "🌷", left: "86%", size: "22px", dur: "10.5s", delay: "-6s" },
  { emoji: "🐞", left: "92%", size: "26px", dur: "13.5s", delay: "-11s" },
  { emoji: "🌸", left: "52%", size: "20px", dur: "12s", delay: "-12s" },
  { emoji: "🦋", left: "72%", size: "24px", dur: "15s", delay: "-1s" },
  { emoji: "💐", left: "11%", size: "20px", dur: "13s", delay: "-9.5s" },
  { emoji: "✨", left: "22%", size: "16px", dur: "9s",  delay: "-4.5s" },
  { emoji: "✨", left: "64%", size: "16px", dur: "9.5s", delay: "-2.5s" },
  { emoji: "🌸", left: "82%", size: "20px", dur: "11s", delay: "-7.5s" },
];

// Falling confetti strips
const FALLING_CONFETTI = [
  { color: "#ff5c97", left: "4%",  w: "14px", h: "6px", dur: "8s",  delay: "-2s" },
  { color: "#ff85b3", left: "12%", w: "11px", h: "5px", dur: "9.5s", delay: "-6s" },
  { color: "#ffd166", left: "20%", w: "12px", h: "5px", dur: "7.5s", delay: "-1s" },
  { color: "#ff4d8d", left: "29%", w: "16px", h: "7px", dur: "10s", delay: "-4s" },
  { color: "#ffb3d1", left: "36%", w: "10px", h: "5px", dur: "8.5s", delay: "-7s" },
  { color: "#ffffff", left: "44%", w: "12px", h: "5px", dur: "9s",  delay: "-3s" },
  { color: "#ff5c97", left: "53%", w: "15px", h: "6px", dur: "10.5s", delay: "-5s" },
  { color: "#ffd6e7", left: "61%", w: "11px", h: "5px", dur: "8s",  delay: "-8s" },
  { color: "#ff99c8", left: "69%", w: "14px", h: "6px", dur: "9.5s", delay: "-2.5s" },
  { color: "#ff4d8d", left: "76%", w: "12px", h: "5px", dur: "7.8s", delay: "-6.5s" },
  { color: "#ffd166", left: "84%", w: "13px", h: "6px", dur: "9.2s", delay: "-1.5s" },
  { color: "#ff85b3", left: "93%", w: "11px", h: "5px", dur: "8.8s", delay: "-4.5s" },
  { color: "#ff5c97", left: "48%", w: "10px", h: "5px", dur: "7.2s", delay: "-5.5s" },
  { color: "#ffb3d1", left: "17%", w: "14px", h: "6px", dur: "10.2s", delay: "-9s" },
  { color: "#ffffff", left: "79%", w: "10px", h: "4px", dur: "8.4s", delay: "-3.5s" },
];

// Twinkling bokeh dots
const SPARKLE_DOTS = [
  { top: "9%",  left: "30%", delay: "0s" },
  { top: "14%", left: "62%", delay: "1.2s" },
  { top: "28%", left: "14%", delay: "0.6s" },
  { top: "48%", left: "8%",  delay: "1.8s" },
  { top: "62%", left: "70%", delay: "0.4s" },
  { top: "74%", left: "18%", delay: "1.5s" },
  { top: "82%", left: "58%", delay: "0.9s" },
  { top: "36%", left: "88%", delay: "2.1s" },
  { top: "88%", left: "34%", delay: "1.1s" },
];

export default function Hero() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const heroRef = useRef(null);

  // GSAP animations & opening confetti
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-glass-card", {
        scale: 0.88,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
      });

      gsap.from(".hero-photo-ring", {
        y: 35,
        scale: 0.88,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(".hero-date-card", {
        x: 40,
        y: -20,
        opacity: 0,
        rotation: 12,
        duration: 0.85,
        delay: 0.25,
        ease: "power3.out",
      });

      // Gentle floating motion on cards & photos
      gsap.to(".hero-glass-card", {
        y: -6,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.9,
      });

      gsap.to(".hero-date-card", {
        y: 7,
        rotation: 7,
        duration: 3.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.9,
      });

      gsap.to(".hero-photo-ring", {
        y: -9,
        duration: 3,
        stagger: 0.35,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.9,
      });
    }, heroRef);

    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.55 },
      colors: ["#ff69b4", "#ffb6c1", "#ffffff", "#ffd166", "#d870d6"],
    });

    return () => ctx.revert();
  }, []);

  // Autoplay the song in a continuous loop with first-interaction fallback
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;

    const tryPlay = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          window.removeEventListener("click", tryPlay);
          window.removeEventListener("touchstart", tryPlay);
          window.removeEventListener("keydown", tryPlay);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    };

    tryPlay();

    window.addEventListener("click", tryPlay);
    window.addEventListener("touchstart", tryPlay);
    window.addEventListener("keydown", tryPlay);

    return () => {
      window.removeEventListener("click", tryPlay);
      window.removeEventListener("touchstart", tryPlay);
      window.removeEventListener("keydown", tryPlay);
    };
  }, []);

  const toggleSong = async (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (err) {
        console.error("Audio playback failed:", err);
      }
    }
  };

  return (
    <section className="hero-section" ref={heroRef}>
      {/* Soft Blurred Bokeh Glows */}
      <div className="bokeh bokeh-1" />
      <div className="bokeh bokeh-2" />
      <div className="bokeh bokeh-3" />

      {/* Continuously Scrolling/Falling Emojis, Flowers & Confetti */}
      <div className="falling-layer" aria-hidden="true">
        {FALLING_EMOJIS.map((item, idx) => (
          <span
            key={`emoji-${idx}`}
            className="falling-emoji"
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
            key={`conf-${idx}`}
            className="falling-confetti"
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

        {SPARKLE_DOTS.map((dot, idx) => (
          <span
            key={`dot-${idx}`}
            className="sparkle-dot"
            style={{
              top: dot.top,
              left: dot.left,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      {/* Top-Right Tilted Date Card */}
      <div className="hero-date-card">
        <span className="date-month">{BIRTHDAY_MONTH}</span>
        <span className="date-day">{BIRTHDAY_DAY}</span>
        <span className="date-year">{BIRTHDAY_YEAR}</span>
        <span className="date-pill">{BIRTHDAY_WEEKDAY}</span>
      </div>

      {/* Main Content */}
      <div className="hero-content">
        {/* Left Circular Photo */}
        <div className="hero-photo-ring hero-photo-left">
          <img src={pp1} alt="Priyadarshini 1" className="hero-photo" />
        </div>

        {/* Center Stack: Frosted Glass Card + Center Photo */}
        <div className="hero-center-stack">
          <div className="hero-glass-card">
            <h1 className="hero-title hero-title-styled">
              <span className="hero-title-top">HAPPY BIRTHDAY TO YOU</span>
              <span className="hero-name-highlight">
                PRIYADARSHINI <span className="heart-emoji">❤️</span>
              </span>
              <span className="hero-panda-badge">
                <span className="panda-hash">#</span> PANDA{" "}
                <span className="panda-icon" aria-hidden="true">🐼</span>
              </span>
            </h1>
          </div>

          <div className="hero-photo-ring hero-photo-center">
            <img src={pp2} alt="Priyadarshini 2" className="hero-photo" />
          </div>
        </div>

        {/* Right Circular Photo */}
        <div className="hero-photo-ring hero-photo-right">
          <img src={pp3} alt="Priyadarshini 3" className="hero-photo" />
        </div>
      </div>

      {/* Bottom-Right Song Button */}
      <audio ref={audioRef} src={bdySong} loop autoPlay playsInline />
      <button
        type="button"
        className={`play-song-btn ${isPlaying ? "playing" : ""}`}
        onClick={toggleSong}
      >
        {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
        <span>{isPlaying ? "Pause Song" : "Play Song"}</span>
      </button>
    </section>
  );
}
