import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import DPG_LOGO from "../assets/logo.png";
import DGP_BG_ICON from "../assets/dpg-bg-icon.png";
import CardBottomShape from "../assets/shape.png";

import TeamMemberImg_1 from "../assets/teams/photo-1.png";
import TeamMemberImg_2 from "../assets/teams/photo-2.png";
import TeamMemberImg_3 from "../assets/teams/photo-3.png";
import TeamMemberImg_4 from "../assets/teams/photo-4.png";
import TeamMemberImg_5 from "../assets/teams/photo-5.png";

const teamMembers = [
  {
    id: "arpit",
    name: "Arpit",
    role: "Team Leader",
    image: TeamMemberImg_1,
  },
  {
    id: "riya",
    name: "Riya Sharma",
    role: "Social Media Manager",
    image: TeamMemberImg_2,
  },
  {
    id: "pooja",
    name: "Pooja Singh",
    role: "Business Sales Development",
    image: TeamMemberImg_3,
  },
  {
    id: "vikram",
    name: "Vikram Mehta",
    role: "Senior SEO Strategist",
    image: TeamMemberImg_4,
  },
  {
    id: "neha",
    name: "Neha Gupta",
    role: "UI/UX Designer",
    image: TeamMemberImg_5,
  },
];

export default function OurTeamSection() {
  const containerRef = useRef(null);

  /*
   * Scroll Progress tracking over the extended vertical height
   */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Calculate dynamic X offset so all cards scroll smoothly offscreen
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(teamMembers.length - 1.2) * 22}%`]
  );

  return (
    <section
      ref={containerRef}
      className="relative h-[300vh] bg-white text-zinc-900"
    >
      {/* Sticky viewport frame that pins during scroll */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden py-8">
        
        {/* --- HEADER TITLE --- */}
        <div className="mb-10 text-center">
          <h2 className="text-6xl font-extrabold tracking-tight text-zinc-300 sm:text-7xl md:text-8xl uppercase">
            OUR <span className="text-zinc-200">TEAM</span>
          </h2>
        </div>

        {/* --- HORIZONTALLY SCROLLING CARDS CONTAINER --- */}
        <motion.div style={{ x }} className="flex gap-6 pl-8 md:pl-20 pr-12">
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative flex h-[460px] w-[290px] sm:w-[320px] shrink-0 flex-col overflow-hidden rounded-[36px] bg-[#ff6500] shadow-xl border border-orange-500/20"
            >
              {/* BRAND WATERMARK BACKGROUND ICON */}
              <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none p-6">
                <img
                  src={DGP_BG_ICON}
                  alt="DGP Background Icon"
                  className="w-full max-w-[240px] object-contain"
                />
              </div>

              {/* BRAND TOP LOGO HEADER */}
              <div className="relative z-10 pt-6 px-6 pb-2 flex items-center justify-center">
                <img
                  src={DPG_LOGO}
                  alt="Digital Growth Partner Logo"
                  className="h-7 w-auto object-contain"
                />
              </div>

              {/* TEAM MEMBER PORTRAIT PHOTO */}
              <div className="relative z-10 flex-1 flex items-end justify-center px-2">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-[310px] w-full object-cover object-top drop-shadow-md"
                />
              </div>

              {/* TORN BRUSH SHAPE & BOTTOM INFO CONTAINER */}
              <div className="relative z-20 w-full bg-white pt-3 pb-6 px-4 text-center">
                {/* Torn Paper Custom Shape Image */}
                <div className="absolute -top-6 left-0 right-0 h-7 w-full overflow-hidden pointer-events-none">
                  <img
                    src={CardBottomShape}
                    alt="Torn Border Cutout"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* MEMBER NAME */}
                <h3 className="text-2xl font-black text-[#ff6500] tracking-tight">
                  {member.name}
                </h3>

                {/* MEMBER ROLE */}
                <p className="mt-1 text-xs font-bold text-orange-400">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}