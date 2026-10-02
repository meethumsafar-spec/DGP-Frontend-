import React from "react";
import {
  FaArrowRight,
  FaChevronRight,
  FaHome,
  FaPlus,
} from "react-icons/fa";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import videoMarketingImage from "../../assets/img-my/02.jpg";

const heroImage =
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=85";

const services = [
  { title: "SEO Service", path: "/services/seo-service" },
  { title: "Local SEO Service", path: "/services/local-seo-service" },
  { title: "Link Building", path: "/services/link-building" },
  { title: "PPC (Google Ads)", path: "/services/ppc-google-ads" },
  {
    title: "Web Design & Development Service",
    path: "/services/web-design-development",
  },
  {
    title: "Social Media Marketing",
    path: "/services/social-media-marketing",
  },
  { title: "App Development", path: "/services/app-development" },
  { title: "Software Development", path: "/services/software-development" },
  { title: "Email Marketing", path: "/services/email-marketing" },
  { title: "Video Marketing", path: "/services/video-marketing" },
  { title: "Content Marketing", path: "/services/content-marketing" },
  {
    title: "Influencer Marketing",
    path: "/services/influencer-marketing",
  },
];

const faqs = [
  "How long should my videos be?",
  "Can you handle both shooting and editing?",
  "How soon can I see results?",
  "Do I need to be on camera?",
];

