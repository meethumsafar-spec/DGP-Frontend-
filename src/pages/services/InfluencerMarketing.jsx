import { Link } from "react-router-dom";

const phases = [
  ["Set the brief", "Define the audience, campaign objective, key message, deliverables, timing, and success measures."],
  ["Find the right creators", "Shortlist creators based on audience fit, content quality, engagement patterns, and brand alignment."],
  ["Coordinate the campaign", "Manage outreach, agreements, product logistics, content review, disclosure reminders, and publishing dates."],
  ["Learn from results", "Review reach, engagement, traffic, and conversions against the campaign goals, then document what to improve."],
];

export default function InfluencerMarketing() {
  return <article className="min-w-0 space-y-8">
    <section className="rounded-2xl bg-[#05091b] px-6 py-8 text-white sm:px-9 sm:py-10"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#ff6500]">Influencer marketing</p><h2 className="mt-3 max-w-3xl text-2xl font-black sm:text-3xl">Partner with creators your audience already trusts.</h2><p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">We plan creator campaigns that connect your brand with relevant communities through clear briefs, thoughtful partnerships, and measurable goals. From a first product seeding effort to a coordinated campaign, we help manage the details from shortlist to report.</p><Link to="/contact-us" className="mt-6 inline-flex rounded-full bg-[#ff6500] px-5 py-3 text-sm font-bold text-white hover:bg-orange-600">Discuss a creator campaign</Link></section>
    <section><h2 className="text-xl font-bold sm:text-2xl">A considered campaign from start to finish</h2><div className="mt-5 space-y-3">{phases.map(([title, description], i) => <div key={title} className="flex gap-4 rounded-xl border border-gray-200 p-5"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-black text-[#ff6500]">{i + 1}</span><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-gray-600">{description}</p></div></div>)}</div></section>
    <section className="grid gap-4 sm:grid-cols-2"><div className="rounded-xl bg-orange-50 p-5"><h2 className="font-bold">Creator fit comes first</h2><p className="mt-2 text-sm leading-6 text-gray-700">We consider audience relevance, tone, content quality, and campaign context alongside reach. A good partnership should feel useful and credible to the people it is meant to reach.</p></div><div className="rounded-xl bg-gray-50 p-5"><h2 className="font-bold">Clear and responsible collaboration</h2><p className="mt-2 text-sm leading-6 text-gray-700">Campaign plans include agreed deliverables, review windows, usage expectations, and clear disclosure of paid partnerships in line with applicable platform and local requirements.</p></div></section>
  </article>;
}
