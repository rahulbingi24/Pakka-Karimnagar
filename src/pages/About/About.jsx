
import React from "react";
import { motion } from "motion/react";
import "./About.css";

// Parent animation: reveals children one by one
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

// Content animation
const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 35,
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

// Image animation
const imageVariants = {
  hidden: {
    opacity: 0,
    x: -70,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: "easeOut",
    },
  },
};

const About = () => {
  return (
    <section className="about-section" id="about">

      <motion.div
        className="about-container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >

        {/* Image Section */}
        <motion.div
          className="about-image-wrapper"
          variants={imageVariants}
        >
          <motion.img
            src="/images/karimnagar-food.avif"
            alt="Traditional Telangana food"
            className="about-image"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          />

          <motion.div
            className="about-image-label"
            variants={fadeUpVariants}
          >
            <span>OUR ROOTS</span>
            <h3>
              Born in Telangana,
              <br />
              Made with Tradition.
            </h3>
          </motion.div>
        </motion.div>

        {/* Content Section */}
        <motion.div
          className="about-content"
          variants={containerVariants}
        >

          <motion.span
            className="about-subtitle"
            variants={fadeUpVariants}
          >
            ✦ OUR STORY ✦
          </motion.span>

          <motion.h2 variants={fadeUpVariants}>
            The Taste of Our
            <span> Karimnagar.</span>
          </motion.h2>

          <motion.p
            className="about-intro"
            variants={fadeUpVariants}
          >
            Some flavours are more than just food.
            They carry memories, traditions and the
            warmth of our home.
          </motion.p>

          <motion.p
            className="about-description"
            variants={fadeUpVariants}
          >
            Pakka Karimnagar is a celebration of the
            rich culinary heritage of Telangana. Inspired
            by the authentic recipes, local ingredients
            and traditional cooking styles of our region,
            we bring you the flavours that remind you
            of home.
          </motion.p>

          <motion.p
            className="about-description"
            variants={fadeUpVariants}
          >
            From the spice-filled kitchens to the
            traditional meals shared with family,
            every dish reflects the simplicity,
            boldness and soul of Karimnagar.
          </motion.p>

          <motion.a
            href="#menu"
            className="about-button"
            variants={fadeUpVariants}
            whileHover={{
              scale: 1.05,
              x: 5,
            }}
            whileTap={{
              scale: 0.95,
            }}
          >
            Discover Our Food <span>→</span>
          </motion.a>

        </motion.div>
      </motion.div>

      {/* Brand Values */}
      <motion.div
        className="about-values"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >

        <motion.div
          className="about-value"
          variants={fadeUpVariants}
          whileHover={{ y: -8 }}
        >
          <span>01</span>
          <h3>Authentic Taste</h3>
          <p>Inspired by traditional Telangana recipes.</p>
        </motion.div>

        <motion.div
          className="about-value"
          variants={fadeUpVariants}
          whileHover={{ y: -8 }}
        >
          <span>02</span>
          <h3>Local Roots</h3>
          <p>Celebrating the culture of Karimnagar.</p>
        </motion.div>

        <motion.div
          className="about-value"
          variants={fadeUpVariants}
          whileHover={{ y: -8 }}
        >
          <span>03</span>
          <h3>Made with Love</h3>
          <p>Bringing warmth to every dining experience.</p>
        </motion.div>

      </motion.div>

    </section>
  );
};

export default About;
