import { useState } from "react";
import { FiChevronRight, FiMinus, FiPlus } from "react-icons/fi";
import localSeoImage from "../../assets/img-my/02.jpg";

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
    <>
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
    </>
  );
};

export default LinkBuilding;