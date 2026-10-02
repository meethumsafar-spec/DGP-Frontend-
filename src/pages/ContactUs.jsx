import React, { useState } from "react";
import { Mail, MapPin, Phone, Clock, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import heroImage from "../assets/img-my/01.png";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      value: "support@digitalgrowthpartner.com",
      href: "mailto:support@digitalgrowthpartner.com",
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 928 988 3156",
      href: "tel:+919289883156",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      value: "Office- 1299, Gaur City Centre, Greater Noida West 201318",
      href: "https://maps.google.com/?q=Gaur+City+Centre+Greater+Noida",
    },
    {
      icon: Clock,
      title: "Business Hours",
      value: "Monday – Saturday, 10:00 AM – 7:00 PM",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#111]">
      <Navbar dark />

      <section
        className="relative flex min-h-[380px] items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-[#050817]/70" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 px-5 pt-20 text-center text-white"
        >
          <h1 className="text-4xl font-bold md:text-6xl">Contact Us</h1>

          <div className="mt-5 flex items-center justify-center gap-2 text-sm md:text-base">
            <span className="text-[#ff7a00]">⌂</span>
            <span>Home</span>
            <span className="text-[#ff7a00]">|</span>
            <span className="text-[#ff7a00]">Contact Us</span>
          </div>
        </motion.div>
      </section>

      <main>
        <section className="px-5 py-16 md:px-10 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="font-semibold uppercase tracking-wider text-[#ff7900]">
                Get In Touch
              </span>

              <h2 className="mt-2 text-3xl font-bold text-[#111] md:text-4xl">
                Let’s Grow Your Business Together
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Have a project in mind or need help improving your online
                presence? Get in touch with Digital Growth Partner and let’s
                discuss how we can help your business grow.
              </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <div className="rounded-2xl bg-[#000329] p-7 text-white shadow-lg md:p-9">
                  <h3 className="text-2xl font-bold text-[#ff7900]">
                    Contact Information
                  </h3>

                  <p className="mt-3 leading-7 text-gray-300">
                    We’re here to answer your questions, understand your
                    requirements, and help you find the right digital marketing
                    solution for your business.
                  </p>

                  <div className="mt-8 space-y-6">
                    {contactInfo.map(({ icon: Icon, title, value, href }) => (
                      <div key={title} className="flex gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ff7900] text-white">
                          <Icon size={20} />
                        </div>

                        <div>
                          <h4 className="font-semibold">{title}</h4>

                          {href ? (
                            <a
                              href={href}
                              target={href.startsWith("http") ? "_blank" : undefined}
                              rel={href.startsWith("http") ? "noreferrer" : undefined}
                              className="mt-1 block text-sm leading-6 text-gray-300 transition hover:text-[#ff7900]"
                            >
                              {value}
                            </a>
                          ) : (
                            <p className="mt-1 text-sm leading-6 text-gray-300">
                              {value}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 overflow-hidden rounded-2xl shadow-md">
                  <iframe
                    title="Digital Growth Partner Location"
                    src="https://www.google.com/maps?q=Gaur%20City%20Centre%20Greater%20Noida&output=embed"
                    className="h-[280px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-7 shadow-lg md:p-10">
                <h3 className="text-2xl font-bold">Send Us a Message</h3>

                <p className="mt-2 text-gray-600">
                  Fill out the form below and our team will get back to you as
                  soon as possible.
                </p>

                {submitted ? (
                  <div className="mt-10 rounded-xl bg-green-50 p-8 text-center">
                    <CheckCircle2
                      size={55}
                      className="mx-auto text-green-600"
                    />

                    <h4 className="mt-4 text-2xl font-bold text-green-700">
                      Message Sent Successfully!
                    </h4>

                    <p className="mt-2 text-gray-600">
                      Thank you for contacting Digital Growth Partner. Our team
                      will get in touch with you shortly.
                    </p>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-full bg-[#ff7900] px-6 py-3 font-semibold text-white transition hover:bg-[#e96d00]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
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
                          className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-[#ff7900] focus:ring-1 focus:ring-[#ff7900]"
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
                          className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-[#ff7900] focus:ring-1 focus:ring-[#ff7900]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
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
                          className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-[#ff7900] focus:ring-1 focus:ring-[#ff7900]"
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
                          className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-[#ff7900] focus:ring-1 focus:ring-[#ff7900]"
                        >
                          <option value="">Select a service</option>
                          <option value="seo">SEO</option>
                          <option value="local-seo">Local SEO</option>
                          <option value="link-building">Link Building</option>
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
                        rows={7}
                        required
                        className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-[#ff7900] focus:ring-1 focus:ring-[#ff7900]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#ff7900] px-7 py-3.5 font-semibold text-white transition hover:bg-[#e96d00] hover:shadow-lg"
                    >
                      Send Message
                      <Send size={18} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 px-5 py-16 md:px-10">
          <div className="mx-auto max-w-5xl text-center">
            <span className="font-semibold uppercase tracking-wider text-[#ff7900]">
              Let’s Talk
            </span>

            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              Ready to Take Your Business Online?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Whether you need a new website, better search visibility,
              targeted advertising, or a complete digital marketing strategy,
              Digital Growth Partner is ready to help.
            </p>

            <a
              href="tel:+919289883156"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#ff7900] px-7 py-3.5 font-semibold text-white transition hover:bg-[#e96d00]"
            >
              <Phone size={18} />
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