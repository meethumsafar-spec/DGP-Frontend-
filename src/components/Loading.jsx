import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* ==================================================================== */
/*  DGP — Digital Growth Partner : logo-reveal loading screen           */
/*                                                                       */
/*  What it does (same sequence as the reference video):                 */
/*   1. an orange ring draws itself with a glowing head                  */
/*   2. ring grows thicker, then shrinks to a point                      */
/*   3. the DGP logo outline draws, then fills with orange + a sheen     */
/*   4. the logo HOLDS (with a repeating sheen) until your app is ready  */
/*   5. a ring appears around the logo, the logo blurs out, and orange   */
/*      floods the whole screen  ->  onComplete()                        */
/*                                                                       */
/*  Props                                                                */
/*   ready       boolean  default true. Pass false while your data is    */
/*               still loading; the logo holds until it becomes true.    */
/*   onComplete  function called when the orange flood has covered       */
/*               the screen (unmount the loader here).                   */
/*                                                                       */
/*  Works on desktop + mobile: the SVG viewBox adapts to the screen      */
/*  shape, so the logo is always centred and sized to fit.               */
/* ==================================================================== */

/* ---------- brand ---------- */
const ORANGE = "#f26d27";
const ORANGE_L = "#ff8f3f";
const ORANGE_D = "#e85a16";

