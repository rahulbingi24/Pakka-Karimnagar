
import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import "./Footer.css";

const quickLinks = [
  { name: "Home", to: "/" },
  { name: "Our Story", to: "/about" },
  { name: "Our Menu", to: "/menu" },
  { name: "Gallery", to: "/gallery" },
  { name: "Contact", to: "/contact" },
];

const popularDishes = [
  "Karimnagar Chicken Curry",
  "Telangana Mutton Curry",
  "Jonna Rotte",
  "Country Chicken Fry",
];

// Parent animation
const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Fade-up animation
const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 30,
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

// Slide from left
const leftVariants = {
  hidden: {
    opacity: 0,
    x: -40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

// Slide from right
const rightVariants = {
  hidden: {
    opacity: 0,
    x: 40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const Footer = () => {
  return (
    <footer className="footer-section">

      <div className="footer-container">

        {/* Footer Main Content */}
        <motion.div
          className="footer-main"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >

          {/* Brand */}
          <motion.div
            className="footer-brand"
            variants={leftVariants}
          >
            <Link to="/" className="footer-logo">
              Pakka <span>Karimnagar.</span>
            </Link>

            <p>
              Bringing the authentic taste of Telangana to your table.
              Traditional recipes, local flavours, and food made with love.
            </p>

            <motion.div
              className="footer-socials"
              variants={containerVariants}
            >
              <motion.a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                whileHover={{ scale: 1.15, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                IG
              </motion.a>

              <motion.a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                whileHover={{ scale: 1.15, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                FB
              </motion.a>

              <motion.a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                whileHover={{ scale: 1.15, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                YT
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="footer-links"
            variants={containerVariants}
          >
            <motion.h3 variants={fadeUpVariants}>
              Quick Links
            </motion.h3>

            <ul>
              {quickLinks.map((link) => (
                <motion.li
                  key={link.to}
                  variants={fadeUpVariants}
                  whileHover={{ x: 5 }}
                >
                  <Link to={link.to}>
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Popular Dishes */}
          <motion.div
            className="footer-links"
            variants={containerVariants}
          >
            <motion.h3 variants={fadeUpVariants}>
              Our Specialities
            </motion.h3>

            <ul>
              {popularDishes.map((dish) => (
                <motion.li
                  key={dish}
                  variants={fadeUpVariants}
                  whileHover={{ x: 5 }}
                >
                  <Link to="/menu">
                    {dish}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            className="footer-contact"
            variants={rightVariants}
          >
            <motion.h3 variants={fadeUpVariants}>
              Visit Us
            </motion.h3>

            <motion.p variants={fadeUpVariants}>
              <span>📍</span>
              Karimnagar, Telangana, India
            </motion.p>

            <motion.p variants={fadeUpVariants}>
              <span>📞</span>
              Add your phone number
            </motion.p>

            <motion.p variants={fadeUpVariants}>
              <span>✉️</span>
              Add your email address
            </motion.p>

            <motion.div
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/contact"
                className="footer-contact-btn"
              >
                Get In Touch →
              </Link>
            </motion.div>
          </motion.div>

        </motion.div>

        {/* Footer Bottom */}
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p>
            © {new Date().getFullYear()} Pakka Karimnagar.
            All Rights Reserved.
          </p>

          <p>
            Made with <span>♥</span> in Telangana
          </p>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;
