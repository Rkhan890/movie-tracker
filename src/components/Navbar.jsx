
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaYoutube } from "react-icons/fa";

import {
  Crown,
  House,
  Images,
  Music2,
  Bell,
  Info,
  Ticket,
  Menu,
  X,
  Gamepad2,
} from "lucide-react";

import "./Navbar.css";

const navLinks = [
  { name: "Home", icon: House, href: "#home" },
  { name: "Gallery", icon: Images, href: "#gallery" },
  {
    name: "YouTube Tracker",
    icon: FaYoutube,
    href: "#youtube-tracker",
  },
  { name: "Games", icon: Gamepad2, href: "#game-zone" },
  { name: "Songs", icon: Music2, href: "#songs" },
  {
    name: "Announcements",
    icon: Bell,
    href: "#announcements",
  },
  { name: "About", icon: Info, href: "#about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Active section detection
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveLink(`#${visibleSections[0].id}`);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Mobile menu body scroll lock
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // Close mobile menu with Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleNavClick = (href) => {
    setActiveLink(href);
    setMenuOpen(false);
  };

  return (
    <motion.header
      className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* NAVBAR */}

      <div className="navbar-container">

        {/* LOGO */}

        <a
          href="#home"
          className="navbar-logo"
          onClick={() => handleNavClick("#home")}
        >
          <div className="logo-icon-wrap">
            <Crown className="logo-crown" />
          </div>

          <div className="logo-text">
            <span>KING</span>
            <small>TRACKER</small>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}

        <nav className="nav-links" aria-label="Main navigation">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeLink === link.href;

            return (
              <a
                key={link.name}
                href={link.href}
                className={`nav-link ${
                  isActive ? "nav-link-active" : ""
                }`}
                onClick={() => handleNavClick(link.href)}
              >
                <Icon size={16} />

                <span>{link.name}</span>

                {isActive && (
                  <motion.span
                    className="nav-active-indicator"
                    layoutId="nav-indicator"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* BOOKMYSHOW */}

        <a
          href="https://in.bookmyshow.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="bookmyshow-btn"
        >
          <Ticket size={16} />

          <span>BookMyShow</span>

          <span className="bms-arrow">↗</span>
        </a>

        {/* MOBILE MENU BUTTON */}

        <motion.button
          className={`mobile-menu-btn ${
            menuOpen ? "menu-open" : ""
          }`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <X size={22} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Menu size={22} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* MOBILE MENU */}

      <AnimatePresence>
        {menuOpen && (
          <>
            {/* BACKDROP */}

            <motion.div
              className="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />

            {/* MENU PANEL */}

            <motion.nav
              id="mobile-navigation"
              className="mobile-menu-overlay"
              aria-label="Mobile navigation"
              initial={{
                opacity: 0,
                y: -15,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -10,
                scale: 0.98,
              }}
              transition={{
                duration: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* MENU HEADER */}

              <div className="mobile-menu-header">
                <div>
                  <span className="mobile-menu-kicker">
                    NAVIGATION
                  </span>

                  <h3>Explore KING</h3>
                </div>

                <span className="mobile-menu-number">
                  07 SECTIONS
                </span>
              </div>

              {/* LINKS */}

              <div className="mobile-menu-links">
                {navLinks.map((link, index) => {
                  const Icon = link.icon;

                  const isActive =
                    activeLink === link.href;

                  return (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      className={`mobile-nav-link ${
                        isActive ? "mobile-nav-active" : ""
                      }`}
                      onClick={() =>
                        handleNavClick(link.href)
                      }
                      initial={{
                        opacity: 0,
                        x: 15,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: index * 0.035,
                        duration: 0.2,
                      }}
                    >
                      <span className="mobile-nav-icon">
                        <Icon size={18} />
                      </span>

                      <span className="mobile-nav-name">
                        {link.name}
                      </span>

                      <span className="mobile-nav-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {isActive && (
                        <span className="mobile-nav-active-dot" />
                      )}
                    </motion.a>
                  );
                })}
              </div>

              {/* MOBILE FOOTER */}

              <div className="mobile-menu-footer">
                <Crown size={14} />

                <span>THE WORLD OF KING</span>

                <span className="mobile-menu-footer-line" />
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
