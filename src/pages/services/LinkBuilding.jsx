import React, { useState } from "react";
import {
  FiArrowRight,
  FiChevronRight,
  FiHome,
  FiMapPin,
  FiPlus,
  FiMinus,
} from "react-icons/fi";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import localSeoImage from "../../assets/img-my/02.jpg";

const heroImage =
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=85";

const services = [
  {
    title: "SEO Service",
    path: "/services/seo-service",
  },
  {
    title: "Local SEO Service",
    path: "/services/local-seo-service",
  },
  {
    title: "Link Building",
    path: "/services/link-building",
  },
  {
    title: "PPC (Google Ads)",
    path: "/services/ppc-google-ads",
  },
  {
    title: "Web Design & Development Service",
    path: "/services/web-design-development",
  },
  {
    title: "Social Media Marketing",
    path: "/services/social-media-marketing",
  },
  {
    title: "App Development",
    path: "/services/app-development",
  },
  {
    title: "Software Development",
    path: "/services/software-development",
  },
  {
    title: "Email Marketing",
    path: "/services/email-marketing",
  },
  {
    title: "Video Marketing",
    path: "/services/video-marketing",
  },
  {
    title: "Content Marketing",
    path: "/services/content-marketing",
  },
  {
    title: "Influencer Marketing",
    path: "/services/influencer-marketing",
  },
];

const whyBacklinks = [
  {
    title: "Stronger Domain Authority & Rankings",
    description:
      "High-quality backlinks are key signals to search engines, boosting your credibility and visibility.",
  },
  {
    title: "Increased Indexation & Exposure",
    description:
      "Backlinks help search engines discover and crawl your pages faster, improving your site's overall discoverability.",
  },
  {
    title: "Referral Traffic & Brand Reach",
    description:
      "Quality backlinks from niche-relevant sites bring targeted referral visits that convert better.",
  },
];

const backlinkProcess = [
  {
    title: "Link Strategy & Audit",
    description:
      "Analyze your backlink profile, identify gaps, and set clear goals.",
  },
  {
    title: "Content-Driven Outreach",
    description:
      "Create link-worthy content—guides, data, infographics, resource pages—to attract natural links.",
  },
  {
    title: "Guest Posting & Outreach",
    description:
      "Write high-value content for relevant sites; secure placements through personalized outreach.",
  },
  {
    title: "Broken Link Building",
    description:
      "Find broken links on authoritative sites and offer your relevant content as a replacement.",
  },
  {
    title: "Competitor Backlink Analysis",
    description:
      "Learn from your competition—identify where their links come from and earn similar ones with better content.",
  },
  {
    title: "Diverse Link Profile",
    description:
      "Build a mix of guest posts, resource links, directory mentions, and natural citations for balanced growth.",
  },
  {
    title: "Monitor, Clean, & Report",
    description:
      "Use tools like Ahrefs or SEMrush to track link quality, disavow harmful links, and report on progress.",
  },
];

const benefits = [
  "Ethical Results",
  "Steady Authority Growth",
  "Better Rankings & Traffic",
  "Scalable & Sustainable",
];

const howItHelps = [
  "White-hat strategies that withstand algorithm updates",
  "Balanced link velocity avoids unnatural spikes",
  "More backlinks from credible domains improve performance",
  "Repeatable frameworks let you build consistently",
];

const faqs = [
  {
    question: "How long until I see results?",
    answer:
      "Backlink-building results vary depending on your website authority, competition, industry, content quality, and the quality of acquired links. Improvements can take several weeks or months to become visible.",
  },
  {
    question: "Are all backlinks the same?",
    answer:
      "No. Backlinks differ significantly in quality. Relevant links from authoritative and trusted websites are generally more valuable than links from low-quality or unrelated websites.",
  },
  {
    question: "Can you remove spammy backlinks?",
    answer:
      "We can audit your backlink profile, identify potentially harmful or low-quality links, and recommend the appropriate cleanup or disavow strategy where necessary.",
  },
];

