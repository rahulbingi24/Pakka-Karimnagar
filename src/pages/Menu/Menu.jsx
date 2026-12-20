
import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
} from "motion/react";
import "./Menu.css";

const menuItems = [
  {
    id: 1,
    name: "Karimnagar Chicken Curry",
    category: "Non-Veg",
    price: 249,
    description: "Traditional spicy chicken curry with authentic Telangana flavours.",
    image: "/images/chicken-curry.jpg",
    tag: "Popular",
  },
  {
    id: 2,
    name: "Telangana Mutton Curry",
    category: "Non-Veg",
    price: 349,
    description: "Slow-cooked mutton with aromatic regional spices.",
    image: "/images/mutton-curry.jpg",
    tag: "Chef's Special",
  },
  {
    id: 3,
    name: "Jonna Rotte",
    category: "Veg",
    price: 99,
    description: "Traditional sorghum flatbread, a Telangana favourite.",
    image: "/images/jonna-rotte.jpg",
    tag: "Traditional",
  },
  {
    id: 4,
    name: "Pachi Pulusu",
    category: "Veg",
    price: 129,
    description: "A traditional tangy Telangana tamarind-based delicacy.",
    image: "/images/pachi-pulusu.jpg",
    tag: "Traditional",
  },
  {
    id: 5,
    name: "Country Chicken Fry",
    category: "Non-Veg",
    price: 279,
    description: "Spicy country chicken preparation with rustic flavours.",
    image: "/images/country-chicken.jpg",
    tag: "Popular",
  },
  {
    id: 6,
    name: "Telangana Veg Thali",
    category: "Veg",
    price: 199,
    description: "A wholesome traditional meal with regional specialities.",
    image: "/images/veg-thali.jpg",
    tag: "Special",
  },
];

const categories = ["All", "Veg", "Non-Veg", "Specials"];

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

// Stagger animation
const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// Food card animation
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = menuItems.filter((item) => {
    if (activeCategory === "All") return true;

    if (activeCategory === "Specials") {
      return (
        item.tag === "Chef's Special" ||
        item.tag === "Special"
      );
    }

    return item.category === activeCategory;
  });

  return (
    <section className="menu-section" id="menu">
      <div className="menu-container">

        {/* Section Heading */}
        <motion.div
          className="menu-heading"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            className="menu-subtitle"
            variants={fadeUpVariants}
          >
            ✦ OUR SIGNATURE DISHES ✦
          </motion.span>

          <motion.h2 variants={fadeUpVariants}>
            Taste The Flavours
            <span> Of Telangana.</span>
          </motion.h2>

          <motion.p variants={fadeUpVariants}>
            From traditional recipes to local favourites,
            discover the authentic taste of Karimnagar.
          </motion.p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          className="menu-filters"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              variants={fadeUpVariants}
              className={`menu-filter ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              animate={{
                scale: activeCategory === category ? 1.05 : 1,
              }}
              transition={{ duration: 0.2 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Food Cards */}
        <motion.div
          className="menu-grid"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                className="menu-card"
                key={item.id}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{
                  opacity: 0,
                  y: 20,
                  scale: 0.95,
                  transition: { duration: 0.2 },
                }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.25 },
                }}
              >

                {/* Food Image */}
                <div className="menu-card-image">

                  <motion.img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />

                  <motion.span
                    className="menu-tag"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {item.tag}
                  </motion.span>

                </div>

                {/* Card Content */}
                <div className="menu-card-content">

                  <div className="menu-card-title">
                    <h3>{item.name}</h3>
                    <span className="menu-price">
                      ₹{item.price}
                    </span>
                  </div>

                  <p>{item.description}</p>

                  <div className="menu-card-footer">

                    <span className="menu-category">
                      {item.category}
                    </span>

                    <motion.a
                      href="/contact"
                      className="menu-order-link"
                      whileHover={{ x: 5 }}
                    >
                      Enquire Now →
                    </motion.a>

                  </div>

                </div>

              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="menu-bottom"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p>
            Hungry for authentic Telangana flavours?
          </p>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            Visit Us Today →
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
};

export default Menu;
