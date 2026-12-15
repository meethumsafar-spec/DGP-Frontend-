import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SITE_ORIGIN = "https://digitalgrowthpartner.com";
const SITE_NAME = "Digital Growth Partner";
const DEFAULT_IMAGE = `${SITE_ORIGIN}/logo.png`;

const PAGE_SEO = {
  "/": {
    title: "Digital Marketing & Web Development Agency | Digital Growth Partner",
    description:
      "Grow your business with SEO, Google Ads, social media marketing, GEO/AEO, and web development from Digital Growth Partner in Noida, India.",
    keywords: ["digital marketing agency", "SEO services", "web development", "Google Ads", "social media marketing", "GEO", "AEO", "Noida"],
    breadcrumbs: [{ label: "Home", path: "/" }],
  },
  "/about-us": {
    title: "About Our Digital Marketing Team | Digital Growth Partner",
    description:
      "Meet Digital Growth Partner, a Noida-based digital marketing and development team helping businesses grow through strategy, creativity, and measurable results.",
    keywords: ["about Digital Growth Partner", "digital marketing team", "digital agency Noida", "web development company"],
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "About Us", path: "/about-us" }],
    schemaType: "AboutPage",
  },
  "/services/seo-service": {
    title: "SEO Services in India | Digital Growth Partner",
    description:
      "Improve organic visibility, qualified traffic, and leads with technical SEO, content optimization, and link building tailored to your business.",
    keywords: ["SEO services", "SEO company India", "SEO agency Noida", "technical SEO", "organic search optimization"],
    serviceName: "Search Engine Optimization Services",
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: "SEO Services", path: "/services/seo-service" }],
  },
  "/services/local-seo-service": {
    title: "Local SEO Services | Digital Growth Partner",
    description:
      "Help nearby customers find your business with local SEO, Google Business Profile optimization, local listings, and location-focused content.",
    keywords: ["local SEO services", "local SEO agency", "Google Business Profile optimization", "local search marketing"],
    serviceName: "Local SEO Services",
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: "Local SEO", path: "/services/local-seo-service" }],
  },
  "/services/link-building": {
    title: "Link Building Services | Digital Growth Partner",
    description:
      "Build relevant, high-quality backlinks with a thoughtful link-building strategy designed to strengthen authority and support organic rankings.",
    keywords: ["link building services", "SEO link building", "backlink strategy", "white hat link building"],
    serviceName: "Link Building Services",
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: "Link Building", path: "/services/link-building" }],
  },
  "/services/ppc-google-ads": {
    title: "Google Ads & PPC Management | Digital Growth Partner",
    description:
      "Reach high-intent customers with Google Ads strategy, campaign management, conversion tracking, and ongoing PPC optimization.",
    keywords: ["Google Ads management", "PPC agency", "PPC services", "paid search advertising", "Google Ads Noida"],
    serviceName: "Google Ads and PPC Management",
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: "Google Ads & PPC", path: "/services/ppc-google-ads" }],
  },
  "/services/social-media-marketing": {
    title: "Social Media Marketing Services | Digital Growth Partner",
    description:
      "Grow your brand and connect with customers through social media strategy, content creation, community management, and paid campaigns.",
    keywords: ["social media marketing", "social media agency", "social media management", "paid social campaigns"],
    serviceName: "Social Media Marketing Services",
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: "Social Media Marketing", path: "/services/social-media-marketing" }],
  },
  "/services/web-design-development": {
    title: "Web Design & Development Services | Digital Growth Partner",
    description:
      "Plan and build responsive business websites with thoughtful design, clear user journeys, and dependable front-end and back-end development.",
    keywords: ["web design services", "web development company", "website development", "responsive web design", "web agency Noida"],
    serviceName: "Web Design and Development",
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: "Web Design & Development", path: "/services/web-design-development" }],
  },
  "/services/app-development": {
    title: "Mobile App Development Services | Digital Growth Partner",
    description:
      "Create useful mobile applications with product planning, user-focused design, and Android, iOS, and cross-platform development.",
    keywords: ["app development services", "mobile app development", "Android app development", "iOS app development"],
    serviceName: "Mobile App Development",
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: "App Development", path: "/services/app-development" }],
  },
  "/services/video-marketing": {
    title: "Video Marketing Services | Digital Growth Partner",
    description:
      "Tell your brand story with video marketing, campaign planning, creative production, and editing made for digital audiences.",
    keywords: ["video marketing services", "video production for marketing", "video advertising", "digital video campaigns"],
    serviceName: "Video Marketing Services",
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: "Video Marketing", path: "/services/video-marketing" }],
  },
  "/services/content-marketing": {
    title: "Content Marketing Services | Digital Growth Partner",
    description:
      "Attract and educate your audience with content strategy, editorial planning, SEO-focused writing, and consistent publishing.",
    keywords: ["content marketing services", "content strategy", "SEO content writing", "content marketing agency"],
    serviceName: "Content Marketing Services",
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: "Content Marketing", path: "/services/content-marketing" }],
  },
  "/services/geo-aeo-services": {
    title: "GEO & AEO Services | Digital Growth Partner",
    description:
      "Prepare your business for AI-powered discovery with Generative Engine Optimization and Answer Engine Optimization strategies.",
    keywords: ["GEO services", "Generative Engine Optimization", "AEO services", "Answer Engine Optimization", "AI search optimization"],
    serviceName: "Generative Engine and Answer Engine Optimization",
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "GEO & AEO Services", path: "/services/geo-aeo-services" }],
  },
  "/faqs": {
    title: "Digital Marketing FAQs | Digital Growth Partner",
    description:
      "Find answers about SEO, paid advertising, website development, social media marketing, and working with Digital Growth Partner.",
    keywords: ["digital marketing FAQs", "SEO questions", "web development questions", "Digital Growth Partner support"],
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "FAQs", path: "/faqs" }],
    schemaType: "WebPage",
  },
  "/contact-us": {
    title: "Contact Digital Growth Partner | Noida, India",
    description:
      "Contact Digital Growth Partner in Greater Noida West to discuss SEO, digital marketing, web design, app development, and business growth.",
    keywords: ["contact Digital Growth Partner", "digital marketing agency Noida contact", "web development enquiry", "SEO consultation"],
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Contact Us", path: "/contact-us" }],
    schemaType: "ContactPage",
  },
  "/pricing": {
    title: "Digital Marketing Pricing & Custom Plans | Digital Growth Partner",
    description: "Explore custom digital marketing, SEO, advertising, and web development plans shaped around your goals, scope, and budget.",
    keywords: ["digital marketing pricing", "SEO pricing", "website development cost", "custom marketing plans"],
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Pricing", path: "/pricing" }],
    schemaType: "WebPage",
  },
  "/payment": {
    title: "Secure Payment | Digital Growth Partner",
    description: "Complete your service payment securely with Digital Growth Partner.",
    keywords: ["secure payment", "service payment", "Digital Growth Partner checkout"],
    breadcrumbs: [{ label: "Home", path: "/" }, { label: "Payment", path: "/payment" }],
    schemaType: "WebPage",
  },
};

