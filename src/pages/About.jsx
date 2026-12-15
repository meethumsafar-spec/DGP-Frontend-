import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const heroImage =
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=85";

const aboutImage =
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85";

const values = [
  "Expertise in Digital Marketing Solutions",
  "To be a trusted partner",
  "Grow alongside the client’s business growth.",
  "Accept full responsibility for the growth of your firm. [We take responsibility and get things done.]",
  "Think broadly and keep an open mind.",
  "Maintain positivity. Yes, we can!",
  "Keep learning and believing in practice.",
];

const About = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#151515]">
      <Navbar theme="dark" />

      {/* HERO */}
      <section
        className="responsive-page-hero relative flex h-[300px] items-center justify-center bg-cover bg-center pt-20 sm:h-[320px] md:h-[340px] lg:h-[360px]"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-[#05091b]/65" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#05091b]/30 via-[#05091b]/45 to-[#05091b]/65" />

        <div className="relative z-10 px-5 text-center">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            About Us
          </h1>

          <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium sm:text-sm">
            <a
              href="/"
              className="flex items-center gap-2 text-white transition-colors hover:text-[#ff6500]"
            >
              <span className="text-base text-[#ff6500]">⌂</span>
              Home
            </a>

            <span className="text-white/50">|</span>

            <span className="text-[#ff6500]">About Us</span>
          </div>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="bg-white py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            {/* CONTENT */}
            <div>
              <div className="mb-5">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ff6500]">
                  <span className="h-[2px] w-6 bg-[#ff6500]" />
                  Who We Are
                </span>

                <h2 className="mt-2 text-2xl font-black leading-tight text-[#080b24] sm:text-3xl md:text-4xl">
                  Digital Growth Partner
                </h2>
              </div>

              <div className="space-y-4 text-sm leading-6 text-gray-600 sm:text-[15px]">
                <p>
                  Digital Growth Partners is a creative and results-driven web
                  development and digital marketing company that provides
                  digital solutions to modern business demands. Our services
                  are available globally.
                </p>

                <p>
                  Our clients trust us to be the driving force behind our
                  success, and we owe them our growth. When we take on a
                  project, we ensure that we provide solutions in all areas,
                  from ideation to agile development, audience growth model,
                  and market analysis to implementation.
                </p>

                <p>
                  We have over{" "}
                  <strong className="text-[#080b24]">9 years</strong> of
                  expertise providing website marketing, internet
                  advertisement and development services. Have a highly skilled
                  and experienced crew.
                </p>

                <p>
                  <span className="font-semibold text-[#ff3f81]">
                    Digital Growth Partners
                  </span>{" "}
                  has a dedicated team of 60-person experts. We have
                  successfully completed more than{" "}
                  <strong className="text-[#080b24]">1400 projects</strong> to
                  date.
                </p>

                <p>
                  We have vast expertise working with e-commerce, healthcare,
                  manufacturing, the service industry, and B2B organizations.
                </p>
              </div>
            </div>

            {/* IMAGE */}
            <div>
              <div className="group relative overflow-hidden rounded-xl">
                <img
                  src={aboutImage}
                  alt="Digital Growth Partner team working together"
                  className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[340px] md:h-[400px] lg:h-[440px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080b24]/30 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="bg-[#f7f7f8] py-8 sm:py-9 lg:py-10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[1200px]">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff6500]">
              Our Mission
            </span>

            <h2 className="mt-2 text-2xl font-black text-[#080b24] sm:text-3xl">
              Building Digital Success Together
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-600 sm:text-[15px] sm:leading-7">
              Provide excellent digital solutions and help all of our clients
              expand their internet businesses. Our mission is to become the
              global leader in IT services. Building on our technology,
              competencies, and consumer interests while adding value for our
              company and customers. We’ll accomplish this by focusing on the
              junction between our clients’ evolving needs and the rapid
              acceleration of business and technology innovation.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-white py-8 sm:py-9 lg:py-10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-7 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12">
            {/* HEADING */}
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff6500]">
                Our Values
              </span>

              <h2 className="mt-2 text-2xl font-black leading-tight text-[#080b24] sm:text-3xl">
                What Drives Us
              </h2>

              <p className="mt-3 max-w-md text-sm leading-6 text-gray-600">
                Our values guide the way we work, collaborate with clients and
                build long-term digital growth.
              </p>
            </div>

            {/* VALUES */}
            <div className="grid gap-2 sm:grid-cols-2">
              {values.map((value, index) => (
                <div
                  key={value}
                  className="group flex items-start gap-3 rounded-lg border border-gray-100 bg-gray-50 p-3.5 transition-all duration-300 hover:border-[#ff6500]/20 hover:bg-white hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ff6500]/10 text-[11px] font-bold text-[#ff6500] transition-colors group-hover:bg-[#ff6500] group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="text-xs font-medium leading-5 text-gray-700 sm:text-sm">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="relative overflow-hidden bg-[#080b24] py-9 text-white sm:py-10 lg:py-12">
        <div className="pointer-events-none absolute -left-40 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#ff6500]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff6500]">
              Our Vision
            </span>

            <h2 className="mt-2 text-2xl font-black sm:text-3xl md:text-4xl">
              Creating the Future of Digital Growth
            </h2>

            <p className="mt-4 text-sm leading-6 text-white/70 sm:text-[15px] sm:leading-7">
              We are innovators in the industry that want to employ
              cutting-edge technologies and authentic ways to improve your
              internet presence and establish reputation. As a reputable
              digital marketing company, we provide site design, web
              development, and growth-driven marketing solutions to help our
              clients achieve their goals.
            </p>

            <p className="mt-3 text-sm leading-6 text-white/70 sm:text-[15px] sm:leading-7">
              We wish to win your trust by reaching business objectives while
              providing premium, approachable, and high-tech web solutions.
            </p>

            <a
              href="/contact-us"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#ff6500] px-6 py-3 text-xs font-bold text-white shadow-[0_8px_25px_rgba(255,101,0,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e85b00]"
            >
              Let's Grow Together
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
