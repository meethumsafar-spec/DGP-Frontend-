import React from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMail, FiGlobe } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaXTwitter, FaWhatsapp, FaSnapchat } from "react-icons/fa6";

import DGP_LOGO from "../assets/logo-dark.png";

function BackgroundPattern({ isDark }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        className="absolute inset-0 flex flex-wrap items-center justify-around opacity-40"
        animate={{
          x: ["0%", "1.5%", "-1.5%", "0%"],
          y: ["0%", "-1.5%", "1.5%", "0%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg className="w-full h-full absolute inset-0" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="bhagwa-dot-grid" width="56" height="56" patternUnits="userSpaceOnUse">
              <circle
                cx="28"
                cy="28"
                r="1.75"
                className={isDark ? "fill-amber-500/40" : "fill-orange-600/30"}
              />
              <path
                d="M 28 28 L 84 28 M 28 28 L 28 84"
                fill="none"
                stroke={isDark ? "rgba(245, 130, 32, 0.12)" : "rgba(234, 88, 12, 0.08)"}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bhagwa-dot-grid)" />
        </svg>
      </motion.div>

      <motion.div
        className={`absolute -top-12 left-1/4 w-80 h-80 rounded-full blur-[110px] pointer-events-none ${
          isDark ? "bg-amber-500/15" : "bg-orange-600/10"
        }`}
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

function Footer({ isDark = false }) {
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
    <footer
      className={`relative pt-16 pb-0 overflow-hidden border-t transition-colors duration-300 ${
        isDark
          ? "bg-zinc-950 text-zinc-300 border-zinc-800"
          : "bg-white text-zinc-700 border-zinc-200"
      }`}
    >
      <BackgroundPattern isDark={isDark} />

      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 blur-[120px] pointer-events-none rounded-full z-0 ${
          isDark ? "bg-amber-500/10" : "bg-orange-600/5"
        }`}
      />

      <motion.div
        className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 mb-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          {/* Left Column */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="flex items-center gap-3">
              <img
                src={DGP_LOGO}
                alt="Digital Growth Partner"
                className={`h-14 w-auto object-contain ${isDark ? "brightness-110" : ""}`}
              />
            </div>

            <p
              className={`text-sm md:text-base max-w-md leading-relaxed ${
                isDark ? "text-zinc-400" : "text-zinc-600"
              }`}
            >
              Transform your online presence with a Digital Growth Partner! We use new ways to enhance your brand through our professional Web Design & Development Service.
            </p>

            {/* Contact Details */}
            <div className="space-y-4 pt-2 text-base">
              
              {/* Phone */}
              <div className="flex items-center gap-3 group cursor-pointer w-fit">
                <span
                  className={`p-2 rounded-lg transition-colors duration-300 shrink-0 ${
                    isDark
                      ? "bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-white"
                      : "bg-orange-600/10 text-orange-600 group-hover:bg-orange-600 group-hover:text-white"
                  }`}
                >
                  <FiPhone className="text-lg" />
                </span>
                <a
                  href="tel:+919546462452"
                  className={`font-medium transition-colors ${
                    isDark ? "hover:text-amber-500" : "hover:text-orange-600"
                  }`}
                >
                  +91 9546 4624 52
                </a>
              </div>

              {/* Email & Social Icons Row - perfectly aligned vertically and horizontally */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <div className="flex items-center gap-3 group cursor-pointer">
                  <span
                    className={`p-2 rounded-lg transition-colors duration-300 shrink-0 ${
                      isDark
                        ? "bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-white"
                        : "bg-orange-600/10 text-orange-600 group-hover:bg-orange-600 group-hover:text-white"
                    }`}
                  >
                    <FiMail className="text-lg" />
                  </span>
                  <a
                    href="mailto:abc@gmail.com"
                    className={`font-medium truncate transition-colors ${
                      isDark ? "hover:text-amber-500" : "hover:text-orange-600"
                    }`}
                  >
                    abc@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {[
                    { icon: <FaInstagram />, href: "#" },
                    { icon: <FaFacebookF />, href: "#" },
                    { icon: <FaXTwitter />, href: "#" },
                    { icon: <FaWhatsapp />, href: "#" },
                    { icon: <FaSnapchat />, href: "#" },
                  ].map((social, i) => (
                    <motion.a
                      key={i}
                      href={social.href}
                      whileHover={{ scale: 1.15, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-9 h-9 rounded-full border flex items-center justify-center text-sm transition-colors ${
                        isDark
                          ? "border-amber-500/40 text-amber-500 hover:bg-amber-500 hover:text-white"
                          : "border-orange-600/40 text-orange-600 hover:bg-orange-600 hover:text-white hover:border-orange-600"
                      }`}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Website & Label Row - perfectly aligned */}
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t ${
                isDark ? "border-amber-500/10" : "border-orange-600/10"
              }`}>
                <div className="flex items-center gap-3 group cursor-pointer">
                  <span
                    className={`p-2 rounded-lg transition-colors duration-300 shrink-0 ${
                      isDark
                        ? "bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-white"
                        : "bg-orange-600/10 text-orange-600 group-hover:bg-orange-600 group-hover:text-white"
                    }`}
                  >
                    <FiGlobe className="text-lg" />
                  </span>
                  <a
                    href="https://www.digitalgrowthpartner.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-medium truncate transition-colors ${
                      isDark ? "hover:text-amber-500" : "hover:text-orange-600"
                    }`}
                  >
                    www.website
                  </a>
                </div>

                <div>
                  <span
                    className={`text-sm font-medium tracking-wide ${
                      isDark ? "text-zinc-300" : "text-zinc-800"
                    }`}
                  >
                    Digitalgrowthpartner.com
                  </span>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Services */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:items-end space-y-4"
          >
            <h3 className={`font-bold text-lg tracking-wider uppercase ${isDark ? "text-amber-500" : "text-orange-600"}`}>
              SERVICES :-
            </h3>

            <ul
              className={`space-y-2 md:text-right font-medium text-sm md:text-base ${
                isDark ? "text-zinc-300" : "text-zinc-700"
              }`}
            >
              {[
                "SEO",
                "Local SEO",
                "Web Design & Development",
                "PPC (Google Ads)",
                "Social Media Marketing",
                "Link Building",
                "Logo Design",
                "Email Marketing",
                "Campaigns",
                "Digital Branding",
              ].map((service, index) => (
                <li key={index}>
                  <motion.a
                    href="#"
                    whileHover={{ x: -4 }}
                    className={`transition-colors inline-block ${isDark ? "hover:text-amber-500" : "hover:text-orange-600"}`}
                  >
                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </motion.div>

      {/* Bottom Big Text Watermark */}
      <div
  className={`w-full pt-4 border-t leading-none relative overflow-hidden z-10 ${
    isDark ? "border-zinc-900" : "border-zinc-100"
  }`}
>
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: isDark ? 0.35 : 0.25, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className="w-full flex justify-center items-end select-none"
  >
    <span 
      className="font-black text-transparent bg-clip-text bg-gradient-to-t from-orange-600 via-amber-500 to-amber-300 uppercase block text-center w-full leading-none tracking-tighter px-2"
      style={{ fontSize: "clamp(1.5rem, 8vw, 8rem)" }}
    >
      DIGITALGROWTHPARTNER
    </span>
  </motion.div>
</div>
    </footer>
  );
}

export default Footer;