const normalizePath = (pathname) => {
  if (!pathname || pathname === "/") return "/";
  return `/${pathname.split("/").filter(Boolean).join("/")}`;
};

function usePageSEO() {
  const { pathname } = useLocation();
  const path = normalizePath(pathname);
  const page = PAGE_SEO[path];
  const isNotFound = !page;
  const metadata = page ?? {
    title: "Page Not Found | Digital Growth Partner",
    description: "The page you requested could not be found.",
    keywords: [],
    breadcrumbs: [],
  };
  const canonical = isNotFound ? null : `${SITE_ORIGIN}${path === "/" ? "/" : path}`;
  const breadcrumbItems = metadata.breadcrumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.label,
    item: `${SITE_ORIGIN}${crumb.path}`,
  }));

  const structuredData = isNotFound ? null : {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: SITE_NAME,
        url: `${SITE_ORIGIN}/`,
        logo: DEFAULT_IMAGE,
        image: DEFAULT_IMAGE,
        description: "Digital marketing, web development, and digital growth services for businesses.",
        telephone: "+919289883156",
        email: "support@digitalgrowthpartner.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Office- 1299, Gaur City Centre",
          addressLocality: "Greater Noida West",
          postalCode: "201318",
          addressCountry: "IN",
        },
        areaServed: { "@type": "Country", name: "India" },
        sameAs: [
          "https://www.instagram.com/digitalgrowthpartner.tech/",
          "https://x.com/growthpartner0",
          "https://www.youtube.com/@digitalgrowthpartner01",
          "https://www.linkedin.com/company/digitalgrowthpartner-tech/",
          "https://www.facebook.com/digitalgrowthpartner.tech",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        url: `${SITE_ORIGIN}/`,
        name: SITE_NAME,
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": metadata.schemaType ?? "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: metadata.title,
        description: metadata.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
      ...(metadata.serviceName ? [{
        "@type": "Service",
        name: metadata.serviceName,
        serviceType: metadata.serviceName,
        description: metadata.description,
        url: canonical,
        provider: { "@id": `${SITE_ORIGIN}/#organization` },
        areaServed: { "@type": "Country", name: "India" },
      }] : []),
    ],
  };

  return { metadata, canonical, isNotFound, structuredData };
}

export default function PageSEO() {
  const { metadata, canonical, isNotFound, structuredData } = usePageSEO();
  const robots = isNotFound
    ? "noindex, follow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const image = DEFAULT_IMAGE;

  return (
    <Helmet>
      <html lang="en-IN" />
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="keywords" content={metadata.keywords.join(", ")} />
      <meta name="author" content={SITE_NAME} />
      <meta name="robots" content={robots} />
      <meta name="googlebot" content={robots} />
      <meta name="theme-color" content="#000000" />
      {canonical && <link rel="canonical" href={canonical} />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:title" content={metadata.title} />
      <meta property="og:description" content={metadata.description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={`${SITE_NAME} logo`} />
      <meta property="og:locale" content="en_IN" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metadata.title} />
      <meta name="twitter:description" content={metadata.description} />
      <meta name="twitter:image" content={image} />

      {structuredData && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  );
}
