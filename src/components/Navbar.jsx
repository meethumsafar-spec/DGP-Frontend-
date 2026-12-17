import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import logo from "../assets/logo.png";
import logoDark from "../assets/logo-dark.png";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  {
    name: "Services",
    href: "#services",
    children: [
      { title: "SEO Service", path: "/services/seo-service" },
      { title: "Local SEO Service", path: "/services/local-seo-service" },
      { title: "Link Building", path: "/services/link-building" },
      { title: "PPC (Google Ads)", path: "/services/ppc-google-ads" },
      { title: "Social Media Marketing", path: "/services/social-media-marketing" },
      { title: "Web Design & Development", path: "/services/web-design-development" },
      { title: "App Development", path: "/services/app-development" },
      { title: "Software Development", path: "/services/software-development" },
      { title: "Email Marketing", path: "/services/email-marketing" },
      { title: "Video Marketing", path: "/services/video-marketing" },
      { title: "Content Marketing", path: "/services/content-marketing" },
      { title: "Influencer Marketing", path: "/services/influencer-marketing" },
    ],
  },
  { name: "Pricing", href: "/pricing" },
  // { name: "Payments", href: "/payment" },
  { name: "FAQs", href: "/faqs" },
  { name: "Blogs", href: "/blog" },
  { name: "Contact Us", href: "/contact-us" },
];

const splitServicesIntoColumns = (services, columns = 3) => {
  const itemsPerColumn = Math.ceil(services.length / columns);
  return Array.from({ length: columns }, (_, index) =>
    services.slice(index * itemsPerColumn, (index + 1) * itemsPerColumn)
  );
};

const normalizePath = (path) => {
  const pathname = path.split("?")[0].split("#")[0].replace(`//+$/`, "");
  return pathname || "/";
};

