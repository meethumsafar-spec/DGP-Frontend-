import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ChatPrompt from '../../assets/geo-aeo-services/chat_prompt.jpeg';
import GEO_Img from '../../assets/geo-aeo-services/geo.jpeg';
import AEO_Img from '../../assets/geo-aeo-services/aeo.jpeg';

const orange = '#ff6a00';

const viewport = { once: false, amount: 0.15 };

const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0 }
};

const fadeLeft = {
    hidden: { opacity: 0, x: -35 },
    visible: { opacity: 1, x: 0 }
};

const fadeRight = {
    hidden: { opacity: 0, x: 35 },
    visible: { opacity: 1, x: 0 }
};

const sectionTransition = { duration: 0.65, ease: 'easeOut' };

const MotionSection = ({ children, className = '', id, ...props }) => (
    <motion.section
        id={id}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
        transition={sectionTransition}
        className={className}
        {...props}
    >
        {children}
    </motion.section>
);

const MotionCard = ({ children, className = '', delay = 0, dark = false, ...props }) => (
    <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ ...sectionTransition, delay }}
        whileHover={{ y: -7, scale: 1.015 }}
        className={`group relative overflow-hidden rounded-[26px] border transition-colors duration-300 ${dark
            ? 'border-[#3a3a3a] bg-[#252525] text-white hover:border-[#ff6a00] hover:bg-[#ff6a00]'
            : 'border-[#ece8e3] bg-white hover:border-[#ff6a00] hover:bg-[#ff6a00] hover:text-white'
            } ${className}`}
        {...props}
    >
        <div className="relative z-10">{children}</div>
    </motion.article>
);

const Badge = ({ children }) => (
    <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={viewport}
        transition={sectionTransition}
        className="inline-flex items-center gap-[9px] rounded-full border border-[#ffd8bc] bg-[#fff7f0] px-[13px] py-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#b64900]"
    >
        <span className="h-2 w-2 rounded-full bg-[#ff6a00] shadow-[0_0_0_5px_rgba(255,106,0,0.12)]" />
        {children}
    </motion.div>
);

const articleCards = [
    {
        icon: '↗',
        title: 'SEO',
        description: 'Improve crawlability, relevance, rankings, organic traffic and conversion opportunities across traditional search results.'
    },
    {
        icon: '?',
        title: 'AEO',
        description: 'Structure content around real user questions, clear answers, intent, entities and supporting evidence so machines and people can interpret it faster.'
    },
    {
        icon: '✦',
        title: 'GEO',
        description: 'Increase the likelihood that your brand and expertise can be discovered, understood and referenced in generative search experiences.'
    }
];

const serviceCards = [
    {
        icon: '⌕',
        title: 'AI Visibility Audit',
        description: 'Baseline your brand, services, entities, search footprint, citations, content gaps and current appearance across relevant search experiences.'
    },
    {
        icon: '◉',
        title: 'Entity Optimization',
        description: 'Clarify who you are, what you do, where you operate and why you are credible through consistent brand, author, service and organization signals.'
    },
    {
        icon: '≡',
        title: 'Answer-First Content',
        description: 'Create concise answer blocks, supporting depth, definitions, comparisons, FAQs, use cases, guides and decision-stage content mapped to real intent.'
    },
    {
        icon: '</>',
        title: 'Technical & Structured Data',
        description: 'Improve crawlability, indexation, internal linking, canonicals, page structure and valid schema that accurately represents visible content.'
    },
    {
        icon: '⌁',
        title: 'Authority & Citations',
        description: 'Build stronger corroborating signals through digital PR, relevant mentions, expert contributions, reviews, listings and trusted third-party references.'
    },
    {
        icon: '◎',
        title: 'Measurement & Iteration',
        description: 'Track organic performance, assisted conversions, branded demand, query coverage and AI-surface visibility where reliable data is available.'
    }
];

