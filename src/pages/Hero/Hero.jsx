
import React from "react";
import { motion } from "motion/react";
import "./Hero.css";

// Main content stagger animation
const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Text entrance animation
const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

// Tagline animation
const fadeDownVariants = {
  hidden: {
    opacity: 0,
    y: -25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* Background Overlay */}
      <motion.div
        className="hero-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />

      {/* Hero Content */}
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >

        <motion.span
          className="hero-tagline"
          variants={fadeDownVariants}
        >
          ✦ THE TASTE OF TELANGANA ✦
        </motion.span>

        <motion.h1 variants={fadeUpVariants}>
          Pakka
          <span>Karimnagar.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          variants={fadeUpVariants}
        >
          Mana Telangana Ruchulu, Mana Karimnagar Style.
          Experience the authentic flavours, traditional recipes
          and unforgettable taste of our land.
        </motion.p>

        {/* Hero Buttons */}
        <motion.div
          className="hero-buttons"
          variants={fadeUpVariants}
        >
          <motion.a
            href="#menu"
            className="hero-btn primary-btn"
            whileHover={{
              scale: 1.06,
              x: 5,
            }}
            whileTap={{
              scale: 0.95,
            }}
          >
            Explore Our Menu <span>→</span>
          </motion.a>

          <motion.a
            href="#about"
            className="hero-btn secondary-btn"
            whileHover={{
              scale: 1.06,
            }}
            whileTap={{
              scale: 0.95,
            }}
          >
            Our Story
          </motion.a>
        </motion.div>

        {/* Location */}
        <motion.div
          className="hero-location"
          variants={fadeUpVariants}
        >
          <span>✦</span> Proudly rooted in Karimnagar, Telangana
        </motion.div>

      </motion.div>

      {/* Bottom Tagline */}
      <motion.div
        className="hero-bottom"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span variants={fadeUpVariants}>
          AUTHENTIC
        </motion.span>

        <motion.span
          className="hero-bottom-line"
          variants={fadeUpVariants}
        />

        <motion.span variants={fadeUpVariants}>
          TRADITIONAL
        </motion.span>

        <motion.span
          className="hero-bottom-line"
          variants={fadeUpVariants}
        />

        <motion.span variants={fadeUpVariants}>
          LOCAL
        </motion.span>
      </motion.div>

    </section>
  );
};

export default Hero;
