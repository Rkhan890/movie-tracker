
import { useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Images,
  X,
  ChevronLeft,
  ChevronRight,
  Expand,
  Download,
  Smartphone,
  Monitor,
  LayoutGrid,
  ArrowUpRight,
} from "lucide-react";

import galleryImages from "../data/Gallery";
import "./Gallery.css";

const filters = [
  { name: "ALL", label: "ALL COLLECTION", icon: LayoutGrid },
  { name: "MOBILE", label: "MOBILE", icon: Smartphone },
  { name: "DESKTOP", label: "DESKTOP", icon: Monitor },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Gallery() {
  const [activeImage, setActiveImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState("ALL");

  const wallpaperImages = galleryImages.map((image, index) => ({
    ...image,
    wallpaperType:
      image.wallpaperType || (index < 3 ? "MOBILE" : "DESKTOP"),
  }));

  const filteredImages =
    activeFilter === "ALL"
      ? wallpaperImages
      : wallpaperImages.filter(
          (image) => image.wallpaperType === activeFilter
        );

  const currentIndex = activeImage
    ? filteredImages.findIndex(
        (image) => image.id === activeImage.id
      )
    : -1;

  const showNext = useCallback(() => {
    setActiveImage((current) => {
      if (!current || filteredImages.length <= 1) {
        return current;
      }

      const index = filteredImages.findIndex(
        (image) => image.id === current.id
      );

      return filteredImages[
        (index + 1) % filteredImages.length
      ];
    });
  }, [filteredImages]);

  const showPrevious = useCallback(() => {
    setActiveImage((current) => {
      if (!current || filteredImages.length <= 1) {
        return current;
      }

      const index = filteredImages.findIndex(
        (image) => image.id === current.id
      );

      return filteredImages[
        (index - 1 + filteredImages.length) %
          filteredImages.length
      ];
    });
  }, [filteredImages]);

  const closeLightbox = useCallback(() => {
    setActiveImage(null);
  }, []);

  // Keyboard controls + body scroll lock
  useEffect(() => {
    if (!activeImage) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    activeImage,
    showNext,
    showPrevious,
    closeLightbox,
  ]);

  // Download artwork
  const downloadImage = (image) => {
    const link = document.createElement("a");

    link.href = image.image;

    link.download = `KING-${image.title
      .replace(/\s+/g, "-")
      .toLowerCase()}.jpg`;

    link.target = "_blank";
    link.rel = "noopener";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Collection counter
  const getImageCount = (type) =>
    type === "ALL"
      ? wallpaperImages.length
      : wallpaperImages.filter(
          (image) => image.wallpaperType === type
        ).length;

  return (
    <section
      className="gallery-section section-padding"
      id="gallery"
    >
      <div className="gallery-container">

        {/* ATMOSPHERE */}

        <div className="gallery-glow gallery-glow-one" />

        <div className="gallery-glow gallery-glow-two" />

        {/* HEADER */}

        <motion.header
          className="gallery-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="gallery-eyebrow">
            <span className="gallery-eyebrow-line" />

            <Images size={16} />

            <span>KING / DIGITAL COLLECTION</span>

            <span className="gallery-eyebrow-dot" />
          </div>

          <div className="gallery-heading-main">
            <div>
              <h2 className="gallery-title">
                THE <span>GALLERY</span>
              </h2>

              <p className="gallery-description">
                Enter the world of KING. A collection of
                cinematic artwork, character concepts and
                wallpapers designed for your screens.
              </p>
            </div>

            <div className="gallery-heading-stamp">
              <span>ARCHIVE</span>

              <strong>
                {String(wallpaperImages.length).padStart(2, "0")}
              </strong>

              <span>ARTWORKS</span>
            </div>
          </div>

          <div className="gallery-header-bottom">
            <span>ART DIRECTION / KING</span>

            <span>
              {String(wallpaperImages.length).padStart(2, "0")}{" "}
              VISUALS COLLECTED
            </span>
          </div>
        </motion.header>

        {/* FILTERS */}

        <motion.div
          className="gallery-filter-wrapper"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="gallery-filter-label">
            <span>SELECT COLLECTION</span>
          </div>

          <div className="wallpaper-filters">
            {filters.map((filter) => {
              const Icon = filter.icon;

              const isActive =
                activeFilter === filter.name;

              return (
                <motion.button
                  key={filter.name}
                  className={`wallpaper-filter ${
                    isActive ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveFilter(filter.name);
                    setActiveImage(null);
                  }}
                  aria-pressed={isActive}
                  whileTap={{ scale: 0.96 }}
                >
                  <Icon size={16} />

                  <span>{filter.label}</span>

                  <span className="filter-count">
                    {String(
                      getImageCount(filter.name)
                    ).padStart(2, "0")}
                  </span>

                  {isActive && (
                    <motion.span
                      className="filter-active-indicator"
                      layoutId="galleryFilterIndicator"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* GALLERY GRID */}

        <motion.div
          className="gallery-grid wallpaper-grid"
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.article
                layout
                key={image.id}
                className={`gallery-card wallpaper-card ${
                  image.wallpaperType === "MOBILE"
                    ? "mobile-wallpaper"
                    : "desktop-wallpaper"
                }`}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{
                  opacity: 0,
                  scale: 0.92,
                  filter: "blur(8px)",
                  transition: { duration: 0.2 },
                }}
                transition={{
                  layout: {
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  delay: index * 0.04,
                }}
              >

                {/* IMAGE CARD */}

                <div
                  className="gallery-card-image-button"
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveImage(image)}
                  onKeyDown={(event) => {
                    if (
                      event.target !== event.currentTarget
                    ) {
                      return;
                    }

                    if (
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
                      event.preventDefault();
                      setActiveImage(image);
                    }
                  }}
                  aria-label={`Preview ${image.title}`}
                >
                  <img
                    src={image.image}
                    alt={image.title}
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="gallery-image-shade" />

                  {/* TOP INFO */}

                  <div className="gallery-image-top">
                    <span className="gallery-image-category">
                      {image.category}
                    </span>

                    <span className="gallery-image-number">
                      {String(image.id).padStart(2, "0")}
                    </span>
                  </div>

                  {/* WATERMARK */}

                  <div className="gallery-image-watermark">
                    KING
                  </div>

                  {/* CARD OVERLAY */}

                  <div className="gallery-card-overlay">
                    <div className="gallery-card-info">
                      <span className="gallery-wallpaper-type">
                        {image.wallpaperType} WALLPAPER
                      </span>

                      <h3>{image.title}</h3>
                    </div>

                    <div className="gallery-card-actions">

                      {/* DOWNLOAD */}

                      <button
                        className="gallery-download-btn"
                        onClick={(event) => {
                          event.stopPropagation();
                          downloadImage(image);
                        }}
                        aria-label={`Download ${image.title}`}
                      >
                        <Download size={17} />
                      </button>

                      {/* EXPAND */}

                      <span className="gallery-expand-btn">
                        <Expand size={17} />
                      </span>

                    </div>
                  </div>

                  {/* BOTTOM LINE */}

                  <div className="gallery-card-bottom-line" />

                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* EMPTY STATE */}

        {filteredImages.length === 0 && (
          <motion.div
            className="gallery-empty"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Images size={30} />

            <h3>NO ARTWORK FOUND</h3>

            <p>
              Choose another collection to explore.
            </p>
          </motion.div>
        )}

        {/* FOOTER */}

        <motion.footer
          className="gallery-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="gallery-download-info">
            <Download size={15} />

            <span>
              SELECT ARTWORK TO PREVIEW OR DOWNLOAD
            </span>
          </div>

          <div className="gallery-footer-brand">
            <span>THE WORLD OF</span>

            <strong>KING</strong>

            <ArrowUpRight size={14} />
          </div>
        </motion.footer>

        {/* LIGHTBOX */}

        <AnimatePresence>
          {activeImage && (
            <motion.div
              className="gallery-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeLightbox}
            >

              {/* CLOSE */}

              <motion.button
                className="lightbox-close"
                onClick={closeLightbox}
                aria-label="Close gallery"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={21} />
              </motion.button>

              {/* TOP INFO */}

              <div className="lightbox-top-info">
                <span>KING / VISUAL ARCHIVE</span>

                <span>
                  {String(currentIndex + 1).padStart(2, "0")}{" "}
                  /{" "}
                  {String(filteredImages.length).padStart(2, "0")}
                </span>
              </div>

              {/* PREVIOUS */}

              {filteredImages.length > 1 && (
                <motion.button
                  className="lightbox-nav lightbox-prev"
                  onClick={(event) => {
                    event.stopPropagation();
                    showPrevious();
                  }}
                  aria-label="Previous image"
                  whileHover={{ scale: 1.1, x: -3 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <ChevronLeft size={25} />
                </motion.button>
              )}

              {/* IMAGE CONTENT */}

              <AnimatePresence mode="wait">
                <motion.div
                  className={`lightbox-content ${
                    activeImage.wallpaperType === "MOBILE"
                      ? "lightbox-mobile"
                      : "lightbox-desktop"
                  }`}
                  key={activeImage.id}
                  initial={{
                    opacity: 0,
                    scale: 0.96,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    y: -10,
                  }}
                  transition={{ duration: 0.25 }}
                  onClick={(event) =>
                    event.stopPropagation()
                  }
                >
                  <div className="lightbox-image-wrapper">
                    <img
                      src={activeImage.image}
                      alt={activeImage.title}
                    />
                  </div>

                  {/* CAPTION */}

                  <div className="lightbox-caption">
                    <div className="lightbox-caption-content">
                      <span>
                        {activeImage.category}
                      </span>

                      <h3>{activeImage.title}</h3>

                      <p>
                        {activeImage.wallpaperType} WALLPAPER
                      </p>
                    </div>

                    {/* DOWNLOAD */}

                    <motion.button
                      className="lightbox-download"
                      onClick={() =>
                        downloadImage(activeImage)
                      }
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <Download size={17} />

                      <span>DOWNLOAD</span>
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* NEXT */}

              {filteredImages.length > 1 && (
                <motion.button
                  className="lightbox-nav lightbox-next"
                  onClick={(event) => {
                    event.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next image"
                  whileHover={{ scale: 1.1, x: 3 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <ChevronRight size={25} />
                </motion.button>
              )}

              {/* BOTTOM INFO */}

              <div className="lightbox-bottom-info">
                <span>ESC / CLOSE</span>

                <span>← → NAVIGATE</span>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