export default function Navbar({ theme = "dark" }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef(null);

  const isDark = theme === "dark";
  const currentPath = normalizePath(window.location.pathname);

  const textColor = isDark ? "text-white/90" : "text-black/90";

  const navBg = isDark
    ? "bg-white/[0.10] border-white/25 shadow-[0_8px_40px_rgba(0,0,0,0.18)]"
    : "bg-black/[0.06] border-black/10 shadow-[0_8px_40px_rgba(0,0,0,0.06)]";

  const ctaBg = isDark
    ? "bg-white/[0.10] border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
    : "bg-black/[0.06] border-black/15 shadow-[0_8px_30px_rgba(0,0,0,0.06)]";

  const mobileMenuBg = isDark
    ? "bg-[#171717]/60 border-white/15 text-white"
    : "bg-white/[0.60] border-black/10 text-black";

  const dropdownBg = isDark
    ? "bg-[#171717]/95 border-white/20"
    : "bg-white/[0.96] border-black/10";

  const servicesItem = navItems.find((item) => item.name === "Services");
  const serviceColumns = splitServicesIntoColumns(servicesItem?.children || [], 3);

  const isActiveLink = (href) =>
    href !== "#" && normalizePath(href) === currentPath;

  const isServicesActive = currentPath.startsWith("/services");

  const openServices = () => {
    clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const scheduleServicesClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 180);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-0 z-50 px-5 pt-5 sm:px-7 sm:pt-6 md:px-10 md:pt-7 lg:px-12 lg:pt-8 xl:px-16 xl:pt-9"
    > <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
        <motion.a
          href="/"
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

        <nav
          className={`absolute left-1/2 hidden h-[48px] w-[430px] -translate-x-1/2 items-center rounded-full border px-1 py-1 backdrop-blur-xl backdrop-saturate-150 md:flex lg:h-[50px] lg:w-[570px] lg:px-2 xl:h-[52px] xl:w-[680px] ${navBg}`}
        >
          <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.14] via-white/[0.04] to-transparent" />

          {navItems.map((item) => {
            const hasChildren = Boolean(item.children?.length);

            if (hasChildren) {
              return (
                <div
                  key={item.name}
                  className="relative z-20 flex h-full flex-1 items-center justify-center"
                  onMouseEnter={openServices}
                  onMouseLeave={scheduleServicesClose}
                  onFocus={openServices}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      scheduleServicesClose();
                    }
                  }}
                >
                  <motion.a
                    href={item.href}
                    whileHover={{ color: "#ff6500" }}
                    transition={{ duration: 0.2 }}
                    aria-haspopup="true"
                    aria-expanded={servicesOpen}
                    className={`relative z-10 flex h-full w-full items-center justify-center gap-1 whitespace-nowrap rounded-full px-2 text-[9px] font-semibold transition-colors hover:bg-black/5 lg:text-[10px] xl:text-[11px] ${isServicesActive ? "text-[#ff6500]" : textColor
                      }`}
                  >
                    {item.name}
                    <ChevronDown
                      size={11}
                      strokeWidth={2.5}
                      className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""
                        }`}
                    />
                  </motion.a>

                  <motion.div
                    initial={false}
                    animate={{
                      opacity: servicesOpen ? 1 : 0,
                      y: servicesOpen ? 0 : -8,
                      scale: servicesOpen ? 1 : 0.98,
                    }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    style={{ pointerEvents: servicesOpen ? "auto" : "none" }}
                    className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-3 lg:w-[720px] xl:w-[760px]"
                  >
                    <div className="relative">
                      <div
                        className={`absolute left-1/2 top-[-6px] h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t backdrop-blur-2xl ${dropdownBg}`}
                      />

                      <div
                        className={`relative overflow-hidden rounded-2xl border p-5 shadow-[0_25px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl backdrop-saturate-150 ${dropdownBg}`}
                      >
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.14] via-white/[0.03] to-transparent" />
                        <div className="pointer-events-none absolute -left-20 -top-20 h-40 w-40 rounded-full bg-white/[0.08] blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-[#ff6500]/[0.06] blur-3xl" />

                        <div className="relative grid grid-cols-3 gap-x-6">
                          {serviceColumns.map((column, columnIndex) => (
                            <div
                              key={`service-column-${columnIndex}`}
                              className="flex flex-col"
                            >
                              {column.map((service, serviceIndex) => {
                                const active = isActiveLink(service.path);

                                return (
                                  <motion.a
                                    key={`${service.title}-${serviceIndex}`}
                                    href={service.path}
                                    whileHover={{ x: 4 }}
                                    transition={{ duration: 0.18 }}
                                    className={`group flex items-center gap-2 rounded-lg px-3 py-2.5 text-[11px] font-medium transition-all duration-200 lg:text-[12px] ${active
                                        ? "bg-[#ff6500]/10 text-[#ff6500]"
                                        : isDark
                                          ? "text-white/80 hover:bg-white/[0.07] hover:text-[#ff6500]"
                                          : "text-black/75 hover:bg-black/[0.04] hover:text-[#ff6500]"
                                      }`}
                                  >
                                    <span className="text-[18px] leading-none text-[#ff6500]">
                                      »
                                    </span>
                                    <span className="flex-1 whitespace-nowrap">
                                      {service.title}
                                    </span>
                                    <ArrowUpRight
                                      size={13}
                                      className={`transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 ${active ? "opacity-100" : "opacity-0"
                                        }`}
                                    />
                                  </motion.a>
                                );
                              })}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            }

            const active = isActiveLink(item.href);

            return (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ color: "#ff6500" }}
                transition={{ duration: 0.2 }}
                aria-current={active ? "page" : undefined}
                className={`relative z-10 flex h-full flex-1 items-center justify-center whitespace-nowrap rounded-full px-2 text-[9px] font-semibold transition-colors hover:bg-black/5 lg:text-[10px] xl:text-[11px] ${active ? "text-[#ff6500]" : textColor
                  }`}
              >
                {item.name}
              </motion.a>
            );
          })}
        </nav>

        <motion.a
          href="/contact-us"
          initial={{ color: isDark ? "#ffffff" : "#000000" }}
          animate={{ color: isDark ? "#ffffff" : "#000000" }}
          whileHover={{
            scale: 1.04,
            backgroundColor: "#ff6500",
            color: "#ffffff",
            boxShadow: "0 8px 30px rgba(255,101,0,0.35)",
          }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={`hidden rounded-full border px-5 py-2.5 text-[9px] font-extrabold tracking-wider uppercase backdrop-blur-xl md:block lg:px-6 lg:py-3 lg:text-[10px] xl:px-7 xl:text-[11px] ${ctaBg}`}
        >
          LET'S GROW OUR BUSINESS
        </motion.a>

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`relative z-50 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-xl md:hidden ${ctaBg} ${textColor}`}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </motion.button>
      </div>

      <motion.div
        initial={false}
        animate={{
          height: mobileOpen ? "auto" : 0,
          opacity: mobileOpen ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto mt-4 max-w-[1440px] overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-2xl backdrop-saturate-150 md:hidden ${mobileMenuBg}`}
      >
        <div className="relative p-4">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.10] via-transparent to-transparent" />

          <div className="relative z-10">
            {navItems.map((item, index) => {
              const hasChildren = Boolean(item.children?.length);

              if (hasChildren) {
                return (
                  <div
                    key={item.name}
                    className="border-b border-black/10 dark:border-white/10"
                  >
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between px-4 py-3.5 text-sm font-semibold transition-colors ${isServicesActive || servicesOpen
                          ? "text-[#ff6500]"
                          : textColor
                        }`}
                      aria-expanded={servicesOpen}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    <motion.div
                      initial={false}
                      animate={{
                        height: servicesOpen ? "auto" : 0,
                        opacity: servicesOpen ? 1 : 0,
                      }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`mb-2 rounded-2xl border p-2 backdrop-blur-xl ${isDark
                            ? "border-white/10 bg-white/[0.05]"
                            : "border-black/5 bg-black/[0.03]"
                          }`}
                      >
                        {item.children.map((service, serviceIndex) => {
                          const active = isActiveLink(service.path);

                          return (
                            <motion.a
                              key={`${service.title}-${serviceIndex}`}
                              href={service.path}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{
                                opacity: servicesOpen ? 1 : 0,
                                x: servicesOpen ? 0 : -10,
                              }}
                              transition={{
                                delay: servicesOpen ? serviceIndex * 0.025 : 0,
                                duration: 0.2,
                              }}
                              onClick={closeMobileMenu}
                              aria-current={active ? "page" : undefined}
                              className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-colors hover:bg-[#ff6500]/10 hover:text-[#ff6500] ${active
                                  ? "text-[#ff6500]"
                                  : isDark
                                    ? "text-white/75"
                                    : "text-black/75"
                                }`}
                            >
                              <span className="text-[#ff6500]">»</span>
                              <span className="flex-1">{service.title}</span>
                              <ArrowUpRight
                                size={14}
                                className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                              />
                            </motion.a>
                          );
                        })}
                      </div>
                    </motion.div>
                  </div>
                );
              }

              const active = isActiveLink(item.href);

              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{
                    opacity: mobileOpen ? 1 : 0,
                    x: mobileOpen ? 0 : -15,
                  }}
                  transition={{ delay: mobileOpen ? index * 0.05 : 0 }}
                  onClick={closeMobileMenu}
                  aria-current={active ? "page" : undefined}
                  className={`block border-b border-black/10 px-4 py-3.5 text-sm font-semibold transition-colors hover:text-[#ff6500] dark:border-white/10 ${active ? "text-[#ff6500]" : textColor
                    }`}
                >
                  {item.name}
                </motion.a>
              );
            })}

            <motion.a
              href="/contact-us"
              whileTap={{ scale: 0.98 }}
              onClick={closeMobileMenu}
              className="mt-3 block rounded-xl border border-white/10 bg-[#ff6500] px-5 py-3 text-center text-xs font-black tracking-wider text-white uppercase shadow-[0_8px_25px_rgba(255,101,0,0.25)]"
            >
              LET'S GROW OUR BUSINESS
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.header>

  );
}
