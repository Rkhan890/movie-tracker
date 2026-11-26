
import { motion } from "framer-motion";

import {
  Crown,
  CalendarDays,
  Clapperboard,
  Film,
  Building2,
  Zap,
  Ticket,
  ArrowUpRight,
  Play,
} from "lucide-react";

import "./About.css";

const movieFacts = [
  {
    label: "LEAD ACTOR",
    value: "Shah Rukh Khan",
    icon: Crown,
  },
  {
    label: "DIRECTOR",
    value: "Siddharth Anand",
    icon: Clapperboard,
  },
  {
    label: "PRODUCTION",
    value: "Red Chillies & Marflix",
    icon: Building2,
  },
  {
    label: "GENRE",
    value: "Action Entertainer",
    icon: Zap,
  },
];

const productionPartners = [
  "RED CHILLIES ENTERTAINMENT",
  "MARFLIX PICTURES",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function About() {
  return (
    <section className="about-section section-padding" id="about">

      {/* BACKGROUND */}

      <div className="about-watermark" aria-hidden="true">
        KING
      </div>

      <div className="about-red-orb" aria-hidden="true" />
      <div className="about-grid-overlay" aria-hidden="true" />

      <div className="about-container">

        {/* LEFT — CINEMATIC POSTER */}

        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: -40, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          <div className="about-visual-overlay" />

          <div className="about-poster-top">
            <Crown size={18} />
            <span>A NEW SHAH RUKH KHAN EXPERIENCE</span>
          </div>

          <div className="poster-index">
            <span>01</span>
            <span>FEATURE FILM</span>
          </div>

          <div className="about-poster-content">

            <span className="poster-kicker">
              SIDDHARTH ANAND PRESENTS
            </span>

            <motion.h2
              initial={{ opacity: 0, letterSpacing: "20px" }}
              whileInView={{ opacity: 1, letterSpacing: "5px" }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.3 }}
            >
              KING
            </motion.h2>

            <div className="about-poster-line">
              <span />
            </div>

            <p>THE WAIT IS ALMOST OVER</p>

            <span className="poster-release">
              24 DECEMBER 2026
            </span>

          </div>

          <div className="about-poster-bottom">
            <span>ONE NAME</span>
            <span>ONE LEGACY</span>
            <span>KING</span>
          </div>

          <span className="about-poster-side">
            THE KINGDOM AWAITS
          </span>

          <div className="poster-corner poster-corner-tl" />
          <div className="poster-corner poster-corner-tr" />
          <div className="poster-corner poster-corner-bl" />
          <div className="poster-corner poster-corner-br" />

          <div className="poster-scanline" />

          <div className="about-poster-glow" />

        </motion.div>

        {/* RIGHT — FILM INFORMATION */}

        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >

          {/* EYEBROW */}

          <motion.div
            className="about-eyebrow"
            variants={revealVariants}
          >
            <span className="about-eyebrow-line" />
            THE FILM
            <span className="about-eyebrow-number">
              01 / 04
            </span>
          </motion.div>

          {/* HEADING */}

          <motion.h2
            className="about-title"
            variants={revealVariants}
          >
            NOT JUST
            <br />
            A NAME.
            <span> IT'S KING.</span>
          </motion.h2>

          {/* DESCRIPTION */}

          <motion.p
            className="about-description"
            variants={revealVariants}
          >
            Shah Rukh Khan enters a new cinematic world with KING,
            an action entertainer directed by Siddharth Anand.
            Backed by Red Chillies Entertainment and Marflix Pictures,
            the film promises a larger-than-life theatrical experience.
          </motion.p>

          {/* FILM TAG */}

          <motion.div
            className="about-film-tag"
            variants={revealVariants}
          >
            <Film size={17} />

            <span>
              AN ACTION-PACKED CINEMATIC EXPERIENCE
            </span>

            <span className="film-tag-dot" />
          </motion.div>

          {/* FACT CARDS */}

          <motion.div
            className="about-facts"
            variants={containerVariants}
          >
            {movieFacts.map((fact, index) => {
              const Icon = fact.icon;

              return (
                <motion.div
                  className="about-fact"
                  key={fact.label}
                  variants={revealVariants}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.25 },
                  }}
                >
                  <div className="about-fact-icon">
                    <Icon size={19} />
                  </div>

                  <div className="about-fact-info">
                    <span>{fact.label}</span>
                    <strong>{fact.value}</strong>
                  </div>

                  <ArrowUpRight
                    className="about-fact-arrow"
                    size={16}
                  />

                  <div className="about-fact-highlight" />
                </motion.div>
              );
            })}
          </motion.div>

          {/* PRODUCTION */}

          <motion.div
            className="about-production"
            variants={revealVariants}
          >
            <span className="production-label">
              PRODUCTION HOUSES
            </span>

            <div className="production-names">
              {productionPartners.map((partner, index) => (
                <span key={partner}>
                  <i>{String(index + 1).padStart(2, "0")}</i>
                  {partner}
                </span>
              ))}
            </div>
          </motion.div>

          {/* RELEASE DATE */}

          <motion.div
            className="about-release"
            variants={revealVariants}
          >
            <div className="about-release-icon">
              <CalendarDays size={21} />
            </div>

            <div className="about-release-details">
              <span>THEATRICAL RELEASE</span>
              <h3>24.12.2026</h3>
            </div>

            <div className="release-status">
              <span />
              UPCOMING
            </div>
          </motion.div>

          {/* ACTION BUTTONS */}

          <motion.div
            className="about-actions"
            variants={revealVariants}
          >
            <a
              href="https://www.youtube.com/watch?v=Uu2QK9Z9X5E"
              target="_blank"
              rel="noopener noreferrer"
              className="about-primary-btn"
            >
              <Play size={15} fill="currentColor" />

              <span>WATCH TITLE REVEAL</span>

              <ArrowUpRight size={16} />
            </a>

            <a
              href="https://in.bookmyshow.com/movies/mall/king/ET00455480"
              target="_blank"
              rel="noopener noreferrer"
              className="about-secondary-btn"
            >
              <Ticket size={17} />

              <span>FILM UPDATES</span>
            </a>
          </motion.div>

          {/* DISCLAIMER */}

          <motion.p
            className="about-note"
            variants={revealVariants}
          >
            This is an unofficial fan-made website. Film information
            is subject to official announcements.
          </motion.p>

        </motion.div>
      </div>
    </section>
  );
}
