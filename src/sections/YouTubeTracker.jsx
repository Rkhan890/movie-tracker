
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Play,
  ExternalLink,
  X,
  ArrowUpRight,
} from "lucide-react";

import { FaYoutube, FaXTwitter } from "react-icons/fa6";

import videos from "../data/videos";
import "./YouTubeTracker.css";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function YouTubeTracker() {
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo]);

  const featuredVideo = videos[0];

  if (!featuredVideo) return null;

  return (
    <section
      className="youtube-section section-padding"
      id="youtube-tracker"
    >
      <div className="youtube-container">

        {/* HEADER */}
        <motion.header
          className="youtube-header"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="youtube-heading-content">

            <div className="youtube-eyebrow">
              <span className="youtube-eyebrow-line" />

              <FaYoutube />

              <span>KING / VIDEO INTELLIGENCE</span>

              <span className="youtube-live-dot" />
            </div>

            <h2 className="youtube-title">
              THE <span>VIDEO</span>
              <br />
              ARCHIVE
            </h2>

            <p className="youtube-description">
              Every reveal. Every announcement. Every glimpse
              into the world of KING — collected in one place.
            </p>

            <div className="youtube-social-links">

              <a
                href="https://www.youtube.com/@RedChilliesEntertainment"
                target="_blank"
                rel="noopener noreferrer"
                className="youtube-social-link youtube-icon"
                aria-label="Red Chillies Entertainment YouTube"
              >
                <FaYoutube />
              </a>

              <a
                href="https://x.com/RedChilliesEnt"
                target="_blank"
                rel="noopener noreferrer"
                className="youtube-social-link x-icon"
                aria-label="Red Chillies Entertainment on X"
              >
                <FaXTwitter />
              </a>

              <span className="social-divider" />

              <span className="social-caption">
                FOLLOW THE JOURNEY
              </span>

            </div>
          </div>

          <motion.a
            href="https://www.youtube.com/@RedChilliesEntertainment"
            target="_blank"
            rel="noopener noreferrer"
            className="youtube-channel-btn"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
          >
            <FaYoutube />

            <span>RED CHILLIES CHANNEL</span>

            <ArrowUpRight />
          </motion.a>
        </motion.header>

        {/* FEATURED VIDEO */}
        <motion.article
          className="video-featured"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="featured-video-image">

            <img
              src={`https://img.youtube.com/vi/${featuredVideo.id}/maxresdefault.jpg`}
              alt={featuredVideo.title}
              onError={(event) => {
                event.currentTarget.onerror = null;

                event.currentTarget.src =
                  `https://img.youtube.com/vi/${featuredVideo.id}/hqdefault.jpg`;
              }}
            />

            <div className="featured-image-overlay" />

            <div className="featured-image-vignette" />

            <div className="featured-image-top">
              <span className="featured-badge">
                <span className="featured-badge-dot" />
                FEATURED TRANSMISSION
              </span>

              <span className="featured-image-index">
                01 / {String(videos.length).padStart(2, "0")}
              </span>
            </div>

            <motion.button
              className="featured-play"
              onClick={() => setActiveVideo(featuredVideo)}
              aria-label={`Play ${featuredVideo.title}`}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
            >
              <span className="play-pulse" />

              <Play fill="currentColor" size={27} />
            </motion.button>

            <div className="featured-image-caption">
              <span>THE WORLD OF</span>

              <strong>KING</strong>
            </div>

            <div className="featured-image-bottom">
              <span>OFFICIAL VIDEO</span>

              <span className="featured-video-indicator">
                <span />
                READY TO PLAY
              </span>
            </div>

          </div>

          <div className="featured-content">

            <div className="featured-content-top">
              <span className="video-category">
                {featuredVideo.category}
              </span>

              <span className="featured-content-number">
                FEATURED / 001
              </span>
            </div>

            <h3>{featuredVideo.title}</h3>

            <p>{featuredVideo.description}</p>

            <div className="featured-video-meta">
              <FaYoutube />

              <span>OFFICIAL KING COLLECTION</span>
            </div>

            <div className="featured-content-divider" />

            <motion.button
              className="watch-featured-btn"
              onClick={() => setActiveVideo(featuredVideo)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="watch-btn-icon">
                <Play fill="currentColor" size={15} />
              </span>

              <span>WATCH FEATURED VIDEO</span>

              <ArrowUpRight />
            </motion.button>

            <div className="featured-bottom-note">
              <span>RED CHILLIES ENTERTAINMENT</span>

              <span>RCE / KING</span>
            </div>

          </div>
        </motion.article>

        {/* ARCHIVE HEADER */}
        <motion.div
          className="video-list-header"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="video-list-heading">

            <div className="video-list-eyebrow">
              <span className="video-list-line" />

              PROMOTIONAL DATABASE
            </div>

            <h3>
              VIDEO <span>ARCHIVE</span>
            </h3>

            <p>
              A chronological collection of official
              announcements and promotional content.
            </p>
          </div>

          <div className="video-count-box">
            <span className="video-count-label">TOTAL RECORDS</span>

            <span className="video-count">
              {String(videos.length).padStart(2, "0")}
            </span>

            <span className="video-count-suffix">VIDEOS</span>
          </div>
        </motion.div>

        {/* VIDEO GRID */}
        <div className="video-grid">

          {videos.slice(1).map((video, index) => (
            <motion.article
              key={video.id}
              className="video-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                delay: Math.min(index * 0.08, 0.32),
              }}
            >
              <div className="video-thumbnail">

                <img
                  src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                  alt={`${video.title} ${video.subtitle || ""}`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.onerror = null;

                    event.currentTarget.src =
                      `https://img.youtube.com/vi/${video.id}/mqdefault.jpg`;
                  }}
                />

                <div className="video-thumbnail-overlay" />

                <div className="video-card-top">
                  <span className="video-card-category">
                    {video.category}
                  </span>

                  <span className="video-number">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                </div>

                <motion.button
                  className="video-play-btn"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Play ${video.title}`}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Play fill="currentColor" size={19} />
                </motion.button>

                <div className="thumbnail-bottom">
                  <span> KING / ARCHIVE</span>

                  <span className="thumbnail-play-label">
                    <Play size={10} fill="currentColor" />
                    PLAY
                  </span>
                </div>

              </div>

              <div className="video-card-content">

                <div className="video-card-title-row">

                  <div className="video-card-title-wrap">
                    <h4>{video.title}</h4>

                    {video.subtitle && (
                      <h5>{video.subtitle}</h5>
                    )}
                  </div>

                  <span className="video-card-arrow">
                    <ArrowUpRight size={17} />
                  </span>

                </div>

                <p>{video.description}</p>

                <div className="video-card-footer">

                  <span className="video-card-source">
                    <FaYoutube />

                    OFFICIAL VIDEO
                  </span>

                  <button
                    className="video-watch-link"
                    onClick={() => setActiveVideo(video)}
                  >
                    WATCH

                    <span>
                      <Play size={11} fill="currentColor" />
                    </span>
                  </button>

                </div>

              </div>
            </motion.article>
          ))}

        </div>

        {/* ARCHIVE FOOTER */}
        <motion.div
          className="youtube-archive-footer"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="archive-footer-line" />

          <span>
            END OF CURRENT ARCHIVE
          </span>

          <span className="archive-footer-count">
            RCE / {String(videos.length).padStart(2, "0")}
          </span>

          <span className="archive-footer-line" />
        </motion.div>

        {/* VIDEO MODAL */}
        <AnimatePresence>
          {activeVideo && (
            <motion.div
              className="video-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveVideo(null)}
            >
              <motion.div
                className="video-modal-content"
                initial={{
                  opacity: 0,
                  scale: 0.94,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.96,
                  y: 20,
                }}
                transition={{
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={activeVideo.title}
              >

                <div className="video-modal-topbar">

                  <div className="modal-brand">
                    <FaYoutube />

                    <span>KING / VIDEO PLAYER</span>
                  </div>

                  <button
                    className="video-modal-close"
                    onClick={() => setActiveVideo(null)}
                    aria-label="Close video"
                  >
                    <X size={20} />
                  </button>

                </div>

                <div className="video-player-wrapper">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                    title={`${activeVideo.title} - ${activeVideo.subtitle || "KING"}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>

                <div className="modal-video-info">

                  <div className="modal-video-category">
                    <span className="modal-category-dot" />

                    {activeVideo.category}
                  </div>

                  <h3>
                    {activeVideo.title}

                    {activeVideo.subtitle
                      ? ` — ${activeVideo.subtitle}`
                      : ""}
                  </h3>

                  <p>{activeVideo.description}</p>

                  <div className="modal-video-footer">
                    <span>RED CHILLIES ENTERTAINMENT</span>

                    <span> KING / OFFICIAL</span>
                  </div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

export default YouTubeTracker;