const processCards = [
    {
        number: '01',
        title: 'Discover demand',
        description: 'Map high-value questions, commercial queries, comparisons, objections and conversational prompts across the buyer journey.'
    },
    {
        number: '02',
        title: 'Audit the entity',
        description: 'Review brand consistency, expertise signals, authorship, service definitions, local/business information and third-party corroboration.'
    },
    {
        number: '03',
        title: 'Build topic architecture',
        description: 'Turn keyword lists into connected topic clusters, service hubs, solution pages, guides, comparisons and proof-driven supporting content.'
    },
    {
        number: '04',
        title: 'Engineer answer-ready pages',
        description: 'Use clear headings, direct responses, evidence, tables, definitions, original insights, examples, visuals and useful next steps.'
    },
    {
        number: '05',
        title: 'Strengthen authority',
        description: 'Earn relevant references, reviews, citations and expert mentions that make your brand claims easier to verify beyond your own website.'
    },
    {
        number: '06',
        title: 'Measure & improve',
        description: 'Monitor organic discovery, content coverage, conversion paths, brand demand and changes in AI-driven visibility without relying on vanity claims.'
    }
];

const deliverables = [
    ['AI Search & AEO/GEO Audit', 'Priority issues, quick wins, competitive visibility and opportunity map.'],
    ['Query + Prompt Opportunity Map', 'Informational, comparison, commercial and decision-stage conversational intent.'],
    ['Entity & Knowledge Signal Plan', 'Organization, people, services, locations, profiles, consistency and corroboration.'],
    ['Content Architecture', 'Service hubs, supporting clusters, comparison pages, use cases, glossary and expert resources.'],
    ['On-Page Answer Optimization', 'Direct answers, semantic structure, evidence, tables, scannability and internal linking.'],
    ['Schema & Technical Recommendations', 'Accurate structured data, crawl/index checks, canonicals, sitemaps and page-level technical hygiene.'],
    ['Authority & Digital PR Roadmap', 'Relevant citation, review, expert contribution and mention opportunities.'],
    ['Monthly Visibility Reporting', 'KPIs tied to discovery and business outcomes rather than unsupported “AI ranking” promises.']
];

const industries = [
    'B2B & SaaS',
    'E-commerce',
    'Manufacturing',
    'Professional Services',
    'Healthcare & Wellness',
    'Local Businesses',
    'Technology',
    'Education',
    'Travel & Hospitality'
];

const faqs = [
    ['What is Generative Engine Optimization (GEO)?', 'GEO is a practical label for improving how clearly and credibly a brand, page or source can be understood and surfaced in generative search experiences. It usually builds on strong SEO, useful content, entity clarity, technical accessibility and authority signals.'],
    ['What is Answer Engine Optimization (AEO)?', 'AEO focuses on making content easier to interpret as a useful answer to a specific question. That means clear question-to-answer structure, concise responses, supporting context, semantic relevance, evidence and strong information architecture.'],
    ['Is GEO different from SEO?', 'Yes in emphasis, but not as a replacement. SEO remains the foundation for crawling, indexing, relevance and organic discovery. GEO adds focus on entity understanding, citation-worthiness, answer formats and visibility within generative interfaces.'],
    ['Can you guarantee our company will be cited by AI tools?', 'No responsible agency can guarantee a citation, recommendation or placement inside a generative answer. AI outputs and search systems are dynamic. We focus on improving the signals that make your brand more discoverable, understandable and credible.'],
    ['Do we need an llms.txt file?', 'It may be useful for systems that choose to consume it, but it should not be treated as a shortcut or ranking factor. For Google Search specifically, core SEO and content quality remain more important.'],
    ['How long does GEO/AEO take?', 'It depends on your current authority, website quality, competitive market, content depth and technical condition. Early improvements can begin with architecture and content changes, while durable authority and visibility typically compound over time.']
];

const comparisonRows = [
    ['Traditional rankings & clicks', ['Strong', 'Supports', 'Supports']],
    ['Question-led content', ['Useful', 'Core', 'Core']],
    ['Entity clarity & authority', ['Important', 'Important', 'Critical']],
    ['AI answer / citation readiness', ['Foundation', 'High', 'High']]
];

const cardIconClass = 'mb-4 grid h-12 w-12 place-items-center rounded-[14px] bg-[#fff1e6] text-[22px] text-[#ff6a00] transition-colors duration-300 group-hover:bg-white group-hover:text-[#ff6a00]';

