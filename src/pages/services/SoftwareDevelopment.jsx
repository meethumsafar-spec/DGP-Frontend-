import { Link } from "react-router-dom";

const capabilities = [
  ["Product discovery", "We turn business goals into a clear product scope, user journeys, technical plan, and delivery roadmap."],
  ["Custom web platforms", "We build responsive portals, dashboards, internal tools, and customer-facing applications around your workflows."],
  ["APIs and integrations", "We connect your product with payment providers, CRMs, analytics, and the other systems your team relies on."],
  ["Modernization and support", "We improve existing software with thoughtful upgrades, performance work, security fixes, and ongoing maintenance."],
];

const steps = ["Discover requirements and users", "Plan architecture and milestones", "Design, build, and review in iterations", "Launch, measure, and improve"];

export default function SoftwareDevelopment() {
  return <article className="min-w-0 space-y-8">
    <section className="rounded-2xl bg-[#05091b] px-6 py-8 text-white sm:px-9 sm:py-10">
      <p className="text-xs font-bold uppercase tracking-[.18em] text-[#ff6500]">Software development</p>
      <h2 className="mt-3 max-w-3xl text-2xl font-black sm:text-3xl">Build software that makes work simpler and growth easier.</h2>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">Digital Growth Partner designs and develops reliable web software around the way your customers and team actually work. From a first product release to a mature platform, we help you plan, build, and improve with a practical, transparent process.</p>
      <Link to="/contact-us" className="mt-6 inline-flex rounded-full bg-[#ff6500] px-5 py-3 text-sm font-bold text-white hover:bg-orange-600">Discuss your project</Link>
    </section>
    <section><h2 className="text-xl font-bold sm:text-2xl">Software services for your next stage</h2><p className="mt-2 text-sm leading-6 text-gray-600">Start with a focused feature or bring us a broader product challenge. We shape the work to your users, timeline, and available resources.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">{capabilities.map(([title, description], i) => <div key={title} className="rounded-xl border border-gray-200 p-5"><span className="text-xs font-bold text-[#ff6500]">0{i + 1}</span><h3 className="mt-2 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-gray-600">{description}</p></div>)}</div>
    </section>
    <section className="rounded-xl bg-orange-50 p-5 sm:p-7"><h2 className="text-xl font-bold">A clear path from idea to launch</h2><ol className="mt-4 grid gap-3 sm:grid-cols-2">{steps.map((step, i) => <li key={step} className="flex gap-3 rounded-lg bg-white p-4"><span className="font-black text-[#ff6500]">0{i + 1}</span><span className="text-sm font-semibold">{step}</span></li>)}</ol></section>
    <section><h2 className="text-xl font-bold">Made for measurable progress</h2><p className="mt-2 text-sm leading-6 text-gray-600">We prioritize useful releases, maintainable code, accessibility, performance, and secure handling of data. You get regular demos and a shared view of decisions, risks, and next steps.</p><Link to="/contact-us" className="mt-5 inline-flex items-center rounded-full bg-[#05091b] px-5 py-3 text-sm font-bold text-white hover:bg-[#ff6500]">Tell us what you want to build <span className="ml-2" aria-hidden="true">→</span></Link></section>
  </article>;
}
