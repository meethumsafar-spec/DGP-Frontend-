import React from "react";
import {
  FaArrowRight,
  FaChevronRight,
  FaHome,
} from "react-icons/fa";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import socialMediaImage from "../../assets/img-my/04.jpg";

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

const SocialMediaMarketing = () => {
  const activePath = "/services/social-media-marketing";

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
            Social Media Marketing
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

            <span className="text-[#ff6500]">
              Social Media Marketing
            </span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-[1400px] px-3 py-6 sm:px-5 sm:py-8 lg:px-6">
        <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[310px_minmax(0,1fr)]">
          {/* SIDEBAR */}
          <aside className="lg:sticky lg:top-5">
            {/* SERVICES */}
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
            {/* IMAGE */}
            <div className="mb-5 overflow-hidden">
              <img
                src={socialMediaImage}
                alt="Social Media Marketing"
                className="h-[300px] w-full object-cover object-bottom sm:h-[390px] md:h-[430px] lg:h-[450px]"
              />
            </div>

            {/* WHAT ARE SMO SERVICES */}
            <section>
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                What are the SMO services
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                Social media optimization is the process of optimizing your
                social media profiles and content to boost visibility,
                interaction, and brand awareness across social media platforms.
                SMO services often include a variety of activities designed to
                increase your visibility and effect on social media channels.
              </p>

              <p className="mt-4 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                SMO services attempt to improve your visibility and influence
                on social media platforms, resulting in increased brand
                awareness, engagement, and, eventually, business success.
                Businesses that effectively use social media may build consumer
                relationships, increase brand loyalty, and drive conversions.
              </p>
            </section>

            {/* WHY SMO */}
            <section className="mt-7">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                Why Are SMO Important?
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                SMO is critical for improving brand awareness, driving
                engagement, increasing website traffic, and collecting
                important insights into your intended audience. Optimizing your
                social media presence and using the power of social media
                platforms allows you to effectively engage with your audience,
                grow your brand, and achieve your marketing goals.
              </p>

              <div className="mt-4 space-y-4 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                <p>
                  <strong className="text-gray-900">
                    Increased Brand Visibility:
                  </strong>{" "}
                  Social media platforms have billions of active users globally,
                  making them effective means for improving brand visibility and
                  reaching a wider audience. Optimizing your social media
                  profiles and content increases your chances of getting noticed
                  by potential clients.
                </p>

                <p>
                  <strong className="text-gray-900">
                    Enhanced Brand Awareness:
                  </strong>{" "}
                  SMO promotes your brand, products, and services among social
                  media users. By publishing useful material on a regular basis
                  and connecting with your audience, you can build a strong
                  social media presence and keep your business top of mind.
                </p>

                <p>
                  <strong className="text-gray-900">
                    Improved Engagement:
                  </strong>{" "}
                  SMO increases interaction and engagement with your audience,
                  resulting in increased involvement, likes, comments, shares,
                  and mentions. Engaging with your fans increases trust,
                  deepens relationships, and promotes brand loyalty.
                </p>

                <p>
                  <strong className="text-gray-900">
                    Drive Traffic to Your Website:
                  </strong>{" "}
                  Social networking channels can be effective providers of
                  referral traffic to your website. By providing links to your
                  website's content, blog articles, or product pages on social
                  media, you can enhance targeted traffic and conversions.
                </p>

                <p>
                  <strong className="text-gray-900">SEO Benefits:</strong>{" "}
                  Social signals such as likes, shares, and comments can have an
                  indirect impact on your website's SEO rankings. When your
                  material is shared and engaged with on social media, it can
                  help to boost its exposure and authority in search engine
                  results pages (SERPs).
                </p>

                <p>
                  <strong className="text-gray-900">
                    Customer Insights:
                  </strong>{" "}
                  Social media platforms provide significant information about
                  client behavior, preferences, and trends. Monitoring social
                  media conversations, assessing audience demographics, and
                  tracking engagement metrics can provide significant insights
                  for your marketing strategy and decision-making processes.
                </p>

                <p>
                  <strong className="text-gray-900">
                    Competitive Advantage:
                  </strong>{" "}
                  In today's digital landscape, a strong social media presence
                  can provide you with a competitive advantage. You may
                  differentiate your company from competitors and stand out in
                  the industry by using social media platforms efficiently and
                  communicating with your audience.
                </p>

                <p>
                  <strong className="text-gray-900">
                    Cost-Effective Marketing:
                  </strong>{" "}
                  When compared to traditional advertising channels, social
                  media marketing is generally less expensive and provides a
                  higher return on investment. Social media platforms provide
                  businesses of all sizes efficient and measurable marketing
                  solutions, including targeted advertising alternatives and the
                  opportunity to contact specific audience segments.
                </p>
              </div>
            </section>

            {/* DIGITAL GROWTH PARTNER */}
            <section className="mt-7">
              <h2 className="text-xl font-bold text-[#171717] sm:text-2xl">
                SMO with Digital Growth Partner
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                Facebook advertising services are among the most effective
                digital marketing strategies accessible. The platform is
                designed to collect data on its users, allowing you to precisely
                target advertisements to the right buyers. You don’t want to
                pass up an opportunity to connect with clients in your target
                market because Facebook has over 1.5 billion active users.
              </p>

              <p className="mt-4 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                Our team of professionals can help you with your campaign. Our
                Facebook marketing services are well-versed in what is required
                to run a successful Facebook campaign. Using our services will
                help you gain followers and increase brand visibility. If you
                employ our social media services, you will be able to maximize
                the effectiveness of your Facebook advertising campaign.
              </p>
            </section>

            {/* CTA */}
            <section className="mt-8 rounded-2xl bg-[#05091b] px-5 py-7 text-white sm:px-7">
              <h2 className="text-xl font-bold sm:text-2xl">
                Grow Your Brand on Social Media
              </h2>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-white/75 sm:text-base">
                Build a stronger social presence, connect with your audience,
                and turn social engagement into meaningful business results.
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

export default SocialMediaMarketing;