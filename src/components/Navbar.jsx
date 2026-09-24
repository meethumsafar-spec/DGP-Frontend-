import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.png";

const navItems = [
  {
    name: "Home",
    href: "#home",
  },
  {
    name: "About",
    href: "#about",
  },
  {
    name: "Services",
    href: "#services",
  },
  {
    name: "Work",
    href: "#work",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-0 z-50 px-5 pt-5 sm:px-7 sm:pt-6 md:px-10 md:pt-7 lg:px-12 lg:pt-8 xl:px-16 xl:pt-9"
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
        {/* =========================================
            LOGO
        ========================================= */}

        <motion.a
          href="#home"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.25 }}
          className="relative z-50 flex shrink-0 items-center"
        >
          <img
            src={logo}
            alt="Digital Growth Partner"
            className="h-auto w-[125px] object-contain sm:w-[140px] md:w-[150px] lg:w-[165px] xl:w-[175px]"
          />
        </motion.a>

        {/* =========================================
            DESKTOP GLASS NAVIGATION
        ========================================= */}

        <nav className="absolute left-1/2 hidden h-[48px] w-[390px] -translate-x-1/2 items-center rounded-full border border-white/25 bg-white/[0.12] px-1.5 shadow-[0_8px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl backdrop-saturate-150 md:flex lg:h-[50px] lg:w-[450px] lg:px-2 xl:h-[52px] xl:w-[500px]">
          {/* Glass highlight */}

          <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.14] to-transparent" />

          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              whileHover={{
                color: "#ff6500",
              }}
              transition={{
                duration: 0.2,
              }}
              className="relative z-10 flex h-full flex-1 items-center justify-center whitespace-nowrap rounded-full px-3 text-[10px] font-medium text-white/90 transition-colors hover:bg-white/[0.08] lg:text-[11px] xl:text-[12px]"
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        {/* =========================================
            DESKTOP CTA
        ========================================= */}

        <motion.a
          href="#contact"
          whileHover={{
            scale: 1.04,
            backgroundColor: "#ff6500",
            color: "#ffffff",
            boxShadow: "0 8px 30px rgba(255,101,0,0.25)",
          }}
          whileTap={{
            scale: 0.97,
          }}
          transition={{
            duration: 0.2,
          }}
          className="hidden rounded-full border border-white/20 bg-white/[0.12] px-5 py-2.5 text-[9px] font-bold tracking-[-0.1px] text-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl md:block lg:px-6 lg:py-3 lg:text-[10px] xl:px-7 xl:text-[11px]"
        >
          LET'S GROW OUR BUSINESS
        </motion.a>

        {/* =========================================
            MOBILE MENU BUTTON
        ========================================= */}

        <motion.button
          whileTap={{
            scale: 0.9,
          }}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.14] text-white shadow-[0_8px_30px_rgba(0,0,0,0.2)] backdrop-blur-xl md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </motion.button>
      </div>

      {/* =========================================
          MOBILE GLASS MENU
      ========================================= */}

      <motion.div
        initial={false}
        animate={{
          height: mobileOpen ? "auto" : 0,
          opacity: mobileOpen ? 1 : 0,
        }}
        transition={{
          duration: 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mx-auto mt-4 max-w-[1440px] overflow-hidden rounded-3xl border border-white/15 bg-[#171717]/70 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl md:hidden"
      >
        <div className="relative flex flex-col p-4">
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.08] to-transparent" />

          <div className="relative z-10">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{
                  opacity: 0,
                  x: -15,
                }}
                animate={{
                  opacity: mobileOpen ? 1 : 0,
                  x: mobileOpen ? 0 : -15,
                }}
                transition={{
                  delay: mobileOpen ? index * 0.05 : 0,
                }}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-white/10 px-4 py-4 text-sm font-medium text-white/90 last:border-0"
              >
                {item.name}
              </motion.a>
            ))}

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 block rounded-xl border border-white/10 bg-[#ff6500] px-5 py-3 text-center text-sm font-bold text-white shadow-[0_8px_25px_rgba(255,101,0,0.2)]"
            >
              LET'S GROW OUR BUSINESS
            </a>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
}