import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.png";
import logoDark from "../assets/logo-dark.png";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar({ theme = "dark" }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Dynamic Theme Style Classes
  const isDark = theme === "dark";

  const textColor = isDark ? "text-white/90" : "text-black/90";
  const hoverTextColor = "hover:text-[#ff6500]";
  
  const navBg = isDark 
    ? "bg-white/[0.12] border-white/25 shadow-[0_8px_40px_rgba(0,0,0,0.18)]" 
    : "bg-black/[0.06] border-black/10 shadow-[0_8px_40px_rgba(0,0,0,0.06)]";

  // Fixed CTA classes (removed conflicting base text color utilities that blocked Framer Motion)
  const ctaBg = isDark
    ? "bg-white/[0.12] border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
    : "bg-black/[0.08] border-black/15 shadow-[0_8px_30px_rgba(0,0,0,0.06)]";

  const mobileMenuBg = isDark
    ? "bg-[#171717]/80 border-white/15 text-white"
    : "bg-white/90 border-black/10 text-black";

  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-0 z-50 px-5 pt-5 sm:px-7 sm:pt-6 md:px-10 md:pt-7 lg:px-12 lg:pt-8 xl:px-16 xl:pt-9"
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
        
        {/* ================= LOGO ================= */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.25 }}
          className="relative z-50 flex shrink-0 items-center"
        >
          <img
            src={!isDark ? logoDark : logo}
            alt="Digital Growth Partner"
            className="h-auto w-[125px] object-contain sm:w-[140px] md:w-[150px] lg:w-[165px] xl:w-[175px]"
          />
        </motion.a>

        {/* ================= DESKTOP GLASS NAVIGATION ================= */}
        <nav className={`absolute left-1/2 hidden h-[48px] w-[390px] -translate-x-1/2 items-center rounded-full border px-1 py-1 backdrop-blur-xl backdrop-saturate-150 md:flex lg:h-[50px] lg:w-[450px] lg:px-2 xl:h-[52px] xl:w-[500px] ${navBg}`}>
          {/* Glass Highlight Overlay */}
          <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.14] to-transparent" />

          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              whileHover={{ color: "#ff6500" }}
              transition={{ duration: 0.2 }}
              className={`relative z-10 flex h-full flex-1 items-center justify-center whitespace-nowrap rounded-full px-3 text-[10px] font-semibold transition-colors hover:bg-black/5 lg:text-[11px] xl:text-[12px] ${textColor} ${hoverTextColor}`}
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        {/* ================= DESKTOP CTA (FIXED HOVER STYLES) ================= */}
        <motion.a
          href="#contact"
          initial={{
            color: isDark ? "#ffffff" : "#000000",
          }}
          animate={{
            color: isDark ? "#ffffff" : "#000000",
          }}
          whileHover={{
            scale: 1.04,
            backgroundColor: "#ff6500",
            color: "#ffffff", // Forces crisp white text when orange hover is active
            boxShadow: "0 8px 30px rgba(255,101,0,0.35)",
          }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={`hidden rounded-full border px-5 py-2.5 text-[9px] font-extrabold tracking-wider uppercase backdrop-blur-xl md:block lg:px-6 lg:py-3 lg:text-[10px] xl:px-7 xl:text-[11px] ${ctaBg}`}
        >
          LET'S GROW OUR BUSINESS
        </motion.a>

        {/* ================= MOBILE MENU BUTTON ================= */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`relative z-50 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-xl md:hidden ${ctaBg} ${textColor}`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </motion.button>
      </div>

      {/* ================= MOBILE GLASS MENU ================= */}
      <motion.div
        initial={false}
        animate={{
          height: mobileOpen ? "auto" : 0,
          opacity: mobileOpen ? 1 : 0,
        }}
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`mx-auto mt-4 max-w-[1440px] overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-2xl md:hidden ${mobileMenuBg}`}
      >
        <div className="relative flex flex-col p-4">
          <div className="relative z-10">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, x: -15 }}
                animate={{
                  opacity: mobileOpen ? 1 : 0,
                  x: mobileOpen ? 0 : -15,
                }}
                transition={{
                  delay: mobileOpen ? index * 0.05 : 0,
                }}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-black/10 px-4 py-3.5 text-sm font-semibold transition-colors hover:text-[#ff6500] dark:border-white/10 last:border-0"
              >
                {item.name}
              </motion.a>
            ))}

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 block rounded-xl border border-white/10 bg-[#ff6500] px-5 py-3 text-center text-xs font-black tracking-wider text-white shadow-[0_8px_25px_rgba(255,101,0,0.25)] uppercase"
            >
              LET'S GROW OUR BUSINESS
            </a>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
}