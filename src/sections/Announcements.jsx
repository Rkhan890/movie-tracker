
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Play,
  Crown,
  Radio,
} from "lucide-react";

import { announcements } from "../data/announcements";
import "./Announcements.css";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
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

export default function Announcements() {
  return (
    <section
      className="announcements-section section-padding"
      id="announcements"
    >
      <div className="announcements-container">

        {/* SECTION HEADING */}

        <motion.div
          className="announcements-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="announcement-eyebrow">
            <Crown size={15} />
            THE KING CHRONICLES
          </span>

          <h2>
            LATEST <strong>UPDATES</strong>
          </h2>

          <p>
            Every reveal. Every announcement. Every moment.
            Stay connected with the world of KING.
          </p>

          <div className="announcement-heading-line" />
        </motion.div>

        {/* ANNOUNCEMENT GRID */}

        <motion.div
          className="announcement-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          {announcements.map((item, index) => (
            <motion.article
              className="announcement-card"
              key={item.id}
              variants={cardVariants}
              whileHover={{ y: -9 }}
            >
              {/* IMAGE */}

              <a
                className="announcement-image"
                href={`https://www.youtube.com/watch?v=${item.videoId}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`Watch ${item.title}`}
              >
                <img
                  src={`https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="announcement-image-overlay" />

                <span className="announcement-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="announcement-status">
                  {item.status}
                </span>

                <motion.span
                  className="announcement-play"
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <Play size={22} fill="currentColor" />
                </motion.span>

                <span className="announcement-image-caption">
                  OFFICIAL KING UPDATE
                </span>
              </a>

              {/* CONTENT */}

              <div className="announcement-content">
                <div className="announcement-meta">
                  <span className="announcement-category">
                    <Radio size={12} />
                    {item.category}
                  </span>

                  <span className="announcement-date">
                    {item.date}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="announcement-footer">
                  <a
                    className="announcement-link"
                    href={`https://www.youtube.com/watch?v=${item.videoId}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WATCH VIDEO

                    <ArrowUpRight size={17} />
                  </a>

                  <span className="announcement-footer-icon">
                    <Crown size={17} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* BOTTOM NOTE */}

        <motion.div
          className="announcement-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <span />
          <p>THE KINGDOM IS ALWAYS EVOLVING</p>
          <span />
        </motion.div>

      </div>
    </section>
  );
}
