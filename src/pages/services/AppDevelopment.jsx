import React, { useState } from "react";
import {
  FaArrowRight,
  FaChevronDown,
  FaHome,
  FaPlus,
} from "react-icons/fa";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import appDevelopmentImage from "../../assets/img-my/03.jpg";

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

const faqs = [
  {
    question: "How long does it take to develop an app?",
    answer:
      "The development timeline depends on the app's features, complexity, platforms, integrations, and design requirements. A simple application can take a few weeks, while a feature-rich enterprise application may require several months.",
  },
  {
    question: "Can you build apps for both Android and iOS?",
    answer:
      "Yes. We develop applications for both Android and iOS using native and cross-platform technologies based on the project's requirements.",
  },
  {
    question: "Do you provide app maintenance?",
    answer:
      "Yes. We provide ongoing maintenance, updates, performance optimization, security improvements, bug fixes, and feature enhancements after launch.",
  },
  {
    question: "Can you integrate third-party services into the app?",
    answer:
      "Yes. We can integrate payment gateways, maps, analytics, social login, cloud services, APIs, communication services, and other third-party platforms.",
  },
];

const AppDevelopment = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const activePath = "/services/app-development";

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
            App Development Services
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
              App Development Services
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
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
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#ff6500] px-4 py-2.5 text-[9px] font-bold text-white transition-all hover:bg-[#e85b00]"
              >
                Discover More
                <FaArrowRight size={10} />
              </a>
            </div>
          </aside>

          {/* Article */}
          <article className="min-w-0">
            {/* Intro */}
            <section>
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Transform Your Ideas into Powerful, Scalable Apps
              </h2>

              <p className="mt-2 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                In today's digital-first world, mobile and web apps are
                essential for driving customer engagement, streamlining
                operations, and unlocking new revenue streams. At Digital
                Growth Partner, we specialize in building feature-rich,
                high-performance applications—from simple utility tools to
                complex enterprise-grade solutions—tailored for every
                industry.
              </p>

              <p className="mt-3 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                Whether you need an Android app, iOS app, cross-platform
                solution, or a fully custom enterprise platform, we deliver
                apps that are fast, secure, and user-friendly.
              </p>
            </section>

            {/* Image */}
            <div className="my-5 overflow-hidden">
              <img
                src={appDevelopmentImage}
                alt="App development services"
                className="h-[260px] w-full object-cover object-bottom sm:h-[340px] md:h-[400px] lg:h-[430px]"
              />
            </div>

            {/* Why Choose */}
            <section>
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Why Choose Our App Development Services?
              </h2>

              <ul className="mt-3 list-disc space-y-1 pl-5 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                <li>
                  <strong className="text-gray-900">
                    End-to-End Development
                  </strong>{" "}
                  – From concept to launch, we handle every stage.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Custom-Tailored Solutions
                  </strong>{" "}
                  – Apps designed around your business model and target
                  audience.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Scalable Architecture
                  </strong>{" "}
                  – Grow without worrying about performance issues.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Cutting-Edge Technologies
                  </strong>{" "}
                  – We use the latest frameworks, languages, and tools.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Industry-Specific Expertise
                  </strong>{" "}
                  – We've developed apps for e-commerce, healthcare, finance,
                  education, logistics, and more.
                </li>
              </ul>
            </section>

            {/* Development Process */}
            <section className="mt-6">
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Our App Development Process
              </h2>

              <ol className="mt-3 list-decimal space-y-2 pl-5 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                <li>
                  <strong className="text-gray-900">
                    Discovery & Requirement Gathering
                  </strong>
                  <br />
                  We start by understanding your vision, target audience, and
                  key functionalities required.
                </li>

                <li>
                  <strong className="text-gray-900">
                    UI/UX Design
                  </strong>
                  <br />
                  We create intuitive, visually appealing interfaces to
                  maximize user experience.
                </li>

                <li>
                  <strong className="text-gray-900">
                    App Development
                  </strong>
                  <br />
                  We code your app using the most suitable technology stack,
                  ensuring speed, security, and scalability.
                </li>

                <li>
                  <strong className="text-gray-900">
                    Quality Assurance & Testing
                  </strong>
                  <br />
                  Rigorous functional, performance, and security testing before
                  launch.
                </li>

                <li>
                  <strong className="text-gray-900">Deployment</strong>
                  <br />
                  Publishing on Google Play Store, Apple App Store, or
                  deploying to internal enterprise systems.
                </li>

                <li>
                  <strong className="text-gray-900">
                    Post-Launch Support & Maintenance
                  </strong>
                  <br />
                  We offer continuous updates, feature enhancements, and bug
                  fixes.
                </li>
              </ol>
            </section>

            {/* Technologies */}
            <section className="mt-6">
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Technologies & Platforms We Work With
              </h2>

              <div className="mt-3 space-y-3 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                <div>
                  <h3 className="font-bold text-gray-900">Mobile Platforms:</h3>
                  <ul className="list-disc pl-5">
                    <li>Android (Java, Kotlin)</li>
                    <li>iOS (Swift, Objective-C)</li>
                    <li>Cross-Platform (Flutter, React Native, Ionic)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Web Application Frameworks:
                  </h3>
                  <ul className="list-disc pl-5">
                    <li>Angular, React.js, Vue.js</li>
                    <li>Node.js, Django, Laravel</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Backend Technologies:
                  </h3>
                  <ul className="list-disc pl-5">
                    <li>PHP, Python, Java, .NET</li>
                    <li>MySQL, PostgreSQL, MongoDB</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Advanced App Development Capabilities:
                  </h3>
                  <ul className="list-disc pl-5">
                    <li>AI & Machine Learning Integration</li>
                    <li>Augmented Reality (AR) & Virtual Reality (VR)</li>
                    <li>Blockchain & Cryptocurrency Apps</li>
                    <li>IoT (Internet of Things) Applications</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Types of Apps */}
            <section className="mt-6">
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Types of Apps We Build
              </h2>

              <ul className="mt-3 list-disc space-y-1 pl-5 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                <li>
                  <strong className="text-gray-900">Basic Apps</strong> –
                  Informational apps, calculators, appointment booking apps.
                </li>
                <li>
                  <strong className="text-gray-900">Business Apps</strong> –
                  CRM tools, internal management systems, HR solutions.
                </li>
                <li>
                  <strong className="text-gray-900">E-commerce Apps</strong> –
                  Product catalogs, payment gateways, inventory management.
                </li>
                <li>
                  <strong className="text-gray-900">On-Demand Service Apps</strong>{" "}
                  – Food delivery, taxi booking, home services.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Educational Apps
                  </strong>{" "}
                  – E-learning platforms, course management systems, quiz apps.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Healthcare Apps
                  </strong>{" "}
                  – Telemedicine, patient management, fitness tracking.
                </li>
                <li>
                  <strong className="text-gray-900">Finance Apps</strong> –
                  Mobile banking, investment tracking, expense management.
                </li>
                <li>
                  <strong className="text-gray-900">
                    Enterprise Solutions
                  </strong>{" "}
                  – Large-scale, secure, data-driven applications for corporate
                  use.
                </li>
              </ul>
            </section>

            {/* Benefits */}
            <section className="mt-6">
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Benefits of Our App Development Services
              </h2>

              <h3 className="mt-3 text-[11px] font-bold text-gray-900 sm:text-xs">
                Benefit
              </h3>

              <ul className="mt-1 list-disc space-y-1 pl-5 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                <li>Faster Business Operations</li>
                <li>Higher Customer Engagement</li>
                <li>Increased Revenue Channels</li>
                <li>Multi-Device Compatibility</li>
                <li>Long-Term Scalability</li>
              </ul>

              <h3 className="mt-3 text-[11px] font-bold text-gray-900 sm:text-xs">
                Impact on Your Business
              </h3>

              <ul className="mt-1 list-disc space-y-1 pl-5 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                <li>Automate tasks and processes</li>
                <li>Keep users connected with your brand</li>
                <li>Monetize via subscriptions, ads, or in-app purchases</li>
                <li>Reach users on Android, iOS, and web</li>
                <li>Add new features as your business grows</li>
              </ul>
            </section>

            {/* CTA */}
            <section className="mt-6">
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Let's Build Your Next Big App
              </h2>

              <p className="mt-2 text-[11px] leading-5 text-gray-700 sm:text-xs sm:leading-6">
                Whether you're a startup, small business, or enterprise, we'll
                turn your vision into a functional, high-performing application
                that works seamlessly across devices.
              </p>
            </section>
          </article>
        </div>
      </main>

      {/* FAQ */}
      <section className="mx-auto max-w-[1400px] px-3 pb-7 sm:px-5 md:px-6 lg:px-8">
        <h2 className="mb-3 text-xl font-bold text-[#ff6500] sm:text-2xl">
          Frequently Asked Questions
        </h2>

        <div className="space-y-2">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-md bg-[#f1f1f1]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-3 py-2.5 text-left text-[10px] font-semibold text-gray-800 transition-colors hover:text-[#ff6500] sm:px-4 sm:py-3 sm:text-xs"
                  aria-expanded={isOpen}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <FaPlus
                      size={9}
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-45 text-[#ff6500]" : ""
                      }`}
                    />
                    <span>{faq.question}</span>
                  </span>

                  <FaChevronDown
                    size={9}
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#ff6500]" : ""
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
                    <p className="px-9 pb-3 text-[10px] leading-5 text-gray-600 sm:px-11 sm:text-xs">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AppDevelopment;