/* ---------- your logo, traced to vector (597 x 445) ---------- */
const LOGO_W = 597;
const LOGO_H = 445;
const LOGO_S = 0.68; // logo scale inside the stage
const LOGO_PATHS = [
  "M567.0 193.5 L559.5 188.5 L550.2 184.2 L539.2 181.2 L531.8 180.2 L496.0 179.0 L455.8 179.0 L433.0 180.0 L424.5 181.0 L416.0 183.0 L410.0 185.0 L401.0 189.2 L391.2 196.0 L385.8 201.2 L381.5 206.2 L376.2 214.5 L372.2 223.8 L370.0 232.0 L369.0 240.8 L368.0 280.8 L368.0 386.2 L368.8 444.8 L416.8 444.8 L416.2 311.0 L417.2 249.0 L418.0 240.0 L419.5 236.5 L423.8 232.2 L428.8 229.8 L435.8 228.0 L443.2 227.2 L457.5 227.2 L470.2 228.0 L514.2 228.0 L527.8 229.0 L534.5 230.8 L537.8 232.5 L540.2 234.8 L542.8 239.0 L543.5 241.5 L544.8 250.8 L544.0 311.0 L542.8 321.0 L539.8 327.8 L537.5 330.0 L534.2 331.8 L530.5 332.8 L525.5 333.2 L437.5 333.5 L437.0 334.0 L436.8 380.0 L437.5 381.5 L467.5 382.5 L503.2 382.5 L523.5 381.8 L536.2 380.5 L541.5 379.5 L550.5 376.8 L560.0 372.2 L568.0 367.0 L578.0 357.2 L583.5 349.2 L587.5 341.0 L590.8 330.0 L591.8 323.8 L592.8 309.8 L593.0 294.5 L592.8 265.2 L591.8 246.5 L589.5 228.8 L587.5 222.0 L584.8 215.5 L580.8 208.5 L576.8 203.0Z",
  "M345.8 0.0 L271.0 0.0 L271.0 136.5 L270.2 137.2 L260.8 135.0 L247.5 133.0 L218.8 131.0 L99.2 131.2 L86.2 132.0 L79.0 133.0 L69.8 135.0 L60.5 138.2 L52.5 142.2 L46.2 146.2 L39.5 151.5 L33.2 157.2 L24.5 167.0 L19.0 174.2 L11.2 187.0 L7.0 196.8 L3.0 210.8 L1.2 221.2 L0.8 228.5 L0.0 230.2 L0.0 328.2 L0.8 332.2 L2.0 351.5 L4.0 363.8 L6.0 371.8 L10.0 383.2 L14.2 392.0 L20.8 402.2 L28.5 411.8 L35.5 418.8 L44.2 425.8 L53.8 431.5 L65.8 436.5 L78.2 439.8 L92.0 441.8 L106.5 442.8 L147.2 443.0 L172.8 443.8 L222.0 443.8 L245.8 442.5 L261.0 440.8 L271.8 438.5 L283.8 434.5 L294.8 429.5 L306.2 422.5 L313.2 417.0 L321.5 408.8 L327.5 401.0 L332.5 392.8 L338.5 379.0 L342.8 364.2 L345.8 346.2 L347.2 323.2 L347.2 298.5 L345.5 244.0 L345.8 218.8 L345.5 218.2 L271.8 218.0 L271.0 217.2 L271.0 177.8 L271.8 177.0 L344.8 177.0 L345.8 176.2Z",
  "M265.8 178.0 L266.8 179.2 L266.5 217.2 L265.5 218.0 L106.5 218.0 L98.8 219.2 L96.0 220.2 L92.8 222.5 L90.0 227.0 L89.0 231.0 L88.5 236.5 L89.0 344.8 L90.0 349.2 L92.0 352.8 L94.0 354.5 L99.2 356.5 L109.8 357.5 L177.8 358.0 L217.8 357.8 L227.2 357.2 L228.0 356.5 L228.0 315.2 L227.5 308.5 L204.5 308.2 L153.2 309.2 L136.5 309.0 L123.2 307.5 L122.0 306.5 L122.5 268.8 L123.0 268.0 L142.0 267.0 L244.5 267.5 L254.8 269.0 L259.0 270.8 L261.5 272.5 L265.2 277.0 L267.8 284.0 L268.5 290.5 L268.8 371.8 L267.0 383.8 L266.0 386.8 L263.0 391.8 L259.5 394.8 L255.0 396.8 L248.5 398.0 L244.0 398.2 L182.2 397.8 L132.8 398.5 L112.0 398.0 L97.0 396.8 L83.8 394.0 L74.2 389.5 L64.8 382.8 L58.2 375.5 L54.0 368.0 L52.0 362.5 L49.8 352.2 L48.5 335.0 L47.5 277.8 L47.8 243.0 L49.8 224.5 L52.0 214.8 L54.8 207.2 L57.8 202.0 L63.0 195.2 L71.2 187.8 L80.0 182.8 L88.8 179.8 L101.0 177.8 L112.2 177.2 L175.5 177.8 L228.5 177.0Z"
];
const LOGO_ALL = LOGO_PATHS.join(" ");

/* ---------- geometry (stage is centred on 0,0) ---------- */
const R = 225; // first ring radius
const R2 = 260; // ring that wraps the logo at the end
const ringPath = (r) =>
  `M0 ${-r}A${r} ${r} 0 1 0 0 ${r}A${r} ${r} 0 1 0 0 ${-r}Z`; // counter-clockwise from the top

/* ---------- timing (seconds) ---------- */
const INTRO = 3.4; // length of the intro; the logo holds after this
const OUTRO = 1.5; // ring + flood

/* build a framer-motion variant from { prop: [ [time, value], ... ] } */
const pad = (pts, total) => {
  const p = pts.slice();
  if (p[0][0] > 0) p.unshift([0, p[0][1]]);
  if (p[p.length - 1][0] < total) p.push([total, p[p.length - 1][1]]);
  return p;
};
const build = (spec, total) => {
  const animate = {};
  const transition = {};
  Object.entries(spec).forEach(([key, def]) => {
    const [pts, ease = "easeInOut"] = def;
    const p = pad(pts, total);
    animate[key] = p.map((x) => x[1]);
    transition[key] = { duration: total, times: p.map((x) => x[0] / total), ease };
  });
  return { ...animate, transition };
};

