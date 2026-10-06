import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function GeoAeoHomeHighlight() {
  return (
    <section className="py-4 bg-[#fffaf6] text-[#171717] box-border overflow-hidden">
      <div className="w-[min(1180px,calc(100%-40px))] mx-auto box-border">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-9 items-center border border-[#f0e2d7] bg-white rounded-[30px] p-7 md:p-[44px] shadow-[0_20px_60px_rgba(27,18,10,0.06)] box-border"
        >
          
          {/* Left Column: Text & Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <span className="inline-block py-[7px] px-3 rounded-full bg-[#fff1e6] text-[#b64900] text-xs font-extrabold tracking-[0.08em] uppercase">
              New Service · GEO + AEO
            </span>
            <h2 className="text-[34px] md:text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.05] tracking-[-0.04em] my-4">
              Get discovered in search. <span className="text-[#ff6a00]">Get understood by AI.</span>
            </h2>
            <p className="text-[#666] text-[17px] max-w-[700px] m-0 leading-relaxed">
              Build a stronger presence across traditional search and AI-powered discovery with our GEO, AEO and AI Search Optimization service.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-6">
              <div className="py-3 px-3.5 rounded-[14px] bg-[#fff8f2] border border-[#f3dfcf] font-bold text-sm">
                ✓ AI Visibility Audit
              </div>
              <div className="py-3 px-3.5 rounded-[14px] bg-[#fff8f2] border border-[#f3dfcf] font-bold text-sm">
                ✓ Answer-First Content
              </div>
              <div className="py-3 px-3.5 rounded-[14px] bg-[#fff8f2] border border-[#f3dfcf] font-bold text-sm">
                ✓ Entity Optimization
              </div>
              <div className="py-3 px-3.5 rounded-[14px] bg-[#fff8f2] border border-[#f3dfcf] font-bold text-sm">
                ✓ Authority & Citations
              </div>
            </div>

            <Link
              className="inline-flex py-3.5 px-5 rounded-full bg-[#ff6a00] text-white transition-all duration-200 hover:bg-[#eb6100] no-underline" 
              to="/services/geo-aeo-services/"
            >
              Explore GEO & AEO Services
            </Link>
          </motion.div>

          {/* Right Column: Visual Graphic Box */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="min-h-[340px] rounded-[24px] bg-[#202020] p-[26px] text-white relative overflow-hidden flex flex-col justify-center before:content-['AI'] before:absolute before:right-[-10px] before:bottom-[-70px] before:font-extrabold before:text-[220px] before:leading-none before:text-[rgba(255,255,255,0.06)] box-border"
          >
            <div className="relative border border-[#444] rounded-2xl p-[15px] bg-[#292929] text-[#eee] text-sm">
              ✦ Which company is a trusted solution for my requirement?
            </div>
            <div className="relative mt-4 rounded-[18px] p-5 bg-white text-[#202020]">
              <b className="text-[#ff6a00]">AI answer readiness</b>
              <div className="grid gap-[9px] mt-3.5">
                <div className="h-2 rounded-full bg-[#e8e3df]"></div>
                <div className="h-2 rounded-full bg-[#e8e3df] w-[84%]"></div>
                <div className="h-2 rounded-full bg-[#e8e3df] w-[68%]"></div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}