import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";

import teamsImg from "../assets/my-team/99-optimized.jpg";
import priyaImg from "../assets/my-team/88-optimized.jpg";
import monaPrachi from "../assets/my-team/77-optimized.jpg";

import monaProfile from "../assets/my-team/6-optimized.jpg";
import sejalProfile from "../assets/my-team/5-optimized.jpg";
import priyaProfile from "../assets/my-team/4-optimized.jpg";
import niveshProfile from "../assets/my-team/3-optimized.jpg";
import niteshProfile from "../assets/my-team/2-optimized.jpg";
import prachiProfile from "../assets/my-team/1-optimized.jpg";

// Divided into 2 groups corresponding to the left (shorter) and right (20% taller) cards above them
const LEFT_TEAM_MEMBERS = [
    {
        id: 1,
        name: "Priya",
        role: "Creative Director",
        image: priyaProfile,
        quote: "Design creates culture. Culture shapes values. Values determine the future.",
        socials: { linkedin: "#", twitter: "#", email: "sneha@company.com" },
    },
    {
        id: 2,
        name: "Sejal",
        role: "Marketing Specialist",
        image: sejalProfile,
        quote: "Content is king, but engagement is queen, and the lady rules the house!",
        socials: { linkedin: "#", twitter: "#", email: "priya@company.com" },
    },
    {
        id: 3,
        name: "Mona Rajput",
        role: "Lead Strategist",
        image: monaProfile,
        quote: "Strategy is about making choices, trade-offs; it's about deliberately choosing to be different.",
        socials: { linkedin: "#", twitter: "#", email: "aanya@company.com" },
    },
];

const RIGHT_TEAM_MEMBERS = [
    {
        id: 4,
        name: "Nivesh Roy",
        role: "Growth Analyst",
        image: niveshProfile,
        quote: "Without big data analytics, companies are blind and deaf, wandering out onto the web.",
        socials: { linkedin: "#", twitter: "#", email: "rohan@company.com" },
    },
    {
        id: 5,
        name: "Nitesh Nagar",
        role: "Campaign Manager",
        image: niteshProfile,
        quote: "Good marketing makes the company look smart. Great marketing makes the customer feel smart.",
        socials: { linkedin: "#", twitter: "#", email: "aarav@company.com" },
    },
    {
        id: 6,
        name: "Prachi",
        role: "SEO Architect",
        image: prachiProfile,
        quote: "The best place to hide a dead body is the second page of Google search results.",
        socials: { linkedin: "#", twitter: "#", email: "diya@company.com" },
    },
];

