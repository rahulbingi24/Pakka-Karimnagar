
import React from "react";
import { motion } from "motion/react";
import "./Gallery.css";

const galleryItems = [
  {
    id: 1,
    title: "The Telangana Feast",
    category: "Traditional Food",
    image: "/images/gallery/food-feast.jpg",
    className: "gallery-large",
  },
  {
    id: 2,
    title: "Spicy Chicken Curry",
    category: "Our Specialities",
    image: "/images/gallery/chicken.jpg",
    className: "",
  },
  {
    id: 3,
    title: "Jonna Rotte",
    category: "Local Flavours",
    image: "/images/gallery/jonna-rotte.jpg",
    className: "",
  },
  {
    id: 4,
    title: "Traditional Cooking",
    category: "Our Heritage",
    image: "/images/gallery/cooking.jpg",
    className: "gallery-tall",
  },
  {
    id: 5,
    title: "A Taste of Mutton",
    category: "Signature Dishes",
    image: "/images/gallery/mutton.jpg",
    className: "",
  },
  {
    id: 6,
    title: "Flavours of Telangana",
    category: "Food Culture",
    image: "/images/gallery/telangana-food.jpg",
    className: "",
  },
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

// Heading animation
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

// Gallery card animation
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const Gallery = () => {
  return (
    <section className="gallery-section" id="gallery">

      <div className="gallery-container">

        {/* Gallery Heading */}
        <motion.div
          className="gallery-heading"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            className="gallery-subtitle"
            variants={fadeUpVariants}
          >
            ✦ A VISUAL TASTE OF TELANGANA ✦
          </motion.span>

          <motion.h2 variants={fadeUpVariants}>
            Flavours Worth
            <span> Remembering.</span>
          </motion.h2>

          <motion.p variants={fadeUpVariants}>
            Every dish has a story. Every flavour carries a tradition.
            Take a glimpse into the world of Pakka Karimnagar.
          </motion.p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          className="gallery-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {galleryItems.map((item) => (
            <motion.div
              className={`gallery-item ${item.className}`}
              key={item.id}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <motion.img
                src={item.image}
                alt={item.title}
                loading="lazy"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />

              <motion.div
                className="gallery-overlay"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </motion.div>

                <motion.span
                  className="gallery-arrow"
                  whileHover={{ x: 5, y: -5 }}
                >
                  ↗
                </motion.span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Message */}
        <motion.div
          className="gallery-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span>MADE WITH TRADITION</span>
          <span className="gallery-divider"></span>
          <span>SERVED WITH LOVE</span>
        </motion.div>

      </div>

    </section>
  );
};

export default Gallery;
