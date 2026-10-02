import React from "react";
import { motion } from "framer-motion";
import {
  FiPhone,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import {
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa6";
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
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-zinc-200 bg-white pt-16 pb-8 font-sans text-zinc-700">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 z-0 h-28 w-3/4 -translate-x-1/2 rounded-full bg-orange-500/5 blur-[120px]" />

      <motion.div
        className="relative z-10 mx-auto mb-12 max-w-7xl px-6 lg:px-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div
          className="
            grid
            grid-cols-1
            gap-10
            sm:grid-cols-2
            lg:grid-cols-[1.8fr_1.2fr_0.65fr_1fr]
            lg:gap-12
            xl:gap-16
            items-start
          "
        >
          {/* Column 1 - Logo / Description / Social */}
          <motion.div
            variants={itemVariants}
            className="min-w-0 space-y-5"
          >
            <div className="flex items-center">
              <img
                src={DGP_LOGO}
                alt="Digital Growth Partner"
                className="h-12 w-auto object-contain"
              />
            </div>

            <p className="max-w-lg text-justify text-sm leading-relaxed text-zinc-600">
              Transform your online presence with a Digital Growth Partner!
              We use new ways to enhance your brand, engage your audience,
              and achieve measurable outcomes. Let’s start your journey to
              digital success!
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {[
                {
                  icon: <FaFacebookF />,
                  href: "#",
                  label: "Facebook",
                },
                {
                  icon: <FaXTwitter />,
                  href: "#",
                  label: "X",
                },
                {
                  icon: <FaLinkedinIn />,
                  href: "#",
                  label: "LinkedIn",
                },
                {
                  icon: <FaInstagram />,
                  href: "#",
                  label: "Instagram",
                },
                {
                  icon: <FaWhatsapp />,
                  href: "#",
                  label: "WhatsApp",
                },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="
                    flex h-9 w-9
                    items-center justify-center
                    rounded-full
                    bg-orange-600/10
                    text-sm text-orange-600
                    shadow-sm
                    transition-colors duration-300
                    hover:bg-orange-600
                    hover:text-white
                  "
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Column 2 - Contact */}
          <motion.div
            variants={itemVariants}
            className="min-w-0 space-y-4"
          >
            <h3 className="text-lg font-bold uppercase tracking-wider text-orange-600">
              Contact
            </h3>

            <div className="space-y-3.5 text-sm">
              {/* Email */}
              <div className="group flex items-start gap-3">
                <span
                  className="
                    mt-0.5 shrink-0 rounded-lg
                    bg-orange-600/10 p-2
                    text-orange-600
                    transition-colors duration-300
                    group-hover:bg-orange-600
                    group-hover:text-white
                  "
                >
                  <FiMail className="text-base" />
                </span>

                <a
                  href="mailto:support@digitalgrowthpartner.com"
                  className="
                    pt-1 font-medium text-zinc-600
                    transition-colors
                    hover:text-orange-600
                  "
                >
                  support@digitalgrowthpartner.com
                </a>
              </div>

              {/* Address */}
              <div className="group flex items-start gap-3">
                <span
                  className="
                    mt-0.5 shrink-0 rounded-lg
                    bg-orange-600/10 p-2
                    text-orange-600
                    transition-colors duration-300
                    group-hover:bg-orange-600
                    group-hover:text-white
                  "
                >
                  <FiMapPin className="text-base" />
                </span>

                <span
                  className="
                    pt-1 font-medium leading-snug
                    text-zinc-600
                    transition-colors
                    group-hover:text-orange-600
                  "
                >
                  Office- 1299, Gaur City Centre
                  <br />
                  Greater Noida West 201318
                </span>
              </div>

              {/* Phone */}
              <div className="group flex items-start gap-3">
                <span
                  className="
                    mt-0.5 shrink-0 rounded-lg
                    bg-orange-600/10 p-2
                    text-orange-600
                    transition-colors duration-300
                    group-hover:bg-orange-600
                    group-hover:text-white
                  "
                >
                  <FiPhone className="text-base" />
                </span>

                <a
                  href="tel:+919289883156"
                  className="
                    pt-1 font-medium text-zinc-600
                    transition-colors
                    hover:text-orange-600
                  "
                >
                  +91 928 988 3156
                </a>
              </div>
            </div>
          </motion.div>

          {/* Column 3 - Company */}
          <motion.div
            variants={itemVariants}
            className="w-fit min-w-0 space-y-4"
          >
            <h3 className="whitespace-nowrap text-lg font-bold uppercase tracking-wider text-orange-600">
              Company
            </h3>

            <ul className="space-y-2.5 text-sm font-medium text-zinc-600">
              {[
                { name: "Home", href: "#" },
                { name: "About Us", href: "#" },
                { name: "Blogs", href: "#" },
                { name: "FAQs", href: "#" },
                { name: "Contact Us", href: "#" },
              ].map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    className="
                      inline-flex items-center gap-1.5
                      whitespace-nowrap
                      transition-colors
                      hover:text-orange-600
                    "
                  >
                    <span className="text-xs font-bold text-orange-500">
                      &gt;&gt;
                    </span>

                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4 - Services */}
          <motion.div
            variants={itemVariants}
            className="min-w-0 space-y-4"
          >
            <h3 className="text-lg font-bold uppercase tracking-wider text-orange-600">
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
              ].map((service) => (
                <li key={service}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 4 }}
                    className="
                      inline-flex items-center gap-1.5
                      transition-colors
                      hover:text-orange-600
                    "
                  >
                    <span className="text-xs font-bold text-orange-500">
                      &gt;&gt;
                    </span>

                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* Copyright */}
      <div className="relative z-10 w-full border-t border-zinc-200 pt-6 text-center">
        <p className="text-xs font-medium tracking-wide text-zinc-500 sm:text-sm">
          © Copyright Digital Growth Partner 2025. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}