export default function TeamsSection() {
    const sectionRef = useRef(null);
    const [imagesNearViewport, setImagesNearViewport] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section || !("IntersectionObserver" in window)) return undefined;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setImagesNearViewport(true);
                observer.disconnect();
            }
        }, { rootMargin: "1800px 0px" });

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="relative w-full overflow-hidden bg-white px-4 py-2 sm:px-4 md:px-8 md:py-4">
            <div className="mx-auto w-full max-w-6xl">

                {/* =====================================================
            TITLE
        ====================================================== */}
                <motion.div
                    initial={{ opacity: 0, y: -25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-50px" }}
                    transition={{ duration: 0.7 }}
                    className="mb-8 text-center sm:mb-10 md:mb-12"
                >
                    <h2 className="text-[58px] mt-4 font-black uppercase leading-[0.8] tracking-[-0.06em] sm:text-[80px] md:text-[100px] lg:text-[120px]">
                        <span className="bg-gradient-to-r from-[#ff5a00] via-[#ff6a00] to-[#ffd0bd] bg-clip-text text-transparent">
                            OUR EXPERTS
                        </span>
                        {/* <span className="bg-gradient-to-r from-[#ffd9cc] via-[#eeeeee] to-[#ffffff] bg-clip-text text-transparent">
                            S
                        </span> */}
                    </h2>
                </motion.div>

                {/* =====================================================
            MAIN TEAM COLLAGE
        ====================================================== */}
                <div className="mx-auto w-full max-w-[1000px]">

                    {/* LARGE GROUP IMAGE */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false, margin: "-50px" }}
                        transition={{ duration: 0.7 }}
                        className="group relative overflow-hidden rounded-[20px] border border-black/5 bg-white shadow-sm"
                    >
                        <div className="aspect-[2.25/1] w-full overflow-hidden">
                            <img
                                src={teamsImg}
                                alt="Digital Growth Partner Team"
                                loading={imagesNearViewport ? "eager" : "lazy"}
                                decoding="async"
                                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                            />
                        </div>
                    </motion.div>

                    {/* =================================================
              TWO COLUMNS ALIGNED TO THE MIDDLE IMAGES
          ================================================= */}
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4 items-start">

                        {/* LEFT COLUMN (Shorter Image + Left 3 Profiles) */}
                        <div className="flex flex-col gap-3 sm:gap-4">
                            <motion.div
                                initial={{ opacity: 0, x: -25 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, margin: "-50px" }}
                                transition={{ duration: 0.6 }}
                                className="group relative overflow-hidden rounded-[18px] border border-black/5 bg-white shadow-sm"
                            >
                                <div className="aspect-[1.55/1] w-full overflow-hidden">
                                    <img
                                        src={priyaImg}
                                        alt="Marketing Team Strategy"
                                        loading={imagesNearViewport ? "eager" : "lazy"}
                                        decoding="async"
                                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="absolute bottom-3 left-3">
                                    <span className="text-[10px] font-semibold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] sm:text-xs">
                                        Marketing Team
                                    </span>
                                </div>
                            </motion.div>

                            {/* Left 3 Profiles Grid */}
                            <div className="grid grid-cols-3 gap-2 sm:gap-3">
                                {LEFT_TEAM_MEMBERS.map((member, index) => (
                                    <motion.button
                                        key={member.id}
                                        type="button"
                                        initial={{ opacity: 0, y: 25 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: false, margin: "-50px" }}
                                        transition={{ duration: 0.45, delay: index * 0.07 }}
                                        onClick={() => setSelectedMember(member)}
                                        className="group relative overflow-hidden rounded-[14px] border-[2px] border-[#ff5a00] bg-white p-[2px] text-left outline-none transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(255,90,0,0.2)]"
                                    >
                                        <div className="aspect-square w-full overflow-hidden rounded-[10px]">
                                            <img
                                                src={member.image}
                                                alt={member.name}
                                                loading={imagesNearViewport ? "eager" : "lazy"}
                                                decoding="async"
                                                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                                            />
                                        </div>
                                    </motion.button>
                                ))}
                            </div>

                            {/* SMALL QUOTE */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: false, margin: "-50px" }}
                                transition={{ duration: 0.7, delay: 0.5 }}
                                className="mt-4 w-[40%] max-w-[210px]"
                            >
                                <p className="text-[6px] font-semibold leading-[1.2] text-[#ff5a00] sm:text-[7px] md:text-[8px]">
                                    Really enjoyed working with the team.
                                    <br />
                                    Excellent support throughout.
                                </p>
                            </motion.div>
                        </div>

                        {/* RIGHT COLUMN (20% Taller Image + Right 3 Profiles) */}
                        <div className="flex flex-col gap-3 sm:gap-4">
                            <motion.div
                                initial={{ opacity: 0, x: 25 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="group relative overflow-hidden rounded-[18px] border border-black/5 bg-white shadow-sm"
                            >
                                <div className="aspect-[1.3/1] w-full overflow-hidden">
                                    <img
                                        src={monaPrachi}
                                        alt="Marketing Team Execution"
                                        loading={imagesNearViewport ? "eager" : "lazy"}
                                        decoding="async"
                                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="absolute bottom-3 left-3">
                                    <span className="text-[10px] font-semibold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] sm:text-xs">
                                        Marketing Team
                                    </span>
                                </div>
                            </motion.div>

                            {/* Right 3 Profiles Grid */}
                            <div className="grid grid-cols-3 gap-2 sm:gap-3">
                                {RIGHT_TEAM_MEMBERS.map((member, index) => (
                                    <motion.button
                                        key={member.id}
                                        type="button"
                                        initial={{ opacity: 0, y: 25 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: false, margin: "-50px" }}
                                        transition={{ duration: 0.45, delay: (index + 3) * 0.07 }}
                                        onClick={() => setSelectedMember(member)}
                                        className="group relative overflow-hidden rounded-[14px] border-[2px] border-[#ff5a00] bg-white p-[2px] text-left outline-none transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(255,90,0,0.2)]"
                                    >
                                        <div className="aspect-square w-full overflow-hidden rounded-[10px]">
                                            <img
                                                src={member.image}
                                                alt={member.name}
                                                loading={imagesNearViewport ? "eager" : "lazy"}
                                                decoding="async"
                                                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                                            />
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                    </div>

                </div>
            </div>

            {/* =====================================================
          MEMBER MODAL
      ====================================================== */}
            <AnimatePresence>
                {selectedMember && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedMember(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-md overflow-hidden rounded-[28px] bg-white p-6 shadow-2xl"
                        >
                            <button
                                type="button"
                                onClick={() => setSelectedMember(null)}
                                className="absolute right-4 top-4 z-10 rounded-full bg-black/5 p-2 text-slate-500 transition hover:bg-[#ff5a00] hover:text-white"
                            >
                                <X className="h-5 w-5" />
                            </button>

                            <div className="flex flex-col items-center text-center">
                                <div className="mb-4 h-28 w-28 overflow-hidden rounded-[20px] border-2 border-[#ff5a00] p-[2px]">
                                    <img
                                        src={selectedMember.image}
                                        alt={selectedMember.name}
                                        className="h-full w-full rounded-[16px] object-cover object-top"
                                    />
                                </div>

                                <h3 className="text-2xl font-black text-slate-900">
                                    {selectedMember.name}
                                </h3>

                                <p className="mt-1 text-sm font-bold text-[#ff5a00]">
                                    {selectedMember.role}
                                </p>

                                <p className="mt-4 text-sm italic leading-relaxed text-slate-600">
                                    "{selectedMember.quote}"
                                </p>

                                <div className="mt-6 flex gap-3">
                                    <a
                                        href={selectedMember.socials.linkedin}
                                        className="rounded-full bg-[#ff5a00]/10 p-3 text-[#ff5a00] transition hover:bg-[#ff5a00] hover:text-white"
                                    >
                                        <FaLinkedinIn className="h-4 w-4" />
                                    </a>
                                    <a
                                        href={selectedMember.socials.twitter}
                                        className="rounded-full bg-[#ff5a00]/10 p-3 text-[#ff5a00] transition hover:bg-[#ff5a00] hover:text-white"
                                    >
                                        <FaXTwitter className="h-4 w-4" />
                                    </a>
                                    <a
                                        href={`mailto:${selectedMember.socials.email}`}
                                        className="rounded-full bg-[#ff5a00]/10 p-3 text-[#ff5a00] transition hover:bg-[#ff5a00] hover:text-white"
                                    >
                                        <IoMdMail className="h-4 w-4" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
