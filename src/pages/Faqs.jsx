import React, { useState } from "react";
import {
  FaChevronRight,
  FaHouse,
  FaPlus,
} from "react-icons/fa6";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const heroImage =
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=85";

const faqs = [
  {
    question: "What services does Digital Growth Partner offer?",
    answer:
      "Digital Growth Partner provides complete digital marketing solutions including Website Development, Search Engine Optimization (SEO), Google Ads, Meta Ads (Facebook & Instagram Ads), and Pay-Per-Click (PPC) advertising. Our goal is to help businesses grow online, attract more customers, and increase revenue.",
  },
  {
    question: "How can digital marketing help my business grow?",
    answer:
      "Digital marketing helps businesses reach their target audience online, increase brand visibility, generate qualified leads, and boost sales. Through strategies like SEO and paid advertising, your business can attract customers who are actively searching for your services.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "SEO is a long-term strategy. Typically, businesses start seeing noticeable improvements within 3–6 months, depending on the competition, website condition, and industry. Our team focuses on sustainable growth that delivers long-term results.",
  },
  {
    question: "What platforms do you run paid ads on?",
    answer:
      "We manage advertising campaigns on Google Ads and Meta platforms (Facebook and Instagram). These platforms allow us to target the right audience based on location, interests, behavior, and search intent.",
  },
  {
    question: "What is PPC advertising?",
    answer:
      "PPC (Pay-Per-Click) advertising is a digital marketing model where you only pay when someone clicks on your ad. It is a fast and effective way to drive targeted traffic to your website and generate leads quickly.",
  },
  {
    question: "Do you create custom websites?",
    answer:
      "Yes. At Digital Growth Partner, we design and develop custom, mobile-friendly, and SEO-optimized websites tailored to your business needs and goals.",
  },
  {
    question: "How much does digital marketing cost?",
    answer:
      "The cost depends on the services required, project complexity, and advertising budget. We offer flexible and affordable packages designed to suit businesses of all sizes.",
  },
  {
    question: "How do you measure campaign success?",
    answer:
      "We track performance using advanced analytics tools. Key metrics include website traffic, lead generation, conversion rates, click-through rates (CTR), and return on ad spend (ROAS).",
  },
  {
    question: "Will I receive reports on my campaigns?",
    answer:
      "Yes. We provide regular performance reports so you can clearly see how your campaigns are performing and the results your investment is generating.",
  },
  {
    question: "Why should I choose Digital Growth Partner?",
    answer:
      "Digital Growth Partner focuses on data-driven strategies, transparent communication, and measurable results. Our experienced team works closely with clients to deliver marketing solutions that drive real business growth.",
  },
  {
    question: "Do you work with small businesses and startups?",
    answer:
      "Absolutely. We work with startups, small businesses, and established companies looking to improve their online presence and attract more customers.",
  },
  {
    question: "How can I get started with Digital Growth Partner?",
    answer:
      "Getting started is easy. Simply contact our team for a consultation, and we will analyze your business goals and recommend the best digital marketing strategy for you.",
  },
];

const Faqs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#171717]">
      <Navbar theme="dark" />

      {/* HERO */}
      <section
        className="relative flex h-[250px] items-center justify-center bg-cover bg-center pt-16 sm:h-[280px] md:h-[300px]"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-[#05091b]/65" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#05091b]/30 via-[#05091b]/50 to-[#05091b]/75" />

        <div className="relative z-10 px-5 text-center">
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
            FAQs
          </h1>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs font-medium sm:text-sm">
            <a
              href="/"
              className="flex items-center gap-2 text-white transition-colors hover:text-[#ff6500]"
            >
              <FaHouse className="text-[#ff6500]" />
              Home
            </a>

            <span className="text-white/50">|</span>

            <span className="text-[#ff6500]">FAQs</span>
          </div>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <main className="mx-auto max-w-[1400px] px-3 py-12 sm:px-5 sm:py-14 lg:px-8 lg:py-16">
        <div className="space-y-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden border border-[#e8e8e8] bg-white transition-shadow duration-200 hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  className="flex min-h-[54px] w-full items-center gap-4 px-4 py-3 text-left sm:min-h-[58px] sm:px-5"
                >
                  <span className="flex w-5 shrink-0 items-center justify-center">
                    <FaPlus
                      className={`text-sm text-[#303030] transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </span>

                  <span className="flex-1 text-xs font-semibold text-[#090b31] sm:text-sm md:text-base">
                    {faq.question}
                  </span>

                  <FaChevronRight
                    className={`shrink-0 text-xs text-[#444] transition-transform duration-200 ${
                      isOpen ? "rotate-90 text-[#ff6500]" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#eeeeee] px-12 pb-5 pt-4 text-xs leading-6 text-gray-600 sm:px-14 sm:text-sm">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Faqs;