import React from "react";
import { FaArrowRight, FaHome, FaPlus } from "react-icons/fa";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import webDesignImage from "../../assets/img-my/05.jpg";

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
];

const WebDesignDevelopment = () => {
  const activePath = "/services/web-design-development";

  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#171717]">
      <Navbar theme="dark" />

      {/* Hero */}
      <section
        className="relative flex h-[280px] items-center justify-center bg-cover bg-center md:h-[300px]"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-[#05091b]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05091b]/35 via-[#05091b]/50 to-[#05091b]/75" />

        <div className="relative z-10 px-4 pt-12 text-center">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[52px]">
            Web Design & Development Service
          </h1>

          <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium sm:text-sm">
            <a
              href="/"
              className="flex items-center gap-2 text-white transition-colors hover:text-[#ff6500]"
            >
              <FaHome className="text-[#ff6500]" size={13} />
              <span>Home</span>
            </a>

            <span className="text-white/50">|</span>

            <span className="text-[#ff6500]">
              Web Design & Development Service
            </span>
          </div>
        </div>
      </section>

      {/* Main */}
      <main className="mx-auto max-w-[1400px] px-3 py-7 sm:px-5 md:px-6 lg:px-8">
        <div className="grid items-start gap-5 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-5">
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0_4px_18px_rgba(0,0,0,0.10)]">
              <div className="px-4 pb-2 pt-4">
                <h2 className="text-base font-bold text-[#ff6500] sm:text-lg">
                  All Services
                </h2>
              </div>

              <div className="px-4 pb-3">
                {services.map((service) => {
                  const isActive = service.path === activePath;

                  return (
                    <a
                      key={service.path}
                      href={service.path}
                      className={`block border-b py-3 text-[10px] font-semibold transition-colors sm:text-[11px] ${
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

            {/* Contact Card */}
            <div className="mt-3 rounded-xl bg-gradient-to-br from-[#43aaf1] to-[#4bd0ef] p-5 text-white shadow-[0_5px_20px_rgba(0,0,0,0.10)] sm:p-6">
              <h3 className="text-lg font-bold sm:text-xl">
                Contact Us for help
              </h3>

              <p className="mt-2 text-[10px] font-medium leading-5 text-white/95 sm:text-[11px]">
                Get in touch and let us know how we can help touch as soon as
                possible.
              </p>

              <a
                href="/contact-us"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#ff6500] px-4 py-2.5 text-[9px] font-bold text-white shadow-sm transition-all hover:bg-[#e85b00] hover:shadow-md"
              >
                Discover More
                <FaArrowRight size={10} />
              </a>
            </div>
          </aside>

          {/* Content */}
          <article className="min-w-0">
            {/* Main Image */}
            <div className="mb-5 overflow-hidden">
              <img
                src={webDesignImage}
                alt="Web design and development service"
                className="h-[260px] w-full object-cover object-bottom sm:h-[340px] md:h-[400px] lg:h-[430px]"
              />
            </div>

            {/* Why Website */}
            <section>
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Why does a business require a website?
              </h2>

              <p className="mt-2 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                The planet and its people are moving toward a new world known
                as the “Online planet”. Business domains are being traced to
                online platforms, which are establishing a connection between
                potential customers and the services provided by your company.
                Even if your firm operates offline and generates significant
                cash, having a website will earn you brownie points.
              </p>

              <p className="mt-3 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                A website on the internet displays the services, products,
                amenities, and support available; the process improves and
                credibility your organization in terms of visibility. Help and
                services are available on the site at all times, ensuring the
                stability of your business. This increases ROI and relieves the
                owner of the need to channel the company on a regular basis. To
                get started with an honestly made website, get solid web
                development services from top marketing service provider{" "}
                <span className="text-[#ff6500]">
                  DIGITAL GROWTH PARTNER
                </span>
                .
              </p>
            </section>

            {/* Why Choose Us */}
            <section className="mt-6">
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Why Choose Us?
              </h2>

              <p className="mt-2 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                We, the team from the highly coveted IT business Digital Growth
                Partners Technologies, are continuously striving to fulfill our
                primary goals in the most effective and user-friendly manner
                possible. As one of India’s third world's fastest growing IT
                companies, our team possesses the skills, experience, and
                resources to achieve amazing results.
              </p>

              <p className="mt-3 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                Digital Growth Partners firm specializes in creating effective
                virtual branding and W3C-compliant websites that are accessible
                to all devices. We offer the best Web Development Services and
                have been helping our clients achieve the most satisfied results
                for their digital needs, allowing their business to expand.
              </p>
            </section>

            {/* Developers */}
            <section className="mt-6">
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Digital Growth Partner Developers
              </h2>

              <p className="mt-2 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                We have a dedicated team of web developers who have extensive
                experience showcasing your company’s full range of services and
                goods. They follow the newest trends in tools, frameworks, and
                algorithms. We provide web development services that are
                well-timed and simply accessible on numerous devices, whether
                the site is for a local business or an e-commerce one.
              </p>
            </section>

            {/* Innovation */}
            <section className="mt-6">
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Innovation
              </h2>

              <p className="mt-2 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                New inventions can greatly benefit a business, such as having a
                team of experts dedicated to providing excellent Web Development
                services. We understand your business, listen to your ideas,
                and work to achieve your objectives and vision. We are
                experienced in building your website with innovative ideas and
                concepts that appear authentic.
              </p>
            </section>

            {/* Easy and User Friendly */}
            <section className="mt-6">
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Easy and User friendly
              </h2>

              <p className="mt-2 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                We are devoted to creating a user-friendly website since users
                should find it simple to use. We aid users in finding your
                website and receiving their user experience. As a Web
                Development firm, we take into account all aspects of
                marketing, such as navigation, interlinking, and website
                structure.
              </p>
            </section>

            {/* Development Process */}
            <section className="mt-6">
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Web Development Process
              </h2>

              <p className="mt-2 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                Digital Growth Partner provides whole stack web development
                services. It is a lengthy process that combines the client's
                vision, market, and industry practices to achieve the greatest
                results for your business. We collect all of your information
                and then design a web solution that is tailored to your
                company’s needs in order to grow.
              </p>
            </section>

            {/* Full Stack Process */}
            <section className="mt-6">
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Our full-stack Web Development Process:
              </h2>

              <ol className="mt-3 list-decimal space-y-2 pl-5 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                <li>
                  <strong className="text-gray-900">
                    Client Requirements:
                  </strong>{" "}
                  Initially, we collect information about the customer's
                  business requirements and expectations, which allows us to
                  identify what the client wants from the website. We must
                  strike a balance between requirements and pragmatism. It is
                  also vital to prioritize the business before submitting a
                  final development proposal.
                </li>

                <li>
                  <strong className="text-gray-900">
                    Customized plans to achieve objectives:
                  </strong>{" "}
                  We develop an execution strategy based on the client,
                  business facts, and vision. We provide the right tools,
                  templates, and features to help achieve the desired results.
                </li>

                <li>
                  <strong className="text-gray-900">
                    The client’s approval of the design:
                  </strong>{" "}
                  After completing the concept, we proceed to a modern website
                  that will attract more clients and customers. We focus on
                  improving user experience and reducing bounce rates.
                </li>

                <li>
                  <strong className="text-gray-900">
                    Web design and development:
                  </strong>{" "}
                  After gaining customer approval for the design, we begin
                  designing and creating the website. We select the finest
                  programming language and algorithm to meet the requirements.
                  Meanwhile, we have a fantastic communication system with our
                  clients while developing the website.
                </li>

                <li>
                  <strong className="text-gray-900">
                    Export testing:
                  </strong>{" "}
                  While developing the entire website under professional
                  supervision, we ensure that specialists evaluate it for
                  bottom-line satisfaction. Our experts at Digital Growth
                  Partner ensure that a genuine website is designed that
                  generates the best potential revenue.
                </li>

                <li>
                  <strong className="text-gray-900">
                    Website Live:
                  </strong>{" "}
                  We build the website and make it available to all people on
                  the internet. We are committed to providing excellent hosting
                  services at SKS TECH SOLUTION since website visitors should
                  never experience latency when browsing the website.
                </li>
              </ol>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default WebDesignDevelopment;