export default function GeoAeoServicePage() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="bg-white text-[#171717] antialiased selection:bg-[#ff6a00] selection:text-white">
            <Navbar theme="light" />

            <main>
                <MotionSection className="dgp-service-hero relative overflow-hidden bg-[radial-gradient(circle_at_78%_18%,rgba(255,106,0,0.13),transparent_28%),radial-gradient(circle_at_12%_85%,rgba(255,169,100,0.12),transparent_22%),linear-gradient(180deg,#fff_0%,#fffaf6_100%)] pb-[82px] pt-[70px] before:absolute before:inset-0 before:pointer-events-none before:bg-[linear-gradient(rgba(0,0,0,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.035)_1px,transparent_1px)] before:bg-[size:52px_52px] before:opacity-40 before:[mask-image:linear-gradient(to_bottom,black,transparent_82%)] md:pb-[98px] md:pt-[98px]">
                    <div className="relative mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-[54px] px-4 sm:px-6 lg:px-8 xl:px-10 md:grid-cols-[1.05fr_0.95fr]">
                        <motion.div variants={fadeLeft} transition={sectionTransition}>
                            <Badge>GEO + AEO + AI Search Optimization</Badge>
                            <h1 className="my-[22px] max-w-[850px] text-[34px] font-bold leading-[1.08] tracking-[-0.02em] md:text-[clamp(46px,6.4vw,78px)]">
                                Be the brand <span className="text-[#ff6a00]">AI recommends,</span> not just the page Google ranks.
                            </h1>
                            <p className="max-w-[720px] text-[17px] leading-relaxed text-[#5b5b5b] md:text-[19px]">
                                Search is becoming conversational. Digital Growth Partner helps your brand become easier to understand, trust, retrieve and cite across AI-powered search experiences — while strengthening the SEO foundation that still drives discovery.
                            </p>
                            <div className="mt-[30px] flex flex-wrap gap-3">
                                <motion.a whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border border-transparent bg-[#ff6a00] px-[23px] py-[15px] font-extrabold text-white shadow-[0_12px_30px_rgba(255,106,0,0.22)] transition-colors duration-200 hover:bg-[#eb6100]" href="/contact-us/">
                                    Get an AI Visibility Audit →
                                </motion.a>
                                <motion.a whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#ddd] bg-white px-[23px] py-[15px] font-extrabold transition-colors duration-200 hover:border-[#ff6a00] hover:bg-[#fff7f0]" href="#process">
                                    See Our Process
                                </motion.a>
                            </div>
                            <div className="mt-[30px] flex flex-wrap gap-[22px] text-[10px] font-bold text-[#555]">
                                {['No ranking guarantees', 'SEO-first foundation', 'Built for measurable visibility'].map((item) => (
                                    <span key={item} className="flex items-center gap-2">
                                        <i className="grid h-5 w-5 place-items-center rounded-full bg-[#ecfff6] text-[12px] not-italic text-[#137a52]">✓</i>
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            variants={fadeRight}
                            transition={{ ...sectionTransition, delay: 0.15 }}
                            className="relative rounded-[32px] border border-[#eee1d8] bg-white/72 py-2 shadow-[0_20px_60px_rgba(27,18,10,0.08)] backdrop-blur-[18px] after:absolute after:inset-[10px] after:pointer-events-none after:rounded-[25px] after:border after:border-dashed after:border-[rgba(255,106,0,0.18)] md:min-h-[520px]"
                        >
                            <motion.div whileHover={{ y: -4 }} className="relative z-10 rounded-[22px] border border-[#eee] bg-white p-[22px] shadow-[0_16px_50px_rgba(0,0,0,0.06)]">
                                <div className="mb-[18px] flex items-center gap-[7px]">
                                    {[1, 2, 3].map((item) => <span key={item} className="h-[9px] w-[9px] rounded-full bg-[#ddd]" />)}
                                </div>
                                <div className="flex items-center gap-[10px] rounded-[14px] border border-[#ececec] bg-[#fbfbfb] px-[15px] py-[13px] text-[14px] text-[#4b4b4b]">
                                    <span className="font-black text-[#ff6a00]">✦</span>
                                    Which digital marketing agency can help us improve AI search visibility?
                                </div>
                                <div className="mt-[15px] rounded-[18px] border border-[#f0e4da] bg-[#fffaf6] p-[18px]">
                                    <div className="flex items-center justify-between text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#a64e11]">
                                        <span>Generated answer</span><span>Sources ↗</span>
                                    </div>
                                    <div className="mt-[14px] grid gap-[9px]">
                                        {['90%', '83%', '72%'].map((width) => <div key={width} style={{ width }} className="h-[9px] rounded-full bg-[#e9e5e1]" />)}
                                    </div>
                                    <div className="mt-4 flex flex-wrap gap-[9px]">
                                        {['Brand entity', 'Expert content', 'Third-party mentions', 'Structured data'].map((item) => (
                                            <span key={item} className="rounded-full border border-[#e5ddd7] bg-white px-[10px] py-[7px] text-[11px] text-[#555]">{item}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                            <div className="mt-[14px] grid grid-cols-1 gap-3 sm:grid-cols-3">
                                {[
                                    ['Discover', 'Question & intent mapping'],
                                    ['Build', 'Entity + content authority'],
                                    ['Measure', 'AI & organic visibility']
                                ].map(([title, description], index) => (
                                    <motion.div
                                        key={title}
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={viewport}
                                        transition={{ ...sectionTransition, delay: 0.2 + index * 0.08 }}
                                        whileHover={{ y: -5, backgroundColor: orange }}
                                        className="rounded-[18px] bg-[#202020] p-[18px] text-white transition-colors duration-300"
                                    >
                                        <b>{title}</b>
                                        <small className="block text-[#c8c8c8]">{description}</small>
                                    </motion.div>
                                ))}
                            </div>
                            <motion.div whileHover={{ y: -4, scale: 1.03 }} className="absolute bottom-[86px] left-[-26px] z-30 hidden rounded-[18px] border border-[#ececec] bg-white px-[16px] py-[14px] text-[13px] font-extrabold shadow-[0_16px_40px_rgba(0,0,0,0.08)] md:block">
                                Answer-first <strong className="text-[#ff6a00]">content</strong>
                            </motion.div>
                            <motion.div whileHover={{ y: -4, scale: 1.03 }} className="absolute right-[-24px] top-[88px] z-30 hidden rounded-[18px] border border-[#ececec] bg-white px-[16px] py-[14px] text-[13px] font-extrabold shadow-[0_16px_40px_rgba(0,0,0,0.08)] md:block">
                                <strong className="text-[#ff6a00]">Entity</strong> clarity + authority
                            </motion.div>
                        </motion.div>
                    </div>
                </MotionSection>

                <MotionSection className="overflow-hidden py-4 md:py-6">
                    <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8 xl:px-10">
                        <div className="grid grid-cols-1 items-center gap-8 md:gap-12 lg:grid-cols-2">
                            <motion.div variants={fadeLeft} transition={sectionTransition}>
                                <Badge>Modern Search Visibility</Badge>
                                <h2 className="my-4 text-[34px] leading-[1.05] tracking-[-0.04em] md:my-5 md:text-[clamp(34px,4vw,56px)]">
                                    SEO gets you discovered. <span className="text-[#ff6a00]">AEO & GEO help you become the answer.</span>
                                </h2>
                                <p className="max-w-[760px] text-base leading-relaxed text-[#686868] md:text-[18px]">
                                    We do not treat GEO or AEO as a replacement for SEO. We use technical SEO, useful content, clear entity signals, structured information and real authority as the foundation — then shape that foundation for conversational and generative search journeys.
                                </p>
                            </motion.div>
                            <motion.div variants={fadeRight} transition={{ ...sectionTransition, delay: 0.15 }} className="flex justify-center">
                                <motion.img whileHover={{ scale: 1.025 }} src={GEO_Img} alt="GEO & AEO Search Visualization" className="h-auto w-auto max-w-full rounded-2xl object-contain shadow-[0_20px_40px_rgba(27,18,10,0.06)]" />
                            </motion.div>
                        </div>

                        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
                            {articleCards.map((card, index) => (
                                <MotionCard key={card.title} delay={index * 0.08} className="p-5 md:p-7">
                                    <div className={cardIconClass}>{card.icon}</div>
                                    <h3 className="mb-2.5 text-[22px] font-bold tracking-[-0.025em] transition-colors duration-300">{card.title}</h3>
                                    <p className="m-0 text-[#686868] transition-colors duration-300 group-hover:text-white">{card.description}</p>
                                </MotionCard>
                            ))}
                        </div>

                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewport} transition={{ ...sectionTransition, delay: 0.15 }} className="mt-8 overflow-x-auto rounded-[28px] border border-[#ece8e3] bg-white md:mt-10" role="table" aria-label="SEO AEO and GEO comparison">
                            <div className="min-w-[760px]">
                                <div className="grid grid-cols-[1.1fr_repeat(3,1fr)] bg-[#fff7f0] font-extrabold">
                                    {['Focus', 'SEO', 'AEO', 'GEO'].map((item, index) => <div key={item} className={`px-4 py-4 md:px-5 md:py-5 ${index ? 'border-l border-[#ece8e3]' : ''}`}>{item}</div>)}
                                </div>
                                {comparisonRows.map(([label, values]) => (
                                    <div key={label} className="grid grid-cols-[1.1fr_repeat(3,1fr)] border-t border-[#ece8e3]">
                                        <div className="px-4 py-4 font-bold md:px-5 md:py-5">{label}</div>
                                        {values.map((value, index) => <div key={`${label}-${value}`} className={`px-4 py-4 font-extrabold ${index ? 'border-l border-[#ece8e3]' : ''} ${value === 'Supports' || value === 'Useful' || value === 'Foundation' ? 'text-[#b36b00]' : 'text-[#137a52]'}`}>{value}</div>)}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </MotionSection>

                <MotionSection id="services" className="overflow-hidden bg-[linear-gradient(180deg,#fffaf6_0%,#fff_100%)] py-8 md:py-12">
                    <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8 xl:px-10">
                        <div className="grid grid-cols-1 items-center gap-8 md:gap-12 lg:grid-cols-2">
                            <motion.div variants={fadeLeft} transition={sectionTransition}>
                                <Badge>What We Optimize</Badge>
                                <h2 className="my-4 text-[34px] leading-[1.05] tracking-[-0.04em] md:my-5 md:text-[clamp(34px,4vw,56px)]">
                                    A complete <span className="text-[#ff6a00]">AI search visibility</span> system.
                                </h2>
                                <p className="max-w-[760px] text-base leading-relaxed text-[#686868] md:text-[18px]">
                                    The goal is not to chase one chatbot. The goal is to make your business easier for search systems to crawl, understand, verify and confidently surface.
                                </p>
                            </motion.div>
                            <motion.div variants={fadeRight} transition={{ ...sectionTransition, delay: 0.15 }} className="flex justify-center">
                                <motion.img whileHover={{ scale: 1.025 }} src={AEO_Img} alt="AI Search Visibility & AEO System" className="h-auto w-auto max-w-full rounded-2xl object-contain shadow-[0_20px_40px_rgba(27,18,10,0.06)]" />
                            </motion.div>
                        </div>

                        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-[42px] md:grid-cols-3 md:gap-[18px]">
                            {serviceCards.map((card, index) => (
                                <MotionCard key={card.title} delay={index * 0.07} className="p-5 md:p-7">
                                    <div className={cardIconClass}>{card.icon}</div>
                                    <h3 className="mb-2.5 text-[22px] font-bold tracking-[-0.025em]">{card.title}</h3>
                                    <p className="m-0 text-[#686868] transition-colors duration-300 group-hover:text-white">{card.description}</p>
                                </MotionCard>
                            ))}
                        </div>
                    </div>
                </MotionSection>

                <MotionSection id="process" className="bg-[#1f1f1f] py-10 text-white md:py-14">
                    <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8 xl:px-10">
                        <Badge>Our Framework</Badge>
                        <h2 className="my-[18px] text-[34px] leading-[1.05] tracking-[-0.04em] md:text-[clamp(34px,4vw,56px)]">
                            From “we exist” to <span className="text-[#ff6a00]">“we are a credible answer.”</span>
                        </h2>
                        <p className="max-w-[760px] text-[18px] leading-relaxed text-[#cfcfcf]">
                            A practical workflow that combines the parts of SEO, content, entities and authority that matter most in modern search.
                        </p>
                        <div className="mt-[44px] grid grid-cols-1 gap-[18px] md:grid-cols-2">
                            {processCards.map((card, index) => (
                                <MotionCard key={card.number} dark delay={index * 0.07} className="flex gap-5 p-[26px]">
                                    <div className="flex h-[46px] w-[46px] shrink-0 grow-0 mb-2 items-center justify-center rounded-[14px] bg-[#ff6a00] font-black text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[#ff6a00]">
                                        {card.number}
                                    </div>
                                    <div>
                                        <h3 className="mb-2 text-xl font-bold">{card.title}</h3>
                                        <p className="m-0 text-[#c7c7c7] transition-colors duration-300 group-hover:text-white">{card.description}</p>
                                    </div>
                                </MotionCard>
                            ))}
                        </div>
                    </div>
                </MotionSection>

                <MotionSection className="overflow-hidden py-8 md:py-12">
                    <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8 xl:px-10">
                        <motion.div variants={fadeLeft} transition={sectionTransition}>
                            <Badge>Deliverables</Badge>
                            <h2 className="my-4 text-[34px] leading-[1.05] tracking-[-0.04em] md:my-5 md:text-[clamp(34px,4vw,56px)]">
                                What you actually <span className="text-[#ff6a00]">get.</span>
                            </h2>
                        </motion.div>

                        <div className="mt-8 grid grid-cols-1 items-start gap-8 md:mt-11 md:grid-cols-[0.85fr_1.15fr] md:gap-[42px]">
                            <div className="flex flex-col gap-5 md:sticky md:top-[110px]">
                                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={viewport} transition={sectionTransition} whileHover={{ y: -5 }} className="rounded-[28px] bg-[#202020] p-6 text-white shadow-[0_20px_40px_rgba(27,18,10,0.06)] md:p-[30px]">
                                    <h3 className="mb-2.5 text-[24px] font-bold md:text-[28px]">No “magic GEO button.”</h3>
                                    <p className="m-0 text-sm leading-relaxed text-[#c8c8c8] md:text-base">We focus on the durable signals that make a brand useful, understandable and verifiable across modern search systems.</p>
                                </motion.div>

                                <motion.button
                                    type="button"
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={viewport}
                                    transition={{ ...sectionTransition, delay: 0.1 }}
                                    whileHover={{ y: -6, scale: 1.015 }}
                                    onClick={() => setIsModalOpen(true)}
                                    className="group relative w-fit max-w-full cursor-pointer overflow-hidden rounded-[22px] border border-[#ece8e3] bg-white text-left shadow-[0_10px_30px_rgba(27,18,10,0.04)] transition-colors duration-300"
                                >
                                    <img
                                        src={ChatPrompt}
                                        alt="Chat Prompt Example"
                                        className="block h-auto w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                    />
                                </motion.button>

                            </div>

                            <div className="grid gap-3">
                                {deliverables.map(([title, description], index) => (
                                    <motion.div
                                        key={title}
                                        initial={{ opacity: 0, x: 30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={viewport}
                                        transition={{ ...sectionTransition, delay: index * 0.05 }}
                                        whileHover={{ x: 6, y: -3, backgroundColor: orange, borderColor: orange }}
                                        className="group flex gap-4 rounded-[18px] border border-[#ece8e3] bg-white p-4 transition-colors duration-300 md:p-5"
                                    >
                                        <div className="grid h-[32px] flex-[0_0_32px] place-items-center rounded-[10px] bg-[#fff0e4] text-sm font-black text-[#ff6a00] transition-colors duration-300 group-hover:bg-white group-hover:text-[#ff6a00]">✓</div>
                                        <div>
                                            <b className="mb-1 block text-base transition-colors duration-300 group-hover:text-white">{title}</b>
                                            <p className="m-0 text-[14px] leading-relaxed text-[#686868] transition-colors duration-300 group-hover:text-white">{description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </MotionSection>

                <AnimatePresence>
                    {isModalOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/80 p-4 backdrop-blur-none md:p-10"
                        >
                            <motion.div
                                initial={{ scale: 0.94, opacity: 0, y: 15 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.94, opacity: 0, y: 15 }}
                                transition={{ duration: 0.3, ease: 'easeOut' }}
                                onClick={(event) => event.stopPropagation()}
                                className="relative max-h-[90vh] w-fit max-w-full overflow-hidden rounded-3xl border border-white/10 bg-[#1a1a1a] p-4 shadow-2xl md:p-6"
                            >
                                <button onClick={() => setIsModalOpen(false)} className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-lg font-bold text-white transition-colors hover:bg-[#ff6a00]" aria-label="Close modal">
                                    ✕
                                </button>
                                <img src={ChatPrompt} alt="Chat Prompt Expanded Preview" className="block max-h-[80vh] h-auto w-auto max-w-full rounded-2xl object-contain" />
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <MotionSection className="bg-[linear-gradient(180deg,#fffaf6_0%,#fff_100%)] py-8 md:py-12">
                    <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8 xl:px-10">
                        <Badge>Built Around Your Market</Badge>
                        <h2 className="my-[18px] text-[34px] leading-[1.05] tracking-[-0.04em] md:text-[clamp(34px,4vw,56px)]">
                            GEO & AEO for <span className="text-[#ff6a00]">high-intent industries.</span>
                        </h2>
                        <p className="max-w-[760px] text-[18px] leading-relaxed text-[#686868]">The framework adapts to the way your customers research, compare and make decisions.</p>

                        <div className="mt-[30px] flex flex-wrap gap-[10px]">
                            {industries.map((industry, index) => (
                                <motion.span
                                    key={industry}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={viewport}
                                    transition={{ ...sectionTransition, delay: index * 0.04 }}
                                    whileHover={{ y: -4, backgroundColor: orange, color: '#fff', borderColor: orange }}
                                    className="rounded-full border border-[#dedede] bg-white px-[15px] py-[11px] text-[14px] font-bold transition-colors duration-300"
                                >
                                    {industry}
                                </motion.span>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={viewport}
                            transition={{ ...sectionTransition, delay: 0.15 }}
                            whileHover={{ y: -5 }}
                            className="relative mt-[46px] overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#ff6a00,#ff8a2a_60%,#ffb36f)] p-[30px] text-white after:absolute after:bottom-[-70px] after:right-[18px] after:font-bold after:text-[230px] after:leading-none after:text-[rgba(255,255,255,0.13)] after:content-['AI'] md:p-[44px]"
                        >
                            <h3 className="relative z-10 mb-3 max-w-[800px] text-[clamp(30px,4vw,48px)] font-bold leading-[1.05] tracking-[-0.04em]">Your customers are already asking AI what to buy, who to trust and which company to choose.</h3>
                            <p className="relative z-10 mb-6 max-w-[680px] text-[#fff3e9]">Build a search presence that gives both people and machines better reasons to understand and trust your brand.</p>
                            <motion.a whileHover={{ y: -3, scale: 1.02 }} className="relative z-10 inline-flex items-center justify-center gap-2.5 rounded-full border border-transparent bg-white px-[23px] py-[15px] font-extrabold text-[#1d1d1d] transition-colors duration-300 hover:bg-[#1d1d1d] hover:text-white" href="/contact-us/">
                                Request Your AI Visibility Audit →
                            </motion.a>
                        </motion.div>
                    </div>
                </MotionSection>

                <MotionSection className="py-10 md:py-14">
                    <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8 xl:px-10">
                        <Badge>FAQs</Badge>
                        <h2 className="my-[18px] text-[34px] leading-[1.05] tracking-[-0.04em] md:text-[clamp(34px,4vw,56px)]">
                            Questions about <span className="text-[#ff6a00]">GEO & AEO.</span>
                        </h2>

                        <div className="mt-[34px] grid gap-3">
                            {faqs.map(([question, answer], index) => (
                                <motion.details
                                    key={question}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={viewport}
                                    transition={{ ...sectionTransition, delay: index * 0.06 }}
                                    className="group rounded-[18px] border border-[#ece8e3] bg-white px-5 transition-colors duration-300 hover:border-[#ff6a00] hover:bg-[#ff6a00] open:bg-[#ff6a00]"
                                >
                                    <summary className="relative cursor-pointer list-none py-5 pr-9 font-extrabold transition-colors duration-300 group-hover:text-white group-open:text-white">
                                        {question}
                                        <span className="absolute right-0 top-[14px] text-[26px] text-[#ff6a00] transition-colors duration-300 group-hover:text-white group-open:text-white">+</span>
                                    </summary>
                                    <p className="m-0 mb-5 max-w-[900px] leading-relaxed text-[#686868] transition-colors duration-300 group-open:text-white">{answer}</p>
                                </motion.details>
                            ))}
                        </div>
                    </div>
                </MotionSection>
            </main>

            <Footer />
        </div>
    );
}