const LinkBuilding = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#171717]">
      <Navbar theme="dark" />

      {/* HERO */}
      <section
        className="relative flex h-[245px] items-center justify-center overflow-hidden bg-cover bg-center sm:h-[270px] md:h-[290px]"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-[#05091b]/70" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#05091b]/25 via-[#05091b]/55 to-[#05091b]/75" />

        <div className="relative z-10 px-4 pt-12 text-center">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Link Building
          </h1>

          <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium sm:text-sm">
            <a
              href="/"
              className="flex items-center gap-1.5 text-white transition-colors hover:text-[#ff6500]"
            >
              <FiHome size={14} className="text-[#ff6500]" />
              Home
            </a>

            <FiChevronRight
              size={14}
              className="text-white/50"
            />

            <span className="text-[#ff6500]">
              Link Building
            </span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-[1280px] px-3 py-6 sm:px-5 sm:py-7 lg:px-6">
        <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[255px_minmax(0,1fr)]">
          {/* SIDEBAR */}
          <aside className="lg:sticky lg:top-5">
            {/* SERVICES CARD */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_4px_18px_rgba(0,0,0,0.08)]">
              <div className="px-5 pb-2 pt-5">
                <h2 className="text-base font-bold text-[#ff6500] sm:text-lg">
                  All Services
                </h2>
              </div>

              <div className="px-4 pb-4">
                {services.map((service) => {
                  const isActive =
                    service.path === "/services/link-building";

                  return (
                    <a
                      key={service.path}
                      href={service.path}
                      className={`group flex min-h-[40px] items-center justify-between border-b text-[10px] font-medium transition-all sm:text-[11px] ${
                        isActive
                          ? "border-[#ff6500] text-[#ff6500]"
                          : "border-gray-100 text-gray-700 hover:border-[#ff6500]/40 hover:text-[#ff6500]"
                      }`}
                    >
                      <span>{service.title}</span>

                      <FiChevronRight
                        size={12}
                        className={`shrink-0 transition-transform ${
                          isActive
                            ? "text-[#ff6500]"
                            : "text-transparent group-hover:translate-x-0.5 group-hover:text-[#ff6500]"
                        }`}
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* CONTACT CARD */}
            <div className="mt-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#43aef0] to-[#43c8ee] p-5 text-white shadow-[0_5px_20px_rgba(0,0,0,0.10)] sm:p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                <FiMapPin size={19} />
              </div>

              <h3 className="text-xl font-bold">
                Contact Us for help
              </h3>

              <p className="mt-2 text-[11px] leading-5 text-white/95 sm:text-xs">
                Get in touch and let us know how we can help touch as soon as
                possible.
              </p>

              <a
                href="/contact-us"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#ff6500] px-4 py-2.5 text-[10px] font-bold text-white shadow-[0_5px_15px_rgba(255,101,0,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#e85b00]"
              >
                Discover More
                <FiArrowRight size={14} />
              </a>
            </div>
          </aside>

          {/* CONTENT */}
          <article className="min-w-0">
            {/* INTRO */}
            <section className="mb-5">
              <h2 className="text-xl font-bold leading-tight text-[#171717] sm:text-2xl">
                Boost Your SEO Authority with High-Quality Backlinks
              </h2>

              <p className="mt-2 text-[11px] leading-[1.8] text-gray-600 sm:text-[13px]">
                Leverage ethical, results-driven backlink building to elevate
                your domain score, drive referral traffic, and outrank
                competitors.
              </p>
            </section>

            {/* IMAGE */}
            <div className="relative mb-6 h-[280px] overflow-hidden sm:h-[350px] md:h-[400px]">
              <img
                src={localSeoImage}
                alt="Link building and SEO"
                className="h-full w-full object-cover object-bottom"
              />

            </div>

            {/* WHY BACKLINKS MATTER */}
            <section>
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Why Backlinks Matter
              </h2>

              <div className="mt-3 space-y-2">
                {whyBacklinks.map((item) => (
                  <div
                    key={item.title}
                    className="text-[11px] leading-[1.7] text-gray-700 sm:text-[13px]"
                  >
                    <div className="flex gap-2">
                      <FiChevronRight
                        size={15}
                        className="mt-0.5 shrink-0 text-[#ff6500]"
                      />

                      <div>
                        <strong className="font-bold text-[#222]">
                          {item.title}
                        </strong>

                        <p className="text-gray-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* PROCESS */}
            <section className="mt-6">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Our Backlink Building Process
              </h2>

              <ol className="mt-3 space-y-2 pl-5 text-[11px] leading-[1.7] text-gray-700 sm:text-[13px]">
                {backlinkProcess.map((item) => (
                  <li key={item.title} className="pl-1">
                    <strong className="font-bold text-[#222]">
                      {item.title}
                    </strong>

                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* BENEFITS */}
            <section className="mt-6">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Benefits of Our Approach
              </h2>

              <div className="mt-3">
                <h3 className="text-xs font-bold text-[#222] sm:text-sm">
                  Benefit:
                </h3>

                <ul className="mt-2 list-disc space-y-1 pl-5 text-[11px] text-gray-700 sm:text-[13px]">
                  {benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-3">
                <h3 className="text-xs font-bold text-[#222] sm:text-sm">
                  How It Helps You
                </h3>

                <ul className="mt-2 list-disc space-y-1 pl-5 text-[11px] text-gray-700 sm:text-[13px]">
                  {howItHelps.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          </article>
        </div>

        {/* FAQ */}
        <section className="mt-10">
          <h2 className="text-xl font-bold text-[#ff6500] sm:text-2xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-3 space-y-2">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-lg bg-[#f1f1f1]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="flex w-full items-center gap-3 px-3 py-3 text-left text-[11px] font-semibold text-[#333] sm:text-xs"
                    aria-expanded={isOpen}
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                      {isOpen ? (
                        <FiMinus size={14} />
                      ) : (
                        <FiPlus size={14} />
                      )}
                    </span>

                    <span className="flex-1">
                      {faq.question}
                    </span>

                    <FiChevronRight
                      size={14}
                      className={`shrink-0 transition-transform ${
                        isOpen ? "rotate-90 text-[#ff6500]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/70 px-11 pb-3 pt-2 text-[11px] leading-[1.7] text-gray-600 sm:text-xs">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LinkBuilding;