import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const articles = [
  {
    slug: "a-practical-guide-to-email-marketing",
    category: "Email marketing",
    title: "A practical guide to email marketing for growing businesses",
    excerpt: "Build a useful email program with clear goals, a permission-based list, and messages people want to read.",
    readTime: "5 min read",
    sections: [
      ["Start with one useful goal", "Choose the outcome you want an email to support: welcoming a new subscriber, explaining a service, sharing a useful update, or bringing a customer back. A focused goal makes the message easier to write and easier to measure."],
      ["Earn the right to send", "Invite people to subscribe and explain what they will receive. Keep signup forms clear, send at a cadence you can maintain, and make leaving the list straightforward."],
      ["Make every message easy to act on", "Use a helpful subject line, one main idea, readable paragraphs, and a clear next step. Check the message on a phone and test links before sending."],
      ["Learn and improve", "Review delivery, clicks, conversions, and unsubscribes in context. Test one change at a time, such as the opening, offer, or call to action, and use the result to guide the next campaign."],
    ],
  },
  {
    slug: "choosing-the-right-software-project",
    category: "Software development",
    title: "How to scope your first custom software project",
    excerpt: "A few practical questions can help turn a broad software idea into a focused first release.",
    readTime: "4 min read",
    sections: [
      ["Describe the problem before the product", "Write down what is difficult today, who experiences it, and how often it happens. This keeps project decisions tied to a real user need."],
      ["Choose a small first release", "List the essential tasks users must complete and distinguish them from features that can wait. A focused first version makes feedback arrive sooner and reduces avoidable complexity."],
      ["Agree on outcomes and constraints", "Discuss how success will be measured, what systems need to connect, who owns content and decisions, and what budget and timeline are realistic."],
      ["Plan for what happens after launch", "Set expectations for support, security updates, analytics, and future improvements before the first release goes live."],
    ],
  },
  {
    slug: "measuring-influencer-campaigns",
    category: "Influencer marketing",
    title: "Measure influencer campaigns beyond follower counts",
    excerpt: "Choose useful creator partnerships by looking at audience fit, content, and the campaign outcome you need.",
    readTime: "4 min read",
    sections: [
      ["Match the metric to the goal", "Awareness campaigns may prioritize relevant reach and completed views. Consideration campaigns can track saves, meaningful comments, and qualified visits. Sales campaigns need attributable conversions and a clear measurement window."],
      ["Look closely at audience fit", "Review the creator's topic, tone, audience location, and recent content. Follower count alone does not show whether a partnership will reach the people you want to serve."],
      ["Use clear campaign links", "Agree on tracking links or codes before publishing, and define how results will be reported. Keep the method consistent across creators when you plan to compare performance."],
      ["Treat the report as a learning tool", "Compare performance with the brief and costs, note which content resonated, and use those observations to shape the next test. Results vary by offer, audience, creator, and platform."],
    ],
  },
];

function BlogShell({ children }) {
  return <div className="min-h-screen bg-white text-[#171717]"><Navbar theme="dark" />{children}<Footer /></div>;
}

export default function Blog() {
  const { slug } = useParams();
  const article = articles.find(item => item.slug === slug);

  if (slug && !article) {
    return <BlogShell><main className="mx-auto max-w-3xl px-6 pb-20 pt-36"><h1 className="text-3xl font-black">Article not found</h1><Link className="mt-5 inline-block text-[#ff6500]" to="/blog">Back to the blog →</Link></main></BlogShell>;
  }

  if (article) {
    return <BlogShell><main className="mx-auto max-w-3xl px-6 pb-20 pt-36"><Link to="/blog" className="text-sm font-semibold text-[#ff6500]">← All articles</Link><p className="mt-8 text-xs font-bold uppercase tracking-[.16em] text-[#ff6500]">{article.category} · {article.readTime}</p><h1 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">{article.title}</h1><p className="mt-5 text-lg leading-8 text-gray-600">{article.excerpt}</p><div className="mt-10 space-y-8">{article.sections.map(([heading, body]) => <section key={heading}><h2 className="text-xl font-bold">{heading}</h2><p className="mt-3 leading-7 text-gray-700">{body}</p></section>)}</div><div className="mt-12 rounded-2xl bg-[#05091b] p-6 text-white sm:p-8"><h2 className="text-xl font-bold">Want help putting this into practice?</h2><p className="mt-2 text-sm leading-6 text-white/70">Tell us about your goals and we can help you plan a sensible next step.</p><Link to="/contact-us" className="mt-5 inline-flex rounded-full bg-[#ff6500] px-5 py-3 text-sm font-bold">Talk to our team</Link></div></main></BlogShell>;
  }

  return <BlogShell><main><section className="bg-[#05091b] px-6 pb-12 pt-36 text-white sm:pb-16"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#ff6500]">Ideas for digital growth</p><h1 className="mt-3 text-4xl font-black sm:text-5xl">The DGP Blog</h1><p className="mt-4 max-w-2xl text-base leading-7 text-white/70">Practical notes on software, marketing, and building a stronger online presence.</p></div></section><section className="mx-auto max-w-6xl px-6 py-12 sm:py-16"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{articles.map(item => <article key={item.slug} className="flex flex-col rounded-2xl border border-gray-200 p-6 shadow-sm"><p className="text-xs font-bold uppercase tracking-wider text-[#ff6500]">{item.category} <span className="text-gray-400">· {item.readTime}</span></p><h2 className="mt-4 text-xl font-bold leading-snug">{item.title}</h2><p className="mt-3 flex-1 text-sm leading-6 text-gray-600">{item.excerpt}</p><Link to={`/blog/${item.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#171717] hover:text-[#ff6500]">Read article <span aria-hidden="true">→</span></Link></article>)}</div></section></main></BlogShell>;
}
