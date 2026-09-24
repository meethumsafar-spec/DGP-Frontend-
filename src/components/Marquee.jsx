import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const items = [
  "Local SEO",
  "Web Design & Development",
  "PPC (Google Ads)",
  "Social Media Marketing",
  "Link Building",
  "Content Marketing",
];

export default function Marquee({ triggerRef }) {
  const marqueeRef = useRef(null);

  /*
   * Track scroll progress of the hero trigger container
   */
  const { scrollYProgress } = useScroll({
    target: triggerRef,
    offset: ["start start", "end end"],
  });

  /*
   * Move marquee from bottom (-25px) -> center (-42vh) during scroll
   */
  const y = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    ["0vh", "-42vh", "-42vh"]
  );

  /*
   * Straighten the marquee angle during scroll
   */
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    [2.5, 0, 0]
  );

  /*
   * Scroll-Driven Horizontal Translation:
   * Translates text smoothly from 0% to -50% along x-axis based on scroll.
   */
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  /*
   * Duplicated items list for uninterrupted horizontal looping
   */
  const content = [
    ...items,
    ...items,
    ...items,
    ...items,
    ...items,
  ];

  return (
    <motion.div
      ref={marqueeRef}
      style={{
        y,
        rotate,
      }}
      className="
        pointer-events-none
        absolute
        bottom-[-25px]
        left-[-2%]
        z-40
        w-[104%]
        overflow-hidden
        border-y-2
        border-dashed
        border-white
        bg-[#ff6500]
        py-2
      "
    >
      <motion.div
        style={{ x }}
        className="
          flex
          w-max
          items-center
          whitespace-nowrap
          will-change-transform
        "
      >
        {content.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="
              flex
              shrink-0
              items-center
              px-3
              text-[13px]
              font-medium
              tracking-wide
              text-white
              sm:px-4
              sm:text-[15px]
              md:px-5
              md:text-[16px]
              lg:text-[17px]
            "
          >
            <span>{item}</span>
            <span className="ml-4">•</span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}