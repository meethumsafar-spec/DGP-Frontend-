import React from "react";
import {
  FiArrowRight,
  FiChevronRight,
  FiHome,
  FiMapPin,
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

const LocalSeoService = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#171717]">
      <Navbar theme="dark" />

      {/* HERO */}
      <section
        className="relative flex h-[245px] items-center justify-center overflow-hidden bg-cover bg-center sm:h-[270px] md:h-[300px]"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-[#05091b]/70" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#05091b]/25 via-[#05091b]/55 to-[#05091b]/75" />

        <div className="relative z-10 px-4 pt-12 text-center">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Local SEO Service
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
              Local SEO Service
            </span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-[1280px] px-3 py-7 sm:px-5 sm:py-8 lg:px-6">
        <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[255px_minmax(0,1fr)]">
          {/* SIDEBAR */}
          <aside className="lg:sticky lg:top-5">
            {/* SERVICES */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_4px_18px_rgba(0,0,0,0.08)]">
              <div className="px-5 pb-2 pt-5">
                <h2 className="text-base font-bold text-[#ff6500] sm:text-lg">
                  All Services
                </h2>
              </div>

              <div className="px-4 pb-4">
                {services.map((service) => {
                  const isActive =
                    service.path === "/services/local-seo-service";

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
            {/* IMAGE */}
            <div className="relative mb-5 h-[280px] overflow-hidden sm:h-[350px] md:h-[400px]">
              <img
                src={localSeoImage}
                alt="Local SEO service"
                className="h-full w-full object-cover object-bottom"
              />
            </div>

            {/* WHAT IS LOCAL SEO */}
            <section>
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                What is Local SEO?
              </h2>

              <p className="mt-3 text-[11px] leading-[1.8] text-gray-600 sm:text-[13px]">
                Local SEO is a sort of search engine optimization that helps
                your organization rank higher in local searches on websites
                such as Google. Local SEO services may help any organization
                with a physical location. This means that Local SEO is
                critical for producing clients whether you own a physical
                brick-and-mortar firm, such as an auto shop in Delhi or a
                furniture store in Noida.
              </p>

              <p className="mt-3 text-[11px] leading-[1.8] text-gray-600 sm:text-[13px]">
                When you're a small business owner, you may believe that
                investing time and money in your Google profile is pointless
                when competing with Walmart and Amazon. That may be true for
                the large organic rankings, but the situation is different when
                it comes to local prominence.
              </p>
            </section>

            {/* NEAR SEARCHES */}
            <section className="mt-6">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Increase your “Near” searches
              </h2>

              <p className="mt-3 text-[11px] leading-[1.8] text-gray-600 sm:text-[13px]">
                With the increase in ‘near me’ searches, your small business is
                losing out on a huge market. So, how do you get discovered by
                locals? It is now time to put this plan into action by
                employing a Local SEO business. Local businesses are
                appreciated and vital to both Google and the broader public.
                In that situation, Google uses a number of local ranking
                indicators to decide whether your company is geographically
                relevant to a user searching for “near me.”
              </p>

              <p className="mt-3 text-[11px] leading-[1.8] text-gray-600 sm:text-[13px]">
                That means you won't have to fight with massive corporations to
                get your local business in front of local customers.
              </p>
            </section>

            {/* HOW LOCAL SEO WORKS */}
            <section className="mt-6">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                How does local SEO work?
              </h2>

              <p className="mt-3 text-[11px] leading-[1.8] text-gray-600 sm:text-[13px]">
                While general SEO focuses on attaining high ranks in
                niche-specific queries, local SEO agencies consider the
                geographic location. Local SEO, like regular SEO, is a
                collection of actions and tactics designed to increase the
                visibility on Google and other search engines when people
                search near your physical location.
              </p>

              <p className="mt-3 text-[11px] leading-[1.8] text-gray-600 sm:text-[13px]">
                So, rather of competing with the major names in your sector,
                you'll want to stand out in your community. Backlinking to local
                pages and using location-specific keywords will help you gain
                visibility in a more relevant area, which is what Local SEO
                Services India provides.
              </p>

              <p className="mt-3 text-[11px] leading-[1.8] text-gray-600 sm:text-[13px]">
                As a result, when neighbors look for your product or service,
                your ranking position improves.
              </p>

              <p className="mt-3 text-[11px] leading-[1.8] text-gray-600 sm:text-[13px]">
                However, ranking in local searches is not always easy. You'll
                need Local SEO Services that concentrate on what your target
                audience is looking for, which keywords appear to be the best
                fit for your website, and how your competitors outrank you.
              </p>
            </section>

            {/* BENEFITS */}
            <section className="mt-6">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Benefits of Local SEO
              </h2>

              <p className="mt-3 text-[11px] leading-[1.8] text-gray-600 sm:text-[13px]">
                By focusing on local SEO services, you may escape the big pond
                and enter a more manageable pool. The benefits of this strategy
                are obvious, as most small businesses rely on local customers
                to grow. If you've been wondering whether or not to use local
                SEO, here are some convincing reasons to do so:
              </p>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-gray-50 p-4">
                  <h3 className="text-sm font-bold text-[#222]">
                    Citation Building
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.7] text-gray-600 sm:text-xs">
                    Citation building is an example of local SEO activity that
                    helps to increase online visibility.
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <h3 className="text-sm font-bold text-[#222]">
                    Increased Local Visibility
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.7] text-gray-600 sm:text-xs">
                    Local visibility leads to increased traffic, service
                    clients, and money. When you optimize your website for
                    local search, you will receive more focused traffic as well
                    as traffic for relevant search terms.
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <h3 className="text-sm font-bold text-[#222]">
                    Google Maps Visibility
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.7] text-gray-600 sm:text-xs">
                    Optimizing Google My Business can increase Google Maps
                    visibility and help customers discover your business more
                    easily.
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-[1.8] text-gray-600 sm:text-[13px]">
                Local SEO is a tried-and-true method for promoting your local
                business and attracting the proper customers. At Digital Growth
                Partner, we understand the importance of local SEO for business
                success and have been helping businesses realize their full
                digital marketing potential. Contact us if you need economical
                Local SEO services.
              </p>
            </section>

            {/* CTA */}
            <section className="mt-7 rounded-2xl bg-[#05091b] px-5 py-6 sm:px-7">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#ff6500]">
                    Local Growth
                  </p>

                  <h2 className="mt-1 text-lg font-bold text-white sm:text-xl">
                    Want more customers near you?
                  </h2>

                  <p className="mt-1 text-[11px] leading-5 text-white/65 sm:text-xs">
                    Let's improve your local visibility and help customers find
                    your business.
                  </p>
                </div>

                <a
                  href="/contact-us"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff6500] px-5 py-2.5 text-[10px] font-bold text-white transition-all hover:bg-[#e85b00]"
                >
                  Contact Us
                  <FiArrowRight size={14} />
                </a>
              </div>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LocalSeoService;