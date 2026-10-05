import React, { useState } from "react";
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiClock,
  FiSend,
  FiCheckCircle,
  FiLoader,
  FiHome,
  FiArrowRight,
} from "react-icons/fi";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import heroImage from "../assets/img-my/01.png";
import api from "../services/api";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const contactInfo = [
  {
    icon: FiMail,
    title: "Email Us",
    value: "support@digitalgrowthpartner.com",
    href: "mailto:support@digitalgrowthpartner.com",
  },
  {
    icon: FiPhone,
    title: "Call Us",
    value: "+91 928 988 3156",
    href: "tel:+919289883156",
  },
  {
    icon: FiMapPin,
    title: "Visit Us",
    value: "Office- 1299, Gaur City Centre, Greater Noida West 201318",
    href: "https://maps.google.com/?q=Gaur+City+Centre+Greater+Noida",
  },
  {
    icon: FiClock,
    title: "Business Hours",
    value: "Monday – Saturday, 10:00 AM – 7:00 PM",
  },
];

const ContactUs = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) {
      return;
    }

    setLoading(true);
    setError("");

    try {
      await api.post("/contact", formData);

      setSubmitted(true);
      setFormData(initialFormData);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to send your message right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSendAnother = () => {
    setSubmitted(false);
    setError("");
    setFormData(initialFormData);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#111]">
      <Navbar theme="dark" />

      {/* HERO */}
      <section
        className="relative flex min-h-[320px] items-center justify-center bg-cover bg-center sm:min-h-[360px] md:min-h-[420px]"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-[#050817]/70" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 w-full px-5 pt-16 text-center text-white sm:px-6 md:px-10 md:pt-20"
        >
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Contact Us
          </h1>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs sm:mt-5 sm:text-sm md:text-base">
            <FiHome className="text-[#ff7900]" size={16} />

            <span>Home</span>

            <FiArrowRight className="text-[#ff7900]" size={14} />

            <span className="text-[#ff7900]">Contact Us</span>
          </div>
        </motion.div>
      </section>

      <main>
        {/* CONTACT SECTION */}
        <section className="px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-16 lg:px-10 xl:px-16">
          <div className="mx-auto w-full max-w-7xl">
            {/* SECTION HEADING */}
            <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
              <span className="text-sm font-semibold uppercase tracking-[0.15em] text-[#ff7900] sm:text-base">
                Get In Touch
              </span>

              <h2 className="mt-2 text-2xl font-bold leading-tight text-[#111] sm:text-3xl md:text-4xl">
                Let’s Grow Your Business Together
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                Have a project in mind or need help improving your online
                presence? Get in touch with Digital Growth Partner and let’s
                discuss how we can help your business grow.
              </p>
            </div>

            {/* CONTACT + FORM */}
            <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
              {/* CONTACT INFORMATION */}
              <div className="w-full">
                <div className="rounded-2xl bg-[#000329] p-5 text-white shadow-lg sm:p-7 md:p-8 lg:p-9">
                  <h3 className="text-xl font-bold text-[#ff7900] sm:text-2xl">
                    Contact Information
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-300 sm:text-base sm:leading-7">
                    We’re here to answer your questions, understand your
                    requirements, and help you find the right digital marketing
                    solution for your business.
                  </p>

                  <div className="mt-7 space-y-5 sm:mt-8 sm:space-y-6">
                    {contactInfo.map(
                      ({ icon: Icon, title, value, href }) => (
                        <div
                          key={title}
                          className="flex min-w-0 items-start gap-3 sm:gap-4"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ff7900] text-white sm:h-11 sm:w-11">
                            <Icon size={18} className="sm:h-5 sm:w-5" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm font-semibold sm:text-base">
                              {title}
                            </h4>

                            {href ? (
                              <a
                                href={href}
                                target={
                                  href.startsWith("http")
                                    ? "_blank"
                                    : undefined
                                }
                                rel={
                                  href.startsWith("http")
                                    ? "noreferrer"
                                    : undefined
                                }
                                className="mt-1 block break-words text-xs leading-5 text-gray-300 transition hover:text-[#ff7900] sm:text-sm sm:leading-6"
                              >
                                {value}
                              </a>
                            ) : (
                              <p className="mt-1 break-words text-xs leading-5 text-gray-300 sm:text-sm sm:leading-6">
                                {value}
                              </p>
                            )}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* CONTACT FORM */}
              <div className="w-full rounded-2xl border border-gray-100 bg-white p-5 shadow-lg sm:p-7 md:p-8 lg:p-10">
                <h3 className="text-xl font-bold sm:text-2xl">
                  Send Us a Message
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                  Fill out the form below and our team will get back to you as
                  soon as possible.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-xl bg-green-50 p-5 text-center sm:mt-10 sm:p-8">
                    <FiCheckCircle
                      size={50}
                      className="mx-auto text-green-600 sm:h-[55px] sm:w-[55px]"
                    />

                    <h4 className="mt-4 text-xl font-bold text-green-700 sm:text-2xl">
                      Message Sent Successfully!
                    </h4>

                    <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                      Thank you for contacting Digital Growth Partner. Our team
                      will get in touch with you shortly.
                    </p>

                    <button
                      type="button"
                      onClick={handleSendAnother}
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#ff7900] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e96d00] sm:text-base"
                    >
                      Send Another Message
                      <FiSend size={16} />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5 sm:mt-8 sm:space-y-6">
                    {error && (
                      <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 text-red-600">
                        {error}
                      </div>
                    )}

                    {/* NAME + EMAIL */}
                    <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-semibold"
                        >
                          Your Name *
                        </label>

                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                          required
                          maxLength={100}
                          autoComplete="name"
                          className="h-12 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#ff7900] focus:ring-1 focus:ring-[#ff7900] sm:h-[52px] sm:text-base"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-semibold"
                        >
                          Email Address *
                        </label>

                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          required
                          maxLength={150}
                          autoComplete="email"
                          className="h-12 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#ff7900] focus:ring-1 focus:ring-[#ff7900] sm:h-[52px] sm:text-base"
                        />
                      </div>
                    </div>

                    {/* PHONE + SERVICE */}
                    <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-sm font-semibold"
                        >
                          Phone Number
                        </label>

                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter your phone number"
                          maxLength={20}
                          autoComplete="tel"
                          className="h-12 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#ff7900] focus:ring-1 focus:ring-[#ff7900] sm:h-[52px] sm:text-base"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="service"
                          className="mb-2 block text-sm font-semibold"
                        >
                          Interested Service
                        </label>

                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="h-12 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm outline-none transition focus:border-[#ff7900] focus:ring-1 focus:ring-[#ff7900] sm:h-[52px] sm:text-base"
                        >
                          <option value="">Select a service</option>
                          <option value="seo">SEO</option>
                          <option value="local-seo">Local SEO</option>
                          <option value="link-building">
                            Link Building
                          </option>
                          <option value="ppc">PPC (Google Ads)</option>
                          <option value="web-development">
                            Web Design & Development
                          </option>
                          <option value="social-media">
                            Social Media Marketing
                          </option>
                          <option value="content-marketing">
                            Content Marketing
                          </option>
                          <option value="video-marketing">
                            Video Marketing
                          </option>
                          <option value="app-development">
                            App Development
                          </option>
                        </select>
                      </div>
                    </div>

                    {/* MESSAGE */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Your Message *
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project or requirements..."
                        rows={6}
                        required
                        maxLength={3000}
                        className="min-h-[150px] w-full resize-y rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-gray-400 focus:border-[#ff7900] focus:ring-1 focus:ring-[#ff7900] sm:min-h-[175px] sm:text-base"
                      />
                    </div>

                    {/* SUBMIT */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#ff7900] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e96d00] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-7 sm:text-base"
                    >
                      {loading ? (
                        <>
                          <FiLoader size={18} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <FiSend size={18} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* FULL WIDTH MAP */}
            <div className="mt-7 w-full overflow-hidden rounded-2xl shadow-lg sm:mt-10">
              <div className="relative h-[300px] w-full sm:h-[380px] md:h-[450px] lg:h-[520px]">
                <iframe
                  title="Digital Growth Partner Location"
                  src="https://www.google.com/maps?q=Gaur%20City%20Centre%20Greater%20Noida&output=embed"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gray-50 px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-16">
          <div className="mx-auto max-w-5xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.15em] text-[#ff7900] sm:text-base">
              Let’s Talk
            </span>

            <h2 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
              Ready to Take Your Business Online?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
              Whether you need a new website, better search visibility,
              targeted advertising, or a complete digital marketing strategy,
              Digital Growth Partner is ready to help.
            </p>

            <a
              href="tel:+919289883156"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ff7900] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#e96d00] sm:mt-7 sm:w-auto sm:text-base"
            >
              <FiPhone size={18} />
              Talk to Our Team
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactUs;