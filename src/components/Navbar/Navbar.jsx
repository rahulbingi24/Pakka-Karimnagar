
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const navLinks = [
  { name: "Hero", href: "/" },
  { name: "Our Story", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

const navbarVariants = {
  hidden: {
    opacity: 0,
    y: -30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
      staggerChildren: 0.12,
    },
  },
};

const linkVariants = {
  hidden: {
    opacity: 0,
    y: -15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const mobileMenuVariants = {
  hidden: {
    opacity: 0,
    y: -15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      staggerChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    y: -15,
    transition: {
      duration: 0.2,
    },
  },
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      className="navbar"
      variants={navbarVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="navbar-container">

        {/* Brand */}
        <motion.div variants={linkVariants}>
          <Link to="/" className="navbar-brand" onClick={closeMenu}>
            <span className="brand-name">Pakka</span>
            <span className="brand-location">Karimnagar</span>
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="navbar-menu">
          {navLinks.map((link) => (
            <motion.div
              key={link.name}
              variants={linkVariants}
              whileHover={{ y: -2 }}
            >
              <Link
                to={link.href}
                className="nav-link"
                onClick={closeMenu}
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* CTA */}
        <motion.div
          variants={linkVariants}
          whileHover={{ scale: 1.05, x: 3 }}
          whileTap={{ scale: 0.95 }}
          className="navbar-cta-wrapper"
        >
          <Link
            to="/menu"
            className="navbar-cta"
            onClick={closeMenu}
          >
            Explore Menu <span>→</span>
          </Link>
        </motion.div>

        {/* Mobile Menu Toggle */}
        <button
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              className="navbar-menu mobile-menu"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {navLinks.map((link) => (
                <motion.div
                  key={link.name}
                  variants={linkVariants}
                >
                  <Link
                    to={link.href}
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              <Link
                to="/menu"
                className="navbar-cta mobile-cta"
                onClick={closeMenu}
              >
                Explore Menu →
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>

      </div>
    </motion.header>
  );
};

export default Navbar;
