import React from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMail, FiGlobe } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

import DGP_LOGO from "../assets/logo.png";

function Footer() {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <footer className="relative bg-zinc-950 text-zinc-300 pt-16 pb-0 overflow-hidden border-t border-zinc-800">
      {/* Background Gradient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-orange-500/10 blur-[120px] pointer-events-none rounded-full" />

      <motion.div
        className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 mb-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Logo & Contact Info */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img
                src={DGP_LOGO}
                alt="Digital Growth Partner"
                className="h-14 w-auto object-contain brightness-110"
              />
            </div>

            {/* Contact Details */}
            <div className="space-y-4 pt-2 text-base">
              {/* Phone */}
              <div className="flex items-center gap-3 group cursor-pointer">
                <span className="p-2 rounded-lg bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  <FiPhone className="text-lg" />
                </span>
                <a
                  href="tel:+919546462452"
                  className="font-medium hover:text-orange-500 transition-colors"
                >
                  +91 9546 4624 52
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3 group cursor-pointer">
                <span className="p-2 rounded-lg bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  <FiMail className="text-lg" />
                </span>
                <a
                  href="mailto:abc@gmail.com"
                  className="font-medium hover:text-orange-500 transition-colors"
                >
                  abc@gmail.com
                </a>
              </div>

              {/* Website */}
              <div className="flex items-center gap-3 group cursor-pointer">
                <span className="p-2 rounded-lg bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  <FiGlobe className="text-lg" />
                </span>
                <a
                  href="https://www.digitalgrowthpartner.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-orange-500 transition-colors"
                >
                  www.digitalgrowthpartner.com
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center text-lg shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-colors"
              >
                <FaFacebookF />
              </motion.a>

              <motion.a
                href="#"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center text-lg shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-colors"
              >
                <FaInstagram />
              </motion.a>

              <motion.a
                href="#"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center text-lg shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-colors"
              >
                <FaXTwitter />
              </motion.a>

              <span className="text-xs text-zinc-500 tracking-wider uppercase ml-2">
                Digitalgrowthpartner.com
              </span>
            </div>
          </motion.div>

          {/* Right Column: Services */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:items-end space-y-4"
          >
            <h3 className="text-orange-500 font-bold text-lg tracking-wider uppercase">
              SERVICES :-
            </h3>

            <ul className="space-y-2.5 text-right font-medium text-zinc-300">
              {[
                "SEO",
                "Local SEO",
                "Web Design & Development",
                "PPC (Google Ads)",
                "Social Media Marketing",
                "Link Building",
              ].map((service, index) => (
                <li key={index}>
                  <motion.a
                    href="#"
                    whileHover={{ x: -4 }}
                    className="hover:text-orange-400 transition-colors inline-block"
                  >
                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </motion.div>

      {/* Bottom Big Text Watermark - Adjusted for 100vw view and zero bottom padding */}
      <div className="w-full overflow-hidden border-t border-zinc-900 leading-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.18, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full flex justify-center items-end select-none"
        >
          <span 
            className="font-black text-transparent bg-clip-text bg-gradient-to-t from-orange-500 via-orange-400 to-white uppercase block text-center w-full leading-none tracking-tight px-2"
            style={{ fontSize: "clamp(1.5rem, 8.2vw, 8rem)" }}
          >
            DIGITALGROWTHPARTNER
          </span>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;