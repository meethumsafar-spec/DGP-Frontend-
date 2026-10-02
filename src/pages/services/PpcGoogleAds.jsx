import React from "react";
import {
  FaArrowRight,
  FaChevronRight,
  FaEnvelope,
  FaHome,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ppcImage from "../../assets/img-my/03.jpg";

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
  { title: "Influencer Marketing", path: "/services/influencer-marketing" },
];

const PpcGoogleAds = () => {
  const activePath = "/services/ppc-google-ads";

  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#171717]">
      <Navbar theme="dark" />

      {/* HERO */}
      <section
        className="relative flex h-[250px] items-center justify-center bg-cover bg-center pt-14 sm:h-[280px] md:h-[300px]"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-[#05091b]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05091b]/30 via-[#05091b]/50 to-[#05091b]/75" />

        <div className="relative z-10 px-4 text-center">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            PPC (Google Ads)
          </h1>

          <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium sm:text-sm">
            <a
              href="/"
              className="flex items-center gap-2 text-white transition-colors hover:text-[#ff6500]"
            >
              <FaHome className="text-[#ff6500]" size={13} />
              Home
            </a>

            <FaChevronRight className="text-white/50" size={9} />

            <span className="text-[#ff6500]">PPC (Google Ads)</span>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <main className="mx-auto max-w-[1400px] px-3 py-6 sm:px-5 sm:py-8 lg:px-6">
        <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[310px_minmax(0,1fr)]">
          {/* SIDEBAR */}
          <aside className="lg:sticky lg:top-5">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.10)]">
              <div className="px-5 pb-2 pt-5">
                <h2 className="text-lg font-bold text-[#ff6500]">
                  All Services
                </h2>
              </div>

              <div className="px-5 pb-4">
                {services.slice(0, 6).map((service) => {
                  const isActive = service.path === activePath;

                  return (
                    <a
                      key={service.path}
                      href={service.path}
                      className={`flex min-h-[54px] items-center border-b text-sm font-semibold transition-colors last:border-b-0 ${
                        isActive
                          ? "border-[#ff6500] text-[#ff6500]"
                          : "border-gray-100 text-gray-800 hover:border-[#ff6500]/40 hover:text-[#ff6500]"
                      }`}
                    >
                      {service.title}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* CONTACT CARD */}
            <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#45b8f2] to-[#43c7ef] px-7 py-10 text-white shadow-[0_5px_20px_rgba(0,0,0,0.10)]">
              <h3 className="text-2xl font-bold">Contact Us for help</h3>

              <p className="mt-4 text-sm font-medium leading-6 text-white/95">
                Get in touch and let us know how we can help touch as soon as
                possible.
              </p>

              <a
                href="/contact-us"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#ff6500] px-5 py-3 text-xs font-bold text-white shadow-[0_5px_15px_rgba(255,101,0,0.25)] transition-all hover:bg-[#e85b00] hover:shadow-[0_8px_20px_rgba(255,101,0,0.35)]"
              >
                Discover More
                <FaArrowRight size={12} />
              </a>
            </div>
          </aside>

          {/* CONTENT */}
          <article className="min-w-0">
            {/* PPC IMAGE */}
            <div className="mb-5 overflow-hidden">
              <img
                src={ppcImage}
                alt="PPC Google Ads"
                className="h-[300px] w-full object-cover object-bottom sm:h-[390px] md:h-[430px] lg:h-[450px]"
              />
            </div>

            {/* INTRO */}
            <section>
              <p className="text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                Google Ads and PPC advertising provide businesses with a highly
                targeted and measurable means to reach new customers online,
                increase website traffic, and produce leads or sales. It’s one
                of the most popular and effective types of online advertising
                for companies of all sizes and sectors.
              </p>

              <p className="mt-4 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                Our professionals are here to provide you with the best Pay Per
                Click service you’ve ever seen, at an accessible price. If you
                own an internet business, you should use a PPC provider. This
                is an effective technique to improve the conversion rate of
                your company’s website. It can help you achieve achievement one
                click at a time. We aim to discuss and happiness. We hope you
                don’t waste your time and money on inefficient Pay Per Click
                services.
              </p>

              <p className="mt-4 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                Our PPC professionals can help your company flourish. Our
                specialists have experience creating and managing campaigns
                that focus on generating qualified traffic, leads, and
                conversions.
              </p>

              <p className="mt-4 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                We will connect your PPC service with the proper ad messaging,
                keywords, and site experience to increase your sales. We don’t
                simply develop the best Pay Per Click optimization for you; we
                also test and analyze every part of your PPC campaign. We will
                also continue to upgrade your business's PPC setup. We have the
                proper combination of optimization, management, and analytics
                to help you grow your business.
              </p>
            </section>

            {/* GOOGLE ADVERTISEMENT */}
            <section className="mt-7">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Google Advertisement with Digital Growth Partner
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                At Digital Growth Partner, we maintain utmost transparency with
                our clients. We understand how vital it is for you to know how
                the job is progressing. We keep the entire process transparent
                by monitoring our clients’ weekly accounts and delivering
                weekly updates on how the campaigns are progressing.
              </p>

              <p className="mt-4 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                We will notify you of any upgrades to your service. You will
                never have to worry about the status of your campaign.
              </p>
            </section>

            {/* PPC BENEFITS */}
            <section className="mt-7">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Why Choose PPC Advertising?
              </h2>

              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                <li>
                  <strong className="text-gray-900">
                    Highly Targeted Traffic:
                  </strong>{" "}
                  Reach customers based on keywords, location, demographics,
                  interests, and search intent.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Measurable Performance:
                  </strong>{" "}
                  Track clicks, impressions, conversions, cost, and campaign
                  performance through detailed reporting.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Faster Visibility:
                  </strong>{" "}
                  Paid search campaigns can place your business prominently in
                  search results without waiting for organic rankings to
                  develop.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Flexible Budget Control:
                  </strong>{" "}
                  Campaign budgets and bidding strategies can be adjusted based
                  on performance and business objectives.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Conversion Focused:
                  </strong>{" "}
                  Campaigns can be optimized around leads, purchases, calls,
                  enquiries, or other business goals.
                </li>
              </ul>
            </section>

            {/* PROCESS */}
            <section className="mt-7">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Our PPC Management Process
              </h2>

              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                <li>
                  <strong className="text-gray-900">
                    Campaign Research:
                  </strong>{" "}
                  We understand your business, audience, competitors, products,
                  and campaign objectives.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Keyword Research:
                  </strong>{" "}
                  We identify relevant search terms and organize them into
                  focused campaign and ad groups.
                </li>
                <li>
                  <strong className="text-gray-900">Ad Creation:</strong> We
                  create relevant ad messaging designed around user intent and
                  business objectives.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Landing Page Optimization:
                  </strong>{" "}
                  We evaluate the landing experience to improve relevance,
                  usability, and conversion opportunities.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Campaign Management:
                  </strong>{" "}
                  We continuously monitor bids, keywords, search terms,
                  budgets, ads, and campaign performance.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Reporting & Optimization:
                  </strong>{" "}
                  We analyze campaign data and make ongoing improvements based
                  on performance.
                </li>
              </ol>
            </section>

            {/* CTA */}
            <section className="mt-8 rounded-2xl bg-[#05091b] px-5 py-7 text-white sm:px-7">
              <h2 className="text-xl font-bold sm:text-2xl">
                Ready to Grow Your Business with Google Ads?
              </h2>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-white/75 sm:text-base">
                Let Digital Growth Partner help you create, manage, and
                optimize PPC campaigns designed around your business goals.
              </p>

              <a
                href="/contact-us"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#ff6500] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#e85b00]"
              >
                Contact Us
                <FaArrowRight size={12} />
              </a>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PpcGoogleAds;