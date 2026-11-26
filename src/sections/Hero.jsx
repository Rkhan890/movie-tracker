
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  ArrowDown,
  Crown,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import "./Hero.css";
import heroImage from "../assets/king-hero.jpg";

const RELEASE_DATE = new Date("2026-12-24T00:00:00+05:30");

const titleLetters = ["K", "I", "N", "G"];

function Hero() {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const updateCountdown = () => {
      const difference = RELEASE_DATE.getTime() - Date.now();

      if (difference <= 0) {
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const countdownItems = timeLeft
    ? [
        { label: "DAYS", value: timeLeft.days },
        { label: "HOURS", value: timeLeft.hours },
        { label: "MINUTES", value: timeLeft.minutes },
        { label: "SECONDS", value: timeLeft.seconds },
      ]
    : [];

  return (
    <section
      className="hero-section"
      id="home"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* CINEMATIC BACKGROUND */}
      <div className="hero-image-overlay" />
      <div className="hero-overlay" />
      <div className="hero-vignette" />
      <div className="hero-red-glow" />
      <div className="hero-grain" />

      {/* DECORATIVE FRAME */}
      <div className="hero-frame">
        <span className="hero-frame-corner top-left" />
        <span className="hero-frame-corner top-right" />
        <span className="hero-frame-corner bottom-left" />
        <span className="hero-frame-corner bottom-right" />
      </div>

      <div className="hero-content">

        {/* PRODUCTION IDENTITY */}
        <motion.div
          className="hero-production"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-production-mark">
            <Crown size={15} strokeWidth={1.6} />
          </div>

          <div className="hero-production-copy">
            <span className="hero-production-overline">
              A CINEMATIC EVENT
            </span>

            <span className="hero-production-name">
              RED CHILLIES ENTERTAINMENT
            </span>
          </div>

          <span className="hero-production-divider" />

          <span className="hero-production-presents">
            PRESENTS
          </span>
        </motion.div>

        {/* DIRECTOR CREDIT */}
        <motion.div
          className="hero-director"
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.45, duration: 0.8 }}
        >
          <span className="hero-director-line" />

          <p>
            A FILM BY <strong>SIDDHARTH ANAND</strong>
          </p>
        </motion.div>

        {/* MAIN TITLE */}
        <div className="hero-title-wrap">
          <motion.h1
            className="hero-title"
            aria-label="KING"
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.1,
              delay: 0.55,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {titleLetters.map((letter, index) => (
              <motion.span
                key={letter}
                className={`hero-title-letter letter-${letter.toLowerCase()}`}
                initial={{
                  opacity: 0,
                  y: 60,
                  filter: "blur(12px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.65 + index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>

          {/* TITLE ACCENT */}
          <motion.div
            className="hero-title-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 0.9,
              delay: 1.3,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <span />
            <span className="hero-title-accent-center" />
            <span />
          </motion.div>
        </div>

        {/* FILM TAGLINE / IDENTITY */}
        <motion.div
          className="hero-tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8 }}
        >
          <span className="hero-tagline-line" />

          <p>
            THE <span>LEGEND</span> RETURNS
          </p>

          <span className="hero-tagline-line" />
        </motion.div>

        {/* RELEASE DATE */}
        <motion.div
          className="hero-release"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <div className="hero-release-icon">
            <CalendarDays size={19} strokeWidth={1.5} />
          </div>

          <div className="hero-release-copy">
            <span className="hero-release-label">
              THEATRICAL RELEASE
            </span>

            <div className="hero-release-date">
              <span className="hero-release-day">24</span>

              <span className="hero-release-separator">/</span>

              <span>12</span>

              <span className="hero-release-separator">/</span>

              <span>2026</span>
            </div>
          </div>

          <span className="hero-release-year">
            CHRISTMAS
            <br />
            EVE
          </span>
        </motion.div>

        {/* ACTIONS */}
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.75 }}
        >
          <a
            href="https://youtu.be/Uu2QK9Z9X5E"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-trailer-btn"
          >
            <span className="hero-trailer-icon">
              <Play size={15} fill="currentColor" />
            </span>

            <span>WATCH TITLE REVEAL</span>

            <ArrowUpRight
              size={15}
              className="hero-button-arrow"
            />
          </a>

          <a
            href="#youtube-tracker"
            className="hero-explore-btn"
          >
            <span>ENTER THE KINGDOM</span>

            <ArrowDown size={15} />
          </a>
        </motion.div>

        {/* COUNTDOWN */}
        <motion.div
          className="hero-countdown"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <div className="countdown-heading">
            <span className="countdown-indicator" />

            <p>THE COUNTDOWN BEGINS</p>

            <span className="countdown-heading-line" />
          </div>

          <div className="countdown-items">
            {timeLeft ? (
              countdownItems.map(({ label, value }) => (
                <div className="countdown-item" key={label}>
                  <strong>
                    {label === "DAYS"
                      ? value
                      : String(value).padStart(2, "0")}
                  </strong>

                  <span>{label}</span>
                </div>
              ))
            ) : (
              <h3 className="countdown-arrived">
                NOW IN CINEMAS
              </h3>
            )}
          </div>
        </motion.div>
      </div>

      {/* BOTTOM CINEMATIC BAR */}
      <div className="hero-bottom">
        <div className="hero-bottom-left">
          <span className="hero-bottom-index">01</span>

          <span className="hero-bottom-divider" />

          <span>THE KINGDOM BEGINS</span>
        </div>

        <div className="hero-scroll-indicator">
          <span>SCROLL TO DISCOVER</span>

          <motion.div
            className="hero-scroll-track"
            animate={{
              scaleY: [0.35, 1, 0.35],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <span className="hero-bottom-right">
          SRK <span>×</span> KING
        </span>
      </div>
    </section>
  );
}

export default Hero;
