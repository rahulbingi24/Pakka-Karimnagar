
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import "./Contact.css";

// Parent animation with stagger effect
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

// Slide from left
const leftVariants = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

// Slide from right
const rightVariants = {
  hidden: {
    opacity: 0,
    x: 60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* Section Heading */}
        <motion.div
          className="contact-heading"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            className="contact-subtitle"
            variants={fadeUpVariants}
          >
            WE WOULD LOVE TO HEAR FROM YOU
          </motion.span>

          <motion.h2 variants={fadeUpVariants}>
            Let's Talk <span>Food.</span>
          </motion.h2>

          <motion.p variants={fadeUpVariants}>
            Have a question, feedback, or planning a visit?
            Get in touch with us. We'd love to welcome you!
          </motion.p>
        </motion.div>

        <div className="contact-content">

          {/* Contact Information */}
          <motion.div
            className="contact-info"
            variants={leftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h3 variants={fadeUpVariants}>
              Get In Touch
            </motion.h3>

            <motion.p
              className="contact-info-text"
              variants={fadeUpVariants}
            >
              Good food brings people together. Visit us and
              experience the authentic flavours of Telangana.
            </motion.p>

            {/* Contact Details */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div
                className="contact-detail"
                variants={fadeUpVariants}
                whileHover={{ x: 8 }}
              >
                <div className="contact-icon">📍</div>
                <div>
                  <h4>Our Location</h4>
                  <p>Karimnagar, Telangana, India</p>
                </div>
              </motion.div>

              <motion.div
                className="contact-detail"
                variants={fadeUpVariants}
                whileHover={{ x: 8 }}
              >
                <div className="contact-icon">📞</div>
                <div>
                  <h4>Call Us</h4>
                  <p>Add your restaurant phone number</p>
                </div>
              </motion.div>

              <motion.div
                className="contact-detail"
                variants={fadeUpVariants}
                whileHover={{ x: 8 }}
              >
                <div className="contact-icon">✉️</div>
                <div>
                  <h4>Email Us</h4>
                  <p>Add your restaurant email address</p>
                </div>
              </motion.div>

              <motion.div
                className="contact-detail"
                variants={fadeUpVariants}
                whileHover={{ x: 8 }}
              >
                <div className="contact-icon">🕒</div>
                <div>
                  <h4>Opening Hours</h4>
                  <p>Add your restaurant timings</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              className="contact-map"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="map-content">
                <span>📍</span>
                <h4>Find Us Here</h4>
                <p>Add your Google Maps location here.</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="contact-form-wrapper"
            variants={rightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.span
              className="form-label"
              variants={fadeUpVariants}
            >
              SEND US A MESSAGE
            </motion.span>

            <motion.h3 variants={fadeUpVariants}>
              Let's Start a Conversation
            </motion.h3>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="form-success"
                  initial={{ opacity: 0, y: 25, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      delay: 0.2,
                      type: "spring",
                      stiffness: 200,
                    }}
                  >
                    ✓
                  </motion.span>

                  <h4>Thank You!</h4>

                  <p>
                    Your form has been submitted in this demo.
                    Connect a backend to receive real messages.
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="form-row"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <motion.div
                      className="form-group"
                      variants={fadeUpVariants}
                    >
                      <label htmlFor="name">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        placeholder="Enter your name"
                        required
                      />
                    </motion.div>

                    <motion.div
                      className="form-group"
                      variants={fadeUpVariants}
                    >
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        placeholder="Enter your email"
                        required
                      />
                    </motion.div>
                  </motion.div>

                  <motion.div
                    className="form-group"
                    variants={fadeUpVariants}
                  >
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="Enter your phone number"
                    />
                  </motion.div>

                  <motion.div
                    className="form-group"
                    variants={fadeUpVariants}
                  >
                    <label htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      placeholder="What is this regarding?"
                      required
                    />
                  </motion.div>

                  <motion.div
                    className="form-group"
                    variants={fadeUpVariants}
                  >
                    <label htmlFor="message">Your Message</label>
                    <textarea
                      id="message"
                      rows="5"
                      placeholder="Write your message here..."
                      required
                    />
                  </motion.div>

                  <motion.button
                    type="submit"
                    className="contact-submit"
                    whileHover={{
                      scale: 1.04,
                      x: 5,
                    }}
                    whileTap={{
                      scale: 0.96,
                    }}
                  >
                    Send Message <span>→</span>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