const VideoMarketing = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#171717]">
      <Navbar theme="dark" />

      {/* Hero */}
      <section
        className="relative flex h-[245px] items-center justify-center bg-cover bg-center pt-14 sm:h-[270px] md:h-[290px]"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-[#05091b]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05091b]/35 via-[#05091b]/50 to-[#05091b]/75" />

        <div className="relative z-10 px-4 text-center">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Video Marketing
          </h1>

          <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium sm:text-sm">
            <a
              href="/"
              className="flex items-center gap-2 text-white transition-colors hover:text-[#ff6500]"
            >
              <FaHome className="text-[#ff6500]" />
              Home
            </a>

            <span className="text-white/50">|</span>

            <span className="text-[#ff6500]">Video Marketing</span>
          </div>
        </div>
      </section>

      {/* Main */}
      <main className="mx-auto max-w-[1400px] px-3 py-6 sm:px-5 lg:px-8">
        <div className="grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[230px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-5">
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0_4px_18px_rgba(0,0,0,0.08)]">
              <div className="px-4 pb-2 pt-4">
                <h2 className="text-sm font-bold text-[#ff6500] sm:text-base">
                  All Services
                </h2>
              </div>

              <div className="px-4 pb-3">
                {services.slice(0, 6).map((service) => {
                  const isActive =
                    service.path === "/services/video-marketing";

                  return (
                    <a
                      key={service.path}
                      href={service.path}
                      className={`block border-b py-3 text-[10px] font-semibold transition-colors last:border-b-0 sm:text-[11px] ${
                        isActive
                          ? "border-[#ff6500] text-[#ff6500]"
                          : "border-gray-100 text-gray-700 hover:border-[#ff6500]/40 hover:text-[#ff6500]"
                      }`}
                    >
                      {service.title}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Contact Card */}
            <div className="mt-3 rounded-xl bg-gradient-to-br from-[#45b8f2] to-[#43c7ef] p-5 text-white shadow-[0_5px_20px_rgba(0,0,0,0.1)]">
              <h3 className="text-base font-bold sm:text-lg">
                Contact Us for help
              </h3>

              <p className="mt-2 text-[10px] font-medium leading-5 text-white/95 sm:text-[11px]">
                Get in touch and let us know how we can help touch as soon as
                possible.
              </p>

              <a
                href="/contact-us"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#ff6500] px-4 py-2 text-[9px] font-bold text-white transition-all hover:bg-[#e85b00]"
              >
                Discover More
                <FaArrowRight />
              </a>
            </div>
          </aside>

          {/* Content */}
          <article className="min-w-0">
            {/* Intro */}
            <section>
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Amplify Your Brand with Strategic Video Marketing
              </h2>

              <p className="mt-2 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                In today’s fast-scrolling world, video content is the most
                powerful way to capture attention, tell your story, and convert
                viewers into loyal customers.
              </p>

              <p className="mt-2 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                At <strong className="text-gray-800">Digital Growth Partner</strong>,
                we craft high-impact videos for platforms like YouTube, Meta
                (Facebook & Instagram), and short-form Reels—designed to boost
                visibility, engagement, and conversions.
              </p>
            </section>

            {/* Image */}
            <div className="mt-6 overflow-hidden">
              <img
                src={videoMarketingImage}
                alt="Video marketing services"
                className="h-[300px] w-full object-cover object-bottom sm:h-[380px] md:h-[430px] lg:h-[460px]"
              />
            </div>

            {/* Why Video Marketing */}
            <section className="mt-7">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Why Video Marketing is a Must for Your Business
              </h2>

              <ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                <li>
                  <strong className="text-gray-800">
                    Captures Attention Quickly
                  </strong>
                  <br />
                  Videos communicate your message faster and keep users engaged
                  longer.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Higher Engagement Rates
                  </strong>
                  <br />
                  Social platforms prioritize video, making better reach and
                  interaction possible.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Boosts SEO & Search Visibility
                  </strong>
                  <br />
                  YouTube is the second-largest search engine—optimized videos
                  can rank for targeted keywords.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Increases Conversions
                  </strong>
                  <br />
                  Product demos, testimonials, and explainer videos drive buying
                  decisions.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Multi-Platform Reach
                  </strong>
                  <br />
                  One video can be repurposed for YouTube, Meta platforms,
                  TikTok, and even your website.
                </li>
              </ul>
            </section>

            {/* Process */}
            <section className="mt-7">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Our Video Marketing Process
              </h2>

              <ol className="mt-3 list-decimal space-y-1 pl-5 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                <li>
                  <strong className="text-gray-800">
                    Strategy & Audience Research:
                  </strong>{" "}
                  We start by understanding your brand goals, target audience,
                  and competitor video strategies.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Content Planning & Scriptwriting:
                  </strong>{" "}
                  We develop video concepts, scripts, and storyboards to ensure
                  every second delivers value.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Video Production:
                  </strong>{" "}
                  From shooting to editing, we handle it all—whether it's
                  live-action, animated, or a mix of both.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Platform Optimization:
                  </strong>
                  <ul className="mt-1 list-disc pl-5">
                    <li>
                      <strong>YouTube:</strong> Keyword-rich titles,
                      descriptions, tags, and custom thumbnails.
                    </li>
                    <li>
                      <strong>Meta & Instagram Reels:</strong> Vertical
                      formats, engaging hooks, captions, and trending audio.
                    </li>
                    <li>
                      <strong>Paid Video Advertising Campaigns:</strong> We run
                      targeted video ad campaigns on YouTube, Facebook, and
                      Instagram to reach the right audience.
                    </li>
                  </ul>
                </li>

                <li>
                  <strong className="text-gray-800">
                    Distribution & Cross-Posting:
                  </strong>{" "}
                  We share videos across all relevant channels to maximize reach
                  and impressions.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Analytics & Performance Tracking:
                  </strong>{" "}
                  We track views, watch time, click-through rates, and
                  conversions to refine future campaigns.
                </li>
              </ol>
            </section>

            {/* Platforms */}
            <section className="mt-7">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Platforms We Specialize In
              </h2>

              <div className="mt-3 space-y-4 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                <div>
                  <h3 className="font-bold text-gray-800">YouTube Marketing</h3>

                  <ul className="mt-1 list-disc pl-5">
                    <li>Channel creation & optimization</li>
                    <li>Video SEO & rankings</li>
                    <li>YouTube Ads targeting by demographics, interests, and keywords</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800">
                    Meta (Facebook & Instagram) Video Marketing
                  </h3>

                  <ul className="mt-1 list-disc pl-5">
                    <li>Video ad creation for feed, stories, and reels</li>
                    <li>Retargeting ads for warm leads</li>
                    <li>Split testing for ad performance</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800">
                    Instagram & Facebook Reels Marketing
                  </h3>

                  <ul className="mt-1 list-disc pl-5">
                    <li>Short-form vertical videos for maximum engagement</li>
                    <li>Trending sounds & effects for organic reach</li>
                    <li>CTA-driven content to generate leads & sales</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Benefits */}
            <section className="mt-7">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Benefits of Our Video Marketing Services
              </h2>

              <div className="mt-3 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                <p className="font-bold text-gray-800">Benefit</p>

                <ul className="mt-1 list-disc pl-5">
                  <li>Higher Engagement</li>
                  <li>Improved Brand Recall</li>
                  <li>Better Conversion Rates</li>
                  <li>Multi-Channel Reach</li>
                  <li>Long-Term Visibility</li>
                </ul>

                <p className="mt-3 font-bold text-gray-800">
                  Impact on Your Business
                </p>

                <ul className="mt-1 list-disc pl-5">
                  <li>More likes, shares, and comments</li>
                  <li>Videos make your brand more memorable</li>
                  <li>Visual storytelling drives action</li>
                  <li>Tap into YouTube, Meta, Instagram, and beyond</li>
                  <li>Evergreen videos keep attracting viewers over time</li>
                </ul>
              </div>
            </section>

            {/* CTA Content */}
            <section className="mt-7">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Let’s Put Your Brand in Motion
              </h2>

              <p className="mt-2 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                From YouTube tutorials to viral Reels, our team knows how to
                create videos that get noticed, remembered, and acted upon.
              </p>
            </section>
          </article>
        </div>
      </main>

      {/* FAQ */}
      <section className="px-3 pb-6 sm:px-5 lg:px-4">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="text-xl font-bold text-[#ff6500] sm:text-2xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-3 space-y-2">
            {faqs.map((faq) => (
              <details
                key={faq}
                className="group overflow-hidden rounded-md bg-[#f1f1f1]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-[10px] font-medium text-gray-700 sm:px-4 sm:text-xs">
                  <span className="flex items-center gap-3">
                    <FaPlus className="text-[9px] text-gray-700 transition-transform group-open:rotate-45" />
                    {faq}
                  </span>

                  <FaChevronRight className="text-[9px] text-gray-600 transition-transform group-open:rotate-90" />
                </summary>

                <div className="px-10 pb-3 text-[10px] leading-5 text-gray-600 sm:text-xs">
                  Contact Digital Growth Partner to discuss your video marketing
                  requirements and get a strategy tailored to your business.
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VideoMarketing;