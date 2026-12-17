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
  FaYoutube,
  FaSnapchat,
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

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/digitalgrowthpartner.tech/",
    icon: <FaInstagram />,
    visible: true,
  },
  {
    label: "X",
    href: "https://x.com/growthpartner0",
    icon: <FaXTwitter />,
    visible: true,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@digitalgrowthpartner01",
    icon: <FaYoutube />,
    visible: true,
  },
  {
    label: "Snapchat",
    href: "https://www.snapchat.com/add/dgp0707?share_id=pHjw7GdNo84&locale=en-GB",
    icon: <FaSnapchat />,
    visible: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/digitalgrowthpartner-tech/",
    icon: <FaLinkedinIn />,
    visible: true,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61583016995633",
    icon: <FaFacebookF />,
    visible: true,
  },
  {
    label: "Facebook Page",
    href: "https://www.facebook.com/digitalgrowthpartner.tech",
    icon: <FaFacebookF />,
    visible: false,
  },
];

const isDark = false; // Set this to true if you want dark mode styling

const companyLinks = [
  { name: "Home", href: "/", visible: true },
  { name: "About Us", href: "/about-us", visible: true },
  { name: "Blogs", href: "/blog", visible: true },
  { name: "FAQs", href: "/faqs", visible: true },
  { name: "Contact Us", href: "/contact-us", visible: true },
];

const services = [
  { name: "SEO", href: "/services/seo-service", visible: true },
  { name: "Local SEO", href: "/services/local-seo-service", visible: true },
  { name: "Web Design & Development", href: "/services/web-design-development", visible: true },
  { name: "PPC (Google Ads)", href: "/services/ppc-google-ads", visible: true },
  { name: "Social Media Marketing", href: "/services/social-media-marketing", visible: true },
  { name: "Link Building", href: "/services/link-building", visible: true },
];

export default function Footer() {
  const visibleSocialLinks = socialLinks.filter(({ visible }) => visible);
  const visibleCompanyLinks = companyLinks.filter(({ visible }) => visible);
  const visibleServices = services.filter(({ visible }) => visible);

  return (
    <footer className="relative overflow-hidden border-t border-zinc-200 bg-white pt-16 pb-8 font-sans text-zinc-700">
      <div className="pointer-events-none absolute left-1/2 top-0 z-0 h-28 w-3/4 -translate-x-1/2 rounded-full bg-orange-500/5 blur-[120px]" />

      <motion.div
        className="relative z-10 mx-auto mb-12 max-w-7xl px-6 lg:px-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-[1.8fr_1.2fr_0.65fr_1fr] lg:gap-12 xl:gap-16">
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
            {visibleSocialLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {visibleSocialLinks.map((social) => (
                  <motion.a
                    key={`${social.label}-${social.href}`}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-600/10 text-sm text-orange-600 shadow-sm transition-colors duration-300 hover:bg-orange-600 hover:text-white"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            )}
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
                <span className="mt-0.5 shrink-0 rounded-lg bg-orange-600/10 p-2 text-orange-600 transition-colors duration-300 group-hover:bg-orange-600 group-hover:text-white">
                  <FiMail className="text-base" />
                </span>

                <a
                  href="mailto:support@digitalgrowthpartner.com"
                  className="pt-1 font-medium text-zinc-600 transition-colors hover:text-orange-600"
                >
                  support@digitalgrowthpartner.com
                </a>
              </div>

              {/* Address */}
              <div className="group flex items-start gap-3">
                <span className="mt-0.5 shrink-0 rounded-lg bg-orange-600/10 p-2 text-orange-600 transition-colors duration-300 group-hover:bg-orange-600 group-hover:text-white">
                  <FiMapPin className="text-base" />
                </span>

                <span className="pt-1 font-medium leading-snug text-zinc-600 transition-colors group-hover:text-orange-600">
                  {/* Office- 1299, Gaur City Centre */}
                  12 Grey St, Silverwater 
                  <br />
                  {/* Greater Noida West 201318 */}
                 NSW 2128, Australia
                </span>
              </div>

              {/* Address */}
              <div className="group flex items-start gap-3">
                <span className="mt-0.5 shrink-0 rounded-lg bg-orange-600/10 p-2 text-orange-600 transition-colors duration-300 group-hover:bg-orange-600 group-hover:text-white">
                  <FiMapPin className="text-base" />
                </span>

                <span className="pt-1 font-medium leading-snug text-zinc-600 transition-colors group-hover:text-orange-600">
                  Office- 1299, Gaur City Centre
                  <br />
                  Greater Noida West 201318
                </span>
              </div>

              {/* Phone */}
              <div className="group flex items-start gap-3">
                <span className="mt-0.5 shrink-0 rounded-lg bg-orange-600/10 p-2 text-orange-600 transition-colors duration-300 group-hover:bg-orange-600 group-hover:text-white">
                  <FiPhone className="text-base" />
                </span>

                <a
                  href="tel:+919289883156"
                  className="pt-1 font-medium text-zinc-600 transition-colors hover:text-orange-600"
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
              {visibleCompanyLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-orange-600"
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
              {visibleServices.map((service) => (
                <li key={service.name}>
                  <motion.a
                    href={service.href}
                    whileHover={{ x: 4 }}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-orange-600"
                  >
                    <span className="text-xs font-bold text-orange-500">
                      &gt;&gt;
                    </span>
                    {service.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Big Text Watermark */}
      <div
        className={`w-full pt-4 border-t leading-none relative overflow-hidden z-10 ${isDark ? "border-zinc-900" : "border-zinc-100"
          }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: isDark ? 0.35 : 0.25, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full flex justify-center items-end select-none"
        >
          <span
            className="font-black text-transparent bg-clip-text bg-gradient-to-t from-orange-600 via-amber-500 to-amber-300 uppercase block text-center w-full leading-none tracking-tighter px-2"
            style={{ fontSize: "clamp(1.5rem, 7.5vw, 7.9rem)" }}
          >
            DIGITALGROWTHPARTNER
          </span>
        </motion.div>
      </div>

      {/* Copyright */}
      <div className="relative z-10 w-full border-t border-zinc-200 pt-6 text-center">
        <p className="text-xs font-medium tracking-wide text-zinc-500 sm:text-sm">
          © Copyright Digital Growth Partner 2025. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
