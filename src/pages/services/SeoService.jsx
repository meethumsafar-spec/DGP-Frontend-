import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

import seoImage from "../../assets/img-my/01.png";



const seoBenefits = [
  {
    title: "Increased Visibility and Traffic",
    description:
      "Using effective SEO strategies, your website can rank higher in search engine results pages (SERPs), making it more visible to potential visitors and generating more organic traffic.",
  },
  {
    title: "Better User Experience",
    description:
      "SEO involves optimizing your website's structure, content, and performance, which helps create a smoother and more useful experience for your visitors.",
  },
  {
    title: "Credibility and Trust",
    description:
      "Websites that appear prominently in search results are often perceived as more credible and trustworthy. A strong SEO presence helps establish authority in your industry.",
  },
  {
    title: "Cost-Effectiveness",
    description:
      "Compared with paid advertising, SEO can provide a cost-effective long-term approach to generating consistent organic traffic.",
  },
  {
    title: "Targeted Traffic",
    description:
      "SEO allows you to target relevant keywords and phrases, helping attract visitors who are actively searching for your products or services.",
  },
];

const seoProcess = [
  {
    title: "Keyword Research",
    description:
      "SEO begins with keyword research to identify the terms and phrases your potential customers use when searching for your company, products, or services.",
  },
  {
    title: "On-Page Optimization",
    description:
      "On-page optimization improves individual pages through relevant keywords, titles, headings, meta descriptions, content structure, page speed, mobile compatibility, and user experience.",
  },
  {
    title: "Content Creation",
    description:
      "Creating high-quality, relevant, and useful content is an important part of SEO. Blog posts, articles, guides, videos, and other resources can attract and engage your target audience.",
  },
  {
    title: "Off-Page SEO",
    description:
      "Off-page SEO focuses on building quality backlinks and improving your website's authority through reputable external websites and relevant online signals.",
  },
  {
    title: "Technical SEO",
    description:
      "Technical SEO improves the technical foundation of your website so search engines can crawl and index it efficiently. This includes site structure, URLs, internal linking, schema markup, XML sitemaps, and robots.txt.",
  },
];

const SeoService = () => {
  return (
    <>
<article className="min-w-0">
            {/* SEO IMAGE */}
            <div className="mb-5 flex justify-center rounded-2xl bg-[#fafafa] px-4 py-3 sm:px-8">
              <img
                src={seoImage}
                alt="SEO service illustration"
                className="h-auto max-h-[330px] w-full max-w-[600px] object-contain"
              />
            </div>

            {/* WHAT IS SEO */}
            <section>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-6 w-1 rounded-full bg-[#ff6500]" />

                <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                  What is SEO?
                </h2>
              </div>

              <p className="text-[12px] leading-[1.8] text-gray-600 sm:text-[13px]">
                SEO stands for Search Engine Optimisation. It is the process of
                optimizing your website and its content to improve its
                visibility and ranking in search engine results pages (SERPs).
                SEO focuses on increasing organic, non-paid traffic by making
                your website more relevant, useful, accessible, and
                authoritative to search engines such as Google and Bing.
              </p>
            </section>

            {/* WHY SEO */}
            <section className="mt-7">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-6 w-1 rounded-full bg-[#ff6500]" />

                <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                  Why is SEO important?
                </h2>
              </div>

              <p className="text-[12px] leading-[1.8] text-gray-600 sm:text-[13px]">
                SEO is an important part of digital marketing because it helps
                businesses reach people who are actively searching for their
                products and services. A well-optimized website can improve
                visibility, attract relevant visitors, establish credibility,
                and support long-term business growth.
              </p>

              <div className="mt-3 space-y-2">
                {seoBenefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="flex gap-2 text-[12px] leading-[1.7] text-gray-600 sm:text-[13px]"
                  >
                    <FiCheckCircle
                      size={16}
                      className="mt-0.5 shrink-0 text-[#ff6500]"
                    />

                    <p>
                      <strong className="font-semibold text-[#222]">
                        {benefit.title}:
                      </strong>{" "}
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* HOW SEO WORKS */}
            <section className="mt-7">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-6 w-1 rounded-full bg-[#ff6500]" />

                <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                  How does SEO work?
                </h2>
              </div>

              <p className="text-[12px] leading-[1.8] text-gray-600 sm:text-[13px]">
                SEO is a comprehensive strategy that combines technical
                optimization, content creation, keyword research, on-page
                improvements, and link building to improve your website's
                visibility in search engine results. SEO is a continuous
                process because search engines, competitors, technologies, and
                user behavior constantly change.
              </p>

              <p className="mt-3 text-[12px] leading-[1.8] text-gray-600 sm:text-[13px]">
                The major components of an effective SEO strategy include:
              </p>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {seoProcess.map((item, index) => (
                  <div
                    key={item.title}
                    className={`rounded-xl border border-gray-100 bg-[#fafafa] p-4 transition-all hover:border-[#ff6500]/30 hover:shadow-[0_5px_20px_rgba(0,0,0,0.05)] ${
                      index === seoProcess.length - 1
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ff6500] text-[10px] font-bold text-white">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3 className="text-sm font-bold text-[#222]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-[11px] leading-[1.7] text-gray-600 sm:text-xs">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[12px] leading-[1.8] text-gray-600 sm:text-[13px]">
                <strong className="text-[#222]">
                  Analytics and Monitoring:
                </strong>{" "}
                SEO requires regular monitoring and analysis of website
                traffic, keyword rankings, backlink profiles, conversions, and
                other important performance indicators. Data-driven analysis
                helps identify opportunities and continuously improve your SEO
                strategy.
              </p>
            </section>

            {/* BENEFITS */}
            <section className="mt-7">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-6 w-1 rounded-full bg-[#ff6500]" />

                <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                  Benefits of SEO
                </h2>
              </div>

              <p className="text-[12px] leading-[1.8] text-gray-600 sm:text-[13px]">
                A strong SEO strategy can support your website's long-term
                visibility and help your business connect with a more relevant
                audience.
              </p>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {[
                  "Increase organic website traffic",
                  "Improve search engine visibility",
                  "Build credibility and brand authority",
                  "Reach highly relevant audiences",
                  "Improve overall website experience",
                  "Generate long-term marketing value",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2.5 text-[11px] font-medium text-gray-700 sm:text-xs"
                  >
                    <FiCheckCircle
                      size={15}
                      className="shrink-0 text-[#ff6500]"
                    />

                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA */}
            <section className="mt-7 overflow-hidden rounded-2xl bg-[#05091b] px-5 py-6 sm:px-7">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#ff6500]">
                    Grow Your Business
                  </p>

                  <h2 className="mt-1 text-lg font-bold text-white sm:text-xl">
                    Ready to improve your search visibility?
                  </h2>

                  <p className="mt-1 max-w-xl text-[11px] leading-5 text-white/65 sm:text-xs">
                    Let's build an SEO strategy that helps your business reach
                    the right audience and grow online.
                  </p>
                </div>

                <a
                  href="/contact-us"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff6500] px-5 py-2.5 text-[10px] font-bold text-white transition-all hover:bg-[#e95c00]"
                >
                  Contact Us
                  <FiArrowRight size={14} />
                </a>
              </div>
            </section>
          </article>
    </>
  );
};

export default SeoService;