/* ---------- keep the stage the right shape on any screen ---------- */
const readBox = () => {
  if (typeof window === "undefined") return { vw: 1280, vh: 720 };
  const a = window.innerWidth / window.innerHeight;
  return a < 1 ? { vw: 640, vh: 640 / a } : { vw: 720 * a, vh: 720 };
};
const useStageBox = () => {
  const [box, setBox] = useState(readBox);
  useEffect(() => {
    const onResize = () => setBox(readBox());
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);
  return box;
};

const BG = "radial-gradient(circle at 50% 46%, #fbfbfb 0%, #ececed 50%, #d4d5da 100%)";

const Loading = ({ onComplete, ready = true }) => {
  const reduceMotion = useReducedMotion();
  const { vw, vh } = useStageBox();

  const [phase, setPhase] = useState("intro"); // "intro" -> "outro"
  const [introDone, setIntroDone] = useState(false);
  const [ringGone, setRingGone] = useState(false);
  const [outlineGone, setOutlineGone] = useState(false);

  const doneRef = useRef(onComplete);
  useEffect(() => {
    doneRef.current = onComplete;
  }, [onComplete]);

  /* intro clock */
  useEffect(() => {
    if (reduceMotion) return undefined;
    const ids = [
      setTimeout(() => setRingGone(true), 2000),
      setTimeout(() => setOutlineGone(true), 3200),
      setTimeout(() => setIntroDone(true), INTRO * 1000),
    ];
    return () => ids.forEach(clearTimeout);
  }, [reduceMotion]);

  /* start the outro once the intro has played AND the app is ready */
  useEffect(() => {
    if (!reduceMotion && introDone && ready && phase === "intro") setPhase("outro");
  }, [introDone, ready, phase, reduceMotion]);

  /* finish */
  useEffect(() => {
    if (phase !== "outro") return undefined;
    const id = setTimeout(() => doneRef.current && doneRef.current(), OUTRO * 1000);
    return () => clearTimeout(id);
  }, [phase]);

  /* reduced motion: just show the logo briefly */
  useEffect(() => {
    if (!reduceMotion || !ready) return undefined;
    const id = setTimeout(() => doneRef.current && doneRef.current(), 1200);
    return () => clearTimeout(id);
  }, [reduceMotion, ready]);

  /* flood must cover the screen corner to corner */
  const FS = Math.ceil(Math.hypot(vw, vh) / 2 / R2) + 1;

  const V = useMemo(
    () => ({
      ringG: {
        intro: build(
          {
            opacity: [[[0, 0], [0.05, 1], [1.75, 1], [1.9, 0]]],
            scale: [[[0, 0.85], [0.95, 1], [1.35, 0.9], [1.75, 0.47], [1.9, 0.3]]],
          },
          INTRO
        ),
      },
      ringDraw: {
        intro: build(
          {
            pathLength: [[[0, 0], [0.1, 0], [0.95, 1]]],
            strokeWidth: [[[0, 3.5], [0.95, 3.4], [1.35, 7.8], [1.75, 17]]],
          },
          INTRO
        ),
      },
      ringHead: {
        intro: build(
          {
            pathOffset: [[[0, -0.04], [0.1, -0.04], [0.95, 0.96]]],
            opacity: [[[0, 0], [0.1, 1], [0.95, 1], [1.1, 0]]],
          },
          INTRO
        ),
      },
      spark: {
        intro: build(
          {
            opacity: [[[0, 0], [0.1, 1], [0.4, 0]]],
            scale: [[[0, 0.3], [0.1, 2], [0.4, 1]]],
          },
          INTRO
        ),
      },
      logoG: {
        intro: build(
          {
            opacity: [[[0, 0], [1.7, 0], [1.75, 1]]],
            scale: [[[0, 0.94], [1.75, 0.945], [2.9, 1]], "easeOut"],
          },
          INTRO
        ),
        outro: build(
          {
            opacity: [[[0, 1], [0.4, 1], [1.0, 0]]],
            scale: [[[0, 1], [1.0, 0.96]]],
            filter: [[[0, "blur(0px)"], [0.4, "blur(0px)"], [1.0, "blur(12px)"]]],
          },
          OUTRO
        ),
      },
      fill: {
        intro: build({ opacity: [[[0, 0], [2.3, 0], [2.9, 1]]] }, INTRO),
      },
      outline: {
        intro: build(
          {
            pathLength: [[[0, 0], [1.75, 0], [2.5, 1]]],
            opacity: [[[0, 0], [1.7, 0], [1.75, 1], [2.5, 1], [3.0, 0]]],
          },
          INTRO
        ),
      },
      shadow: {
        intro: build(
          {
            opacity: [[[0, 0], [1.9, 0], [2.8, 0.8]]],
            scaleX: [[[0, 0.6], [1.9, 0.6], [2.8, 1]], "easeOut"],
          },
          INTRO
        ),
        outro: build({ opacity: [[[0, 0.8], [0.6, 0]]] }, OUTRO),
      },
      flare: {
        intro: build({ opacity: [[[0, 0], [2.0, 0], [2.8, 0.35]]] }, INTRO),
        outro: build({ opacity: [[[0, 0.35], [0.8, 0]]] }, OUTRO),
      },
      r2G: {
        outro: build(
          {
            opacity: [[[0, 0], [0.2, 1]]],
            scale: [[[0, 0.97], [0.2, 1], [0.5, 1], [1.45, FS]], "easeIn"],
          },
          OUTRO
        ),
      },
      r2Ring: {
        outro: build(
          {
            pathLength: [[[0, 0], [0.35, 1]]],
            strokeWidth: [[[0, 1.5], [0.5, 9]]],
          },
          OUTRO
        ),
      },
      r2Fill: {
        outro: build({ opacity: [[[0, 0], [0.45, 0], [0.9, 1]]] }, OUTRO),
      },
    }),
    [FS]
  );

  const logoX = -(LOGO_W * LOGO_S) / 2;
  const logoY = -(LOGO_H * LOGO_S) / 2 - 5;

  /* ---------- reduced motion: static logo ---------- */
  if (reduceMotion) {
    return (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ background: BG }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        role="status"
        aria-label="Digital Growth Partner is loading"
      >
        <svg viewBox={`0 0 ${LOGO_W} ${LOGO_H}`} style={{ width: "min(60vw, 320px)" }}>
          <defs>
            <linearGradient id="dgp-og-static" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={ORANGE_L} />
              <stop offset="1" stopColor={ORANGE_D} />
            </linearGradient>
          </defs>
          <path d={LOGO_ALL} fill="url(#dgp-og-static)" fillRule="evenodd" />
        </svg>
      </motion.div>
    );
  }

  /* ---------- full animation ---------- */
  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden select-none"
      style={{ background: BG }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      role="status"
      aria-live="polite"
      aria-label="Digital Growth Partner is loading"
    >
      <svg
        viewBox={`${-vw / 2} ${-vh / 2} ${vw} ${vh}`}
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <linearGradient id="dgp-og" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={ORANGE_L} />
            <stop offset="1" stopColor={ORANGE_D} />
          </linearGradient>
          <radialGradient id="dgp-flood" cx="50%" cy="45%" r="60%">
            <stop offset="0" stopColor="#ff8a2a" />
            <stop offset="1" stopColor={ORANGE} />
          </radialGradient>
          <linearGradient id="dgp-sheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="dgp-rainbow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffb3c8" />
            <stop offset="0.35" stopColor="#ffe9a8" />
            <stop offset="0.65" stopColor="#b9f0d2" />
            <stop offset="1" stopColor="#b3cdff" />
          </linearGradient>
          <filter id="dgp-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="dgp-soft" x="-30%" y="-300%" width="160%" height="700%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id="dgp-soft2">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <clipPath id="dgp-logo-clip">
            <path d={LOGO_ALL} fillRule="evenodd" />
          </clipPath>
        </defs>

        {/* soft rainbow flare on the right */}
        <motion.g initial={{ opacity: 0 }} animate={phase} variants={V.flare}>
          <circle
            cx="370"
            cy="0"
            r="420"
            fill="none"
            stroke="url(#dgp-rainbow)"
            strokeWidth="26"
            filter="url(#dgp-soft2)"
          />
        </motion.g>

        {/* floor shadow */}
        <motion.ellipse
          cx="0"
          cy="230"
          rx="215"
          ry="13"
          fill="#5a5a64"
          filter="url(#dgp-soft)"
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={phase}
          variants={V.shadow}
        />

        {/* 1-2. ring that draws itself */}
        {!ringGone && (
          <>
            <motion.g
              initial={{ opacity: 0, scale: 0.85 }}
              animate={phase}
              variants={V.ringG}
            >
              <g filter="url(#dgp-glow)">
                <motion.path
                  d={ringPath(R)}
                  fill="none"
                  stroke={ORANGE}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, strokeWidth: 3.5 }}
                  animate={phase}
                  variants={V.ringDraw}
                />
                <motion.path
                  d={ringPath(R)}
                  fill="none"
                  stroke="#fff6e8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.04, pathOffset: -0.04, opacity: 0 }}
                  animate={phase}
                  variants={V.ringHead}
                />
              </g>
            </motion.g>
            <motion.circle
              cx="0"
              cy={-R}
              r="4"
              fill="#ffd9b0"
              filter="url(#dgp-glow)"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={phase}
              variants={V.spark}
            />
          </>
        )}

        {/* 3-4. the logo */}
        <g transform={`translate(${logoX} ${logoY}) scale(${LOGO_S})`}>
          <motion.g
            initial={{ opacity: 0, scale: 0.94, filter: "blur(0px)" }}
            animate={phase}
            variants={V.logoG}
          >
            <motion.path
              d={LOGO_ALL}
              fill="url(#dgp-og)"
              fillRule="evenodd"
              initial={{ opacity: 0 }}
              animate={phase}
              variants={V.fill}
            />

            {/* sheen that sweeps across the logo, repeating while it holds */}
            <g clipPath="url(#dgp-logo-clip)">
              <motion.rect
                x="-120"
                y="-20"
                width="160"
                height={LOGO_H + 40}
                fill="url(#dgp-sheen)"
                style={{ skewX: -18 }}
                initial={{ x: -700 }}
                animate={{ x: 700 }}
                transition={{
                  duration: 0.8,
                  delay: 2.7,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatDelay: 1.8,
                }}
              />
            </g>

            {/* outline that draws before the fill arrives */}
            {!outlineGone && (
              <g filter="url(#dgp-glow)">
                {LOGO_PATHS.map((d, i) => (
                  <motion.path
                    key={i}
                    d={d}
                    fill="none"
                    stroke={ORANGE}
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={phase}
                    variants={V.outline}
                  />
                ))}
              </g>
            )}
          </motion.g>
        </g>

        {/* 5. ring around the logo, then the orange flood */}
        <motion.g initial={{ opacity: 0, scale: 0.97 }} animate={phase} variants={V.r2G}>
          <motion.circle
            cx="0"
            cy="0"
            r={R2 - 2}
            fill="url(#dgp-flood)"
            initial={{ opacity: 0 }}
            animate={phase}
            variants={V.r2Fill}
          />
          <motion.path
            d={ringPath(R2)}
            fill="none"
            stroke={ORANGE}
            strokeLinecap="round"
            initial={{ pathLength: 0, strokeWidth: 1.5 }}
            animate={phase}
            variants={V.r2Ring}
          />
        </motion.g>
      </svg>
    </motion.div>
  );
};

export default Loading;