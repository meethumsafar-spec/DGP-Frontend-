import React from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaFacebookF, FaXTwitter, FaLinkedinIn, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import DGP_LOGO from "../assets/logo-dark.png";

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-8 bg-white text-zinc-700 border-t border-zinc-200 overflow-hidden font-sans">
      {/* Subtle decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-28 blur-[120px] pointer-events-none rounded-full z-0 bg-orange-500/5" />

      <motion.div
        className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 mb-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-start">
          
          {/* Column 1: Logo, Description & Socials */}
          <motion.div variants={itemVariants} className="space-y-5">
            <div className="flex items-center gap-2">
              <img
                src={DGP_LOGO}
                alt="Digital Growth Partner"
                className="h-12 w-auto object-contain"
              />
            </div>

            <p className="text-sm leading-relaxed text-zinc-600 max-w-sm">
              Transform your online presence with a Digital Growth Partner! We use new ways to enhance your brand, engage your audience, and achieve measurable outcomes. Let’s start your journey to digital success!
            </p>

            {/* Social Icons Row */}
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { icon: <FaFacebookF />, href: "#" },
                { icon: <FaXTwitter />, href: "#" },
                { icon: <FaLinkedinIn />, href: "#" },
                { icon: <FaInstagram />, href: "#" },
                { icon: <FaWhatsapp />, href: "#" },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full bg-orange-600/10 text-orange-600 hover:bg-orange-600 hover:text-white flex items-center justify-center text-sm transition-colors duration-300 shadow-sm"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Contact Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-bold text-lg tracking-wider uppercase text-orange-600">
              Contact
            </h3>

            <div className="space-y-3.5 text-sm">
              {/* Email */}
              <div className="flex items-start gap-3 group cursor-pointer">
                <span className="p-2 rounded-lg bg-orange-600/10 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300 shrink-0 mt-0.5">
                  <FiMail className="text-base" />
                </span>
                <a
                  href="mailto:support@digitalgrowthpartner.com"
                  className="font-medium text-zinc-600 hover:text-orange-600 transition-colors pt-1"
                >
                  support@digitalgrowthpartner.com
                </a>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3 group cursor-pointer">
                <span className="p-2 rounded-lg bg-orange-600/10 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300 shrink-0 mt-0.5">
                  <FiMapPin className="text-base" />
                </span>
                <span className="font-medium text-zinc-600 hover:text-orange-600 transition-colors pt-1 leading-snug">
                  Office- 1299, Gaur City Centre<br />Greater Noida West 201318
                </span>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3 group cursor-pointer">
                <span className="p-2 rounded-lg bg-orange-600/10 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300 shrink-0 mt-0.5">
                  <FiPhone className="text-base" />
                </span>
                <a
                  href="tel:+919289883156"
                  className="font-medium text-zinc-600 hover:text-orange-600 transition-colors pt-1"
                >
                  +91 928 988 3156
                </a>
              </div>
            </div>
          </motion.div>

          {/* Column 3: Company */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-bold text-lg tracking-wider uppercase text-orange-600">
              Company
            </h3>

            <ul className="space-y-2.5 text-sm font-medium text-zinc-600">
              {[
                { name: "Home", href: "#" },
                { name: "About Us", href: "#" },
                { name: "Blogs", href: "#" },
                { name: "FAQs", href: "#" },
                { name: "Contact Us", href: "#" },
              ].map((link, index) => (
                <li key={index}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    className="hover:text-orange-600 transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-orange-500 font-bold text-xs">&gt;&gt;</span>
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Our Services */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-bold text-lg tracking-wider uppercase text-orange-600">
              Our Services
            </h3>

            <ul className="space-y-2.5 text-sm font-medium text-zinc-600">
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
                    whileHover={{ x: 4 }}
                    className="hover:text-orange-600 transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-orange-500 font-bold text-xs">&gt;&gt;</span>
                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </motion.div>

      {/* Copyright Bar */}
      <div className="w-full pt-6 border-t border-zinc-200 relative z-10 text-center">
        <p className="text-xs sm:text-sm font-medium text-zinc-500 tracking-wide">
          © Copyright Digital Growth Partner 2025. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}