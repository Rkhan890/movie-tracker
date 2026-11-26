
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./Preloader.css";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [cardLanded, setCardLanded] = useState(false);

  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value += 2;

      if (value >= 100) {
        value = 100;
        clearInterval(interval);

        setTimeout(() => {
          setLoading(false);
        }, 500);
      }

      setProgress(value);
    }, 35);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.65 },
          }}
        >
          {/* BACKGROUND */}

          <div className="preloader-bg" />

          <div className="preloader-red-glow" />

          <div className="preloader-grid" />

          <div className="preloader-noise" />

          {/* TOP BRANDING */}

          <div className="preloader-top">
            <span className="preloader-brand">
              RED CHILLIES ENTERTAINMENT
            </span>

            <span className="preloader-year">
              2026
            </span>
          </div>

          {/* CENTER */}

          <div className="preloader-center">

            {/* CARD THROW */}

            <motion.div
              className="preloader-card-stage"
              initial={{
                opacity: 0,
                x: 340,
                y: 260,
                rotate: 52,
                scale: 0.35,
              }}
              animate={{
                opacity: 1,
                x: 0,
                y: 0,
                rotate: 0,
                scale: 1,
              }}
              transition={{
                duration: 0.85,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              onAnimationComplete={() => setCardLanded(true)}
            >

              {/* CARD */}

              <motion.div
                className="king-playing-card"
                animate={
                  cardLanded
                    ? {
                        rotate: [0, -1, 1, 0],
                        y: [0, -3, 0],
                      }
                    : {}
                }
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >

                {/* BORDER */}

                <div className="king-card-border" />

                <div className="king-card-inner-border" />

                {/* TEXTURE */}

                <div className="king-card-texture" />

                {/* BLOOD MARKS */}

                <div className="king-card-blood king-blood-a" />

                <div className="king-card-blood king-blood-b" />

                <div className="king-card-blood king-blood-c" />

                {/* TOP CORNER */}

                <div className="king-card-corner king-card-top">
                  <span>K</span>
                  <span>♥</span>
                </div>

                {/* CARD CENTER */}

                <div className="king-card-center">

                  <div className="king-card-circle" />

                  <span className="king-card-label">
                    THE
                  </span>

                  <div className="king-card-letter">
                    K
                  </div>

                  <span className="king-card-heart">
                    ♥
                  </span>

                  <div className="king-card-line" />

                  <span className="king-card-subtitle">
                    KING OF HEARTS
                  </span>

                </div>

                {/* BOTTOM CORNER */}

                <div className="king-card-corner king-card-bottom">
                  <span>K</span>
                  <span>♥</span>
                </div>

                {/* REFLECTION */}

                <div className="king-card-reflection" />

              </motion.div>

              {/* CARD SHADOW */}

              <div className="king-card-shadow" />

            </motion.div>

            {/* IMPACT */}

            <motion.div
              className="king-impact"
              initial={{
                opacity: 0,
                scale: 0.2,
              }}
              animate={{
                opacity: [0, 0.75, 0],
                scale: [0.4, 1.3, 2],
              }}
              transition={{
                delay: 0.8,
                duration: 0.65,
              }}
            />

            {/* RED THROW TRAIL */}

            <motion.div
              className="king-throw-trail"
              initial={{
                opacity: 0,
                scaleX: 0,
              }}
              animate={{
                opacity: [0, 0.8, 0],
                scaleX: [0, 1, 0.2],
              }}
              transition={{
                duration: 0.65,
                delay: 0.15,
              }}
            />

            {/* DIALOGUE */}

            <motion.div
              className="king-dialogue"
              initial={{
                opacity: 0,
                y: 25,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              transition={{
                delay: 0.8,
                duration: 0.65,
              }}
            >
              <span className="king-dialogue-first">
                DAR NAHI...
              </span>

              <span className="king-dialogue-main">
                DEHSAT HOON.
              </span>

              <span className="king-dialogue-line" />
            </motion.div>

            {/* TITLE */}

            <motion.div
              className="preloader-title"
              initial={{
                opacity: 0,
                scale: 0.85,
                letterSpacing: "25px",
                filter: "blur(10px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                letterSpacing: "12px",
                filter: "blur(0px)",
              }}
              transition={{
                delay: 1.05,
                duration: 0.8,
              }}
            >
              KING
            </motion.div>

            <motion.span
              className="preloader-title-caption"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              THE GAME HAS BEGUN
            </motion.span>

          </div>

          {/* BOTTOM */}

          <div className="preloader-bottom">

            <div className="preloader-loading-row">

              <span>
                ENTERING THE KINGDOM
              </span>

              <span className="preloader-percentage">
                {progress}%
              </span>

            </div>

            <div className="preloader-progress-track">

              <motion.div
                className="preloader-progress-fill"
                animate={{
                  width: `${progress}%`,
                }}
                transition={{
                  duration: 0.15,
                  ease: "linear",
                }}
              />

            </div>

            <div className="preloader-footer">

              <span>
                A FILM BY SIDDHARTH ANAND
              </span>

              <span>
                SRK × KING
              </span>

            </div>

          </div>

          {/* CORNER DETAILS */}

          <div className="preloader-corner preloader-corner-tl" />

          <div className="preloader-corner preloader-corner-tr" />

          <div className="preloader-corner preloader-corner-bl" />

          <div className="preloader-corner preloader-corner-br" />

        </motion.div>
      )}
    </AnimatePresence>
  );
}
