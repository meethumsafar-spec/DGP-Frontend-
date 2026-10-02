import React from "react";

import Abrasivestocks_Img from "../assets/brands/abrasivestocks-logo.jpg";
import Speedy_Img from "../assets/brands/logo-speedy-line-marking.webp";
import Master_Img from "../assets/brands/master-demo-logo.png";
import Master_Epoxy_Img from "../assets/brands/Masterlogoo2-main-1.png";

const portfolioItems = [
  {
    title: "ABRASIVESTOCKS",
    logo: Abrasivestocks_Img,
    url: "https://abrasivestocks.com/",
  },
  {
    title: "MASTER DEMOLITION",
    logo: Master_Img,
    url: "https://masterdemolition.com.au/",
  },
  {
    title: "SPEEDY LINE MARKING",
    logo: Speedy_Img,
    url: "https://speedylinemarking.com.au/",
  },
  {
    title: "MASTER EPOXY",
    logo: Master_Epoxy_Img,
    url: "https://masterepoxysydney.com.au/",
  },
];

const PortfolioWebViewGrid = () => {
  return (
    <section className="w-full min-h-screen bg-white flex flex-col px-3 sm:px-6 md:px-10 py-4 box-border overflow-hidden">
      <div className="w-full text-center shrink-0">
        <h2 className="inline-block text-7xl sm:text-7xl md:text-7xl font-black tracking-wide uppercase bg-gradient-to-r from-orange-600 via-amber-500 to-orange-300 bg-clip-text text-transparent leading-none">
          PORTFOLIO
        </h2>
        <p className="mt-1 text-[9px] sm:text-xs md:text-sm font-bold tracking-widest text-gray-700 uppercase">
          EXPERIENCE DIGITAL GROWTH PARTNER
        </p>
      </div>

      <div className="w-full max-w-6xl mx-auto flex-1 grid grid-cols-2 gap-x-4 sm:gap-x-8 md:gap-x-14 gap-y-7 sm:gap-y-10 md:gap-y-12 content-center py-5">
        {portfolioItems.map((item, index) => (
          <PortfolioCard key={`${item.title}-${index}`} item={item} />
        ))}
      </div>

      <div className="w-full flex justify-center shrink-0 pb-1">
        <div className="border border-orange-200 rounded-full bg-white px-4 py-1.5 text-[7px] sm:text-[9px] md:text-[11px] text-gray-700 text-center shadow-sm">
          Thank you for exploring Digital Growth Partner. Let’s build what’s next.
        </div>
      </div>
    </section>
  );
};

const PortfolioCard = ({ item }) => {
  return (
    <article className="w-full flex flex-col items-center min-w-0">
      <div className="w-[72px] h-[34px] sm:w-[90px] sm:h-[42px] md:w-[110px] md:h-[50px] flex items-center justify-center overflow-hidden">
        <img
          src={item.logo}
          alt={`${item.title} logo`}
          className="w-full h-full object-contain"
        />
      </div>

      <h3 className="mt-1.5 sm:mt-2 text-[8px] sm:text-[10px] md:text-xs font-bold text-gray-700 text-center uppercase leading-tight">
        {item.title}
      </h3>

      <div className="relative mt-2 sm:mt-3 w-full aspect-[1.45/1] overflow-hidden bg-gray-100 border border-gray-200">
        <iframe
          src={item.url}
          title={item.title}
          loading="lazy"
          className="absolute left-0 top-0 border-0"
          style={{
            width: "100%",
            height: "100%",
          }}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />

        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${item.title}`}
          className="absolute inset-0 z-10"
        />
      </div>
    </article>
  );
};

export default PortfolioWebViewGrid;