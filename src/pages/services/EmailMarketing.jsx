import { Link } from "react-router-dom";

const services = [
  ["Campaign strategy", "Set goals, audience segments, cadence, and a content plan that supports the customer journey."],
  ["Email design and copy", "Create clear, mobile-friendly messages with a focused offer, useful content, and a strong next step."],
  ["Automated journeys", "Welcome, nurture, onboarding, and re-engagement flows that respond to subscriber actions."],
  ["Testing and reporting", "Review delivery, opens, clicks, conversions, and unsubscribe trends to guide ongoing improvements."],
];

export default function EmailMarketing() {
  return <article className="min-w-0 space-y-8">
    <section className="rounded-2xl bg-[#05091b] px-6 py-8 text-white sm:px-9 sm:py-10"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#ff6500]">Email marketing</p><h2 className="mt-3 max-w-3xl text-2xl font-black sm:text-3xl">Turn thoughtful emails into stronger customer relationships.</h2><p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">Reach the right people with relevant campaigns and useful automated journeys. We help your business plan, write, design, and improve email programs that earn attention and support real business goals.</p><Link to="/contact-us" className="mt-6 inline-flex rounded-full bg-[#ff6500] px-5 py-3 text-sm font-bold text-white hover:bg-orange-600">Plan an email campaign</Link></section>
    <section><h2 className="text-xl font-bold sm:text-2xl">A complete email program</h2><p className="mt-2 text-sm leading-6 text-gray-600">Whether you are starting a list or improving an established program, we build a practical plan around your audience and offer.</p><div className="mt-5 grid gap-4 sm:grid-cols-2">{services.map(([title, description], i) => <div key={title} className="rounded-xl border border-gray-200 p-5"><span className="text-xs font-bold text-[#ff6500]">0{i + 1}</span><h3 className="mt-2 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-gray-600">{description}</p></div>)}</div></section>
    <section className="rounded-xl bg-orange-50 p-5 sm:p-7"><h2 className="text-xl font-bold">Built on good subscriber practices</h2><p className="mt-2 text-sm leading-6 text-gray-700">We use permission-based lists, clear unsubscribe options, sensible sending frequency, and consistent brand design. Campaigns are reviewed for readability and tested before sending. Results depend on your audience, offer, list quality, and market.</p></section>
    <section><h2 className="text-xl font-bold">What we can help you send</h2><ul className="mt-3 grid gap-2 text-sm text-gray-700 sm:grid-cols-2">{["Product and service announcements", "Newsletters and educational content", "Lead nurture sequences", "Customer onboarding and retention", "Event and seasonal campaigns", "Re-engagement messages"].map(item => <li key={item} className="rounded-lg border border-gray-100 p-3">{item}</li>)}</ul></section>
  </article>;
}
