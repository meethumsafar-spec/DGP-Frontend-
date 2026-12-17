import { FaArrowRight, FaChevronRight, FaHome } from "react-icons/fa";
import { Link, Outlet, useLocation } from "react-router-dom";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

const services = [
  { title: "SEO Service", path: "/services/seo-service" },
  { title: "Local SEO Service", path: "/services/local-seo-service" },
  { title: "Link Building", path: "/services/link-building" },
  { title: "PPC (Google Ads)", path: "/services/ppc-google-ads" },
  {
    title: "Web Design & Development",
    path: "/services/web-design-development",
  },
  {
    title: "Social Media Marketing",
    path: "/services/social-media-marketing",
  },
  { title: "App Development", path: "/services/app-development" },
  { title: "Software Development", path: "/services/software-development" },
  { title: "Email Marketing", path: "/services/email-marketing" },
  { title: "Influencer Marketing", path: "/services/influencer-marketing" },
  { title: "Video Marketing", path: "/services/video-marketing" },
  { title: "Content Marketing", path: "/services/content-marketing" },
  { title: "GEO & AEO Services", path: "/services/geo-aeo-services" },
];

const ServiceLayout = () => {
  const { pathname } = useLocation();
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const currentService = services.find(
    (service) => service.path === currentPath,
  );
  const title = currentService?.title ?? "Services";

  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <Navbar theme="dark" />

      <section
        className="responsive-page-hero relative flex h-[280px] items-center justify-center overflow-hidden bg-cover bg-center md:h-[300px]"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=85)",
        }}
      >
        <div className="absolute inset-0 bg-[#05091b]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05091b]/35 via-[#05091b]/50 to-[#05091b]/75" />
        <div className="relative z-10 px-4 pt-12 text-center">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[52px]">
            {title === "App Development"
              ? "App Development Services"
              : title}
          </h1>
          <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium sm:text-sm">
            <Link
              to="/"
              className="flex items-center gap-2 text-white transition-colors hover:text-[#ff6500]"
            >
              <FaHome className="text-[#ff6500]" size={13} />
              <span>Home</span>
            </Link>
            <FaChevronRight size={12} className="text-white/50" />
            <span className="text-[#ff6500]">{title}</span>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1440px] px-8 py-8 sm:px-6 sm:py-10 lg:px-8 xl:px-10">
        <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="min-w-0 self-start lg:sticky lg:top-5">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_4px_18px_rgba(0,0,0,0.08)]">
              <div className="px-4 pb-2 pt-4">
                <h2 className="text-base font-bold text-[#ff6500] sm:text-lg">
                  All Services
                </h2>
              </div>
              <nav
                aria-label="Services"
                className="grid grid-cols-2 gap-2 px-4 pb-4 lg:block lg:space-y-0"
              >
                {services.map((service) => {
                  const isActive = service.path === currentPath;

                  return (
                    <Link
                      key={service.path}
                      to={service.path}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-[52px] min-w-0 items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors lg:min-h-0 lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-3 lg:text-[13px] ${
                        isActive
                          ? "border-[#ff6500]/30 bg-orange-50 text-[#ff6500] lg:border-[#ff6500] lg:bg-transparent"
                          : "border-gray-200 bg-white text-gray-800 hover:border-[#ff6500]/40 hover:text-[#ff6500] lg:border-gray-100 lg:bg-transparent"
                      }`}
                    >
                      <span className="min-w-0">{service.title}</span>
                      <FaChevronRight
                        size={10}
                        aria-hidden="true"
                        className={`shrink-0 ${isActive ? "text-[#ff6500]" : "text-gray-400"}`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="mt-3 rounded-xl bg-gradient-to-br from-[#43aaf1] to-[#4bd0ef] p-5 text-white shadow-[0_5px_20px_rgba(0,0,0,0.10)] sm:p-6">
              <h3 className="text-lg font-bold sm:text-xl">
                Contact Us for help
              </h3>
              <p className="mt-2 text-[10px] font-medium leading-5 text-white/95 sm:text-[11px]">
                Get in touch and let us know how we can help as soon as
                possible.
              </p>
              <Link
                to="/contact-us"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#ff6500] px-4 py-2.5 text-[9px] font-bold text-white transition-all hover:bg-[#e85b00]"
              >
                Discover More
                <FaArrowRight size={10} />
              </Link>
            </div>
          </aside>

          <div className="min-w-0 space-y-8">
            <Outlet />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ServiceLayout;
