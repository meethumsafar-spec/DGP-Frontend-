import { useState } from "react";
import {
  FaChevronRight,
  FaPlus,
} from "react-icons/fa6";
import contentMarketingImage from "../../assets/img-my/02.jpg";


const faqs = [
  {
    question: "How long does it take to see results from content marketing?",
    answer:
      "Content marketing is a long-term strategy. Initial improvements can often be seen within a few months, while stronger organic visibility, traffic, and lead growth typically develop through consistent publishing and optimization.",
  },
  {
    question: "Will you create all the content?",
    answer:
      "Yes. Our content marketing service can cover research, strategy, writing, editing, SEO optimization, visual content planning, publishing, and ongoing performance analysis.",
  },
  {
    question: "Can you write content for my specific industry?",
    answer:
      "Yes. We research your industry, competitors, audience, products, and search intent to create content that is relevant to your business and customers.",
  },
  {
    question: "Do you also promote the content?",
    answer:
      "Yes. Content promotion can include social media distribution, internal linking, outreach, email marketing, digital PR, and other suitable channels depending on your goals.",
  },
];

const ContentMarketing = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
<article className="min-w-0">
            {/* INTRO */}
            <section>
              <h2 className="text-xl font-bold leading-tight text-[#171717] sm:text-2xl">
                Boost Your Online Presence with Strategic Content Marketing
              </h2>

              <p className="mt-3 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                Content marketing isn't just about writing blogs or posting on
                social media—it's about delivering valuable, consistent, and
                targeted content that connects with your audience, builds
                trust, and drives measurable results.
              </p>

              <p className="mt-3 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                At <strong className="text-gray-800">Digital Growth Partner</strong>,
                we combine creativity, data-driven strategy, and SEO expertise
                to create content that works as a 24/7 growth engine for your
                brand.
              </p>
            </section>

            {/* MAIN IMAGE */}
            <div className="mt-6 overflow-hidden">
              <img
                src={contentMarketingImage}
                alt="Content marketing strategy and digital growth"
                className="h-[240px] w-full object-cover object-bottom sm:h-[360px] lg:h-[430px]"
              />
            </div>

            {/* WHY CONTENT MARKETING */}
            <section className="mt-7">
              <h2 className="text-xl font-bold sm:text-2xl">
                Why Content Marketing is Essential for Your Business
              </h2>

              <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                <li>
                  <strong className="text-gray-800">
                    Establishes Authority &amp; Credibility
                  </strong>
                  <br />
                  Well-researched, insightful content positions your brand as a
                  trusted leader in your industry.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Improves SEO Performance
                  </strong>
                  <br />
                  Search engines prioritize websites that regularly publish
                  fresh, relevant, and keyword-optimized content.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Drives Qualified Traffic
                  </strong>
                  <br />
                  Engaging content attracts visitors who are already interested
                  in what you offer, increasing conversion potential.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Nurtures Leads Through the Sales Funnel
                  </strong>
                  <br />
                  From awareness to decision-making, strategic content guides
                  prospects at every stage.
                </li>

                <li>
                  <strong className="text-gray-800">Long-Term Value</strong>
                  <br />
                  Unlike paid ads that stop working when you stop paying,
                  high-quality content continues to bring traffic and leads for
                  months or even years.
                </li>
              </ul>
            </section>

            {/* PROCESS */}
            <section className="mt-7">
              <h2 className="text-xl font-bold sm:text-2xl">
                Our Content Marketing Process
              </h2>

              <ol className="mt-3 list-decimal space-y-2 pl-5 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                <li>
                  <strong className="text-gray-800">
                    In-Depth Research &amp; Strategy
                  </strong>
                  <br />
                  We begin by understanding your business, audience, and goals.
                  Using tools like SEMrush, Ahrefs, and Google Trends, we
                  identify high-value keywords, trending topics, and content
                  gaps in your niche.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Content Calendar Planning
                  </strong>
                  <br />
                  We create a monthly or quarterly content calendar that aligns
                  with your campaigns, product launches, and seasonal trends.
                </li>

                <li>
                  <strong className="text-gray-800">Content Creation</strong>
                  <br />
                  Our expert writers and designers create a mix of formats:
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    <li>Blog posts &amp; articles</li>
                    <li>Website copy</li>
                    <li>Infographics</li>
                    <li>Case studies</li>
                    <li>Social media content</li>
                    <li>E-books &amp; guides</li>
                    <li>Video scripts</li>
                  </ul>
                </li>

                <li>
                  <strong className="text-gray-800">SEO Optimization</strong>
                  <br />
                  Every piece is optimized for:
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    <li>Target keywords &amp; semantic variations</li>
                    <li>Meta titles &amp; descriptions</li>
                    <li>Internal linking structure</li>
                    <li>Readability &amp; engagement metrics</li>
                  </ul>
                </li>

                <li>
                  <strong className="text-gray-800">
                    Multi-Channel Distribution
                  </strong>
                  <br />
                  We publish and promote content across:
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    <li>Your website/blog</li>
                    <li>Social media platforms</li>
                    <li>Email newsletters</li>
                    <li>Guest posts &amp; partnerships</li>
                    <li>Industry forums &amp; communities</li>
                  </ul>
                </li>

                <li>
                  <strong className="text-gray-800">
                    Engagement &amp; Outreach
                  </strong>
                  <br />
                  We boost reach by collaborating with influencers, sharing in
                  niche groups, and using PR outreach for high-value content
                  pieces.
                </li>

                <li>
                  <strong className="text-gray-800">
                    Performance Tracking &amp; Optimization
                  </strong>
                  <br />
                  Using analytics tools, we track metrics like traffic,
                  rankings, engagement, and conversions. This data helps us
                  refine strategies for continuous improvement.
                </li>
              </ol>
            </section>

            {/* BENEFITS */}
            <section className="mt-7">
              <h2 className="text-xl font-bold sm:text-2xl">
                Benefits of Choosing Our Content Marketing Services
              </h2>

              <p className="mt-3 text-xs font-semibold text-gray-800 sm:text-sm">
                Benefit:
              </p>

              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                <li>Consistent Brand Messaging</li>
                <li>Higher Search Rankings</li>
                <li>Increased Website Engagement</li>
                <li>Better Lead Nurturing</li>
                <li>Long-Term ROI</li>
              </ul>

              <p className="mt-3 text-xs font-semibold text-gray-800 sm:text-sm">
                Impact on Your Business
              </p>

              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                <li>Builds trust and strengthens brand identity</li>
                <li>Improves visibility for targeted keywords</li>
                <li>Keeps visitors on your site longer</li>
                <li>Converts prospects into paying customers</li>
                <li>Generates results months after publication</li>
              </ul>
            </section>

            {/* FINAL CTA */}
            <section className="mt-7">
              <h2 className="text-xl font-bold sm:text-2xl">
                Let’s Tell Your Brand Story the Right Way
              </h2>

              <p className="mt-3 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                Content is the foundation of your digital presence. With the
                right strategy, it can generate traffic, leads, and
                sales—without relying solely on paid ads.
              </p>
            </section>
          </article>
{/* FAQ */}
      <section className="mx-auto max-w-[1400px] px-4 pb-8 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-[#ff6500] sm:text-2xl">
          Frequently Asked Questions
        </h2>

        <div className="mt-3 space-y-2">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-md bg-[#f1f1f1]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="flex w-full items-center gap-3 px-3 py-3 text-left text-[10px] font-medium text-gray-700 sm:px-4 sm:text-xs"
                  aria-expanded={isOpen}
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center text-gray-700">
                    <FaPlus
                      className={`text-[9px] transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </span>

                  <span className="flex-1">{faq.question}</span>

                  <FaChevronRight
                    className={`text-[9px] transition-transform duration-200 ${
                      isOpen ? "rotate-90 text-[#ff6500]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-white px-10 pb-4 pt-3 text-[10px] leading-5 text-gray-600 sm:text-xs">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default ContentMarketing;