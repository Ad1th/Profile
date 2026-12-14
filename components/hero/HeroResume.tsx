"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { easings } from "@/lib/motion";

/**
 * The third button in the hero row: a sheet of paper with a dog-eared
 * corner and "CV" on it, so it reads as a document before anyone reads the
 * label. Same offset-shadow language as VIEW WORK and GitHub; white paper
 * instead of cream so it does not look like a second GitHub square.
 *
 * Hover peels the corner further and lifts the sheet; the shadow block
 * stays put, like the other two. Links to /resume, which previews the PDF
 * and offers the download.
 */
export default function HeroResume({
  size,
  border = 4,
  offset = 9,
  delay = 0.76,
}: {
  size: number;
  border?: number;
  offset?: number;
  /** Entrance delay in seconds; lands just after the GitHub square. */
  delay?: number;
}) {
  const reduce = useReducedMotion();
  // The fold scales with the button: about a fifth of its side at rest.
  const fold = Math.round(size * 0.22);
  const peel = Math.round(size * 0.3);

  return (
    <motion.div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: easings.primary }}
    >
      {/* Offset shadow: same cut-corner outline as the sheet, in flame. */}
      <motion.svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        viewBox={`0 0 ${size} ${size}`}
        style={{ zIndex: 0 }}
        initial={{ x: 0, y: 0, opacity: 0 }}
        animate={{ x: offset, y: offset, opacity: 1 }}
        transition={{ duration: 0.42, delay: delay + 0.3, ease: easings.primary }}
      >
        <path
          d={sheetPath(size, fold, border)}
          fill="#E8420A"
          stroke="#111"
          strokeWidth={border}
          strokeLinejoin="miter"
        />
      </motion.svg>
      <motion.div
        className="absolute inset-0"
        style={{ zIndex: 1 }}
        // whileTap makes Motion add tabIndex=0; the link inside takes focus.
        tabIndex={-1}
        initial="rest"
        animate="rest"
        whileHover={reduce ? undefined : "hover"}
        whileTap={reduce ? undefined : "tap"}
        variants={{
          rest: { x: 0, y: 0, rotate: 0 },
          hover: { x: -offset / 2, y: -offset / 2, rotate: -3 },
          tap: { x: 1, y: 1, rotate: 0 },
        }}
        transition={{ duration: 0.18, ease: easings.editorial }}
      >
        <Link
          href="/resume"
          aria-label="Resume"
          title="Resume (PDF)"
          className="relative flex h-full w-full flex-col items-center justify-center text-[#111] outline-none focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#CFDE00]"
        >
          {/* The sheet: border drawn by an SVG so the folded corner keeps it. */}
          <motion.svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            viewBox={`0 0 ${size} ${size}`}
          >
            <motion.path
              fill="#FFFDF5"
              stroke="#111"
              strokeWidth={border}
              strokeLinejoin="miter"
              variants={{
                rest: { d: sheetPath(size, fold, border) },
                hover: { d: sheetPath(size, peel, border) },
                tap: { d: sheetPath(size, fold, border) },
              }}
              transition={{ duration: 0.22, ease: easings.paper }}
            />
            {/* The flap: the corner folded down onto the page. */}
            <motion.path
              fill="#E5DED2"
              stroke="#111"
              strokeWidth={border}
              strokeLinejoin="miter"
              variants={{
                rest: { d: flapPath(size, fold, border) },
                hover: { d: flapPath(size, peel, border) },
                tap: { d: flapPath(size, fold, border) },
              }}
              transition={{ duration: 0.22, ease: easings.paper }}
            />
          </motion.svg>

          <span
            aria-hidden="true"
            className="relative leading-none"
            style={{
              fontFamily: "var(--font-anton), 'Arial Black', Impact, sans-serif",
              fontSize: Math.round(size * 0.38),
              letterSpacing: "0",
              marginTop: Math.round(size * 0.1),
              marginRight: Math.round(size * 0.08),
            }}
          >
            CV
          </span>
          <span
            aria-hidden="true"
            className="relative font-mono font-bold uppercase leading-none"
            style={{
              fontSize: Math.max(8, Math.round(size * 0.13)),
              letterSpacing: "0.14em",
              marginTop: Math.round(size * 0.05),
              marginRight: Math.round(size * 0.08),
              color: "#A14A32",
            }}
          >
            PDF
          </span>
        </Link>
      </motion.div>
    </motion.div>
  );
}

/** The page outline with its top-right corner cut off at `fold`. */
function sheetPath(size: number, fold: number, border: number) {
  const h = border / 2;
  const s = size - h;
  return `M ${h} ${h} L ${s - fold} ${h} L ${s} ${h + fold} L ${s} ${s} L ${h} ${s} Z`;
}

/** The folded-down triangle that sits inside the cut corner. */
function flapPath(size: number, fold: number, border: number) {
  const h = border / 2;
  const s = size - h;
  return `M ${s - fold} ${h} L ${s - fold} ${h + fold} L ${s} ${h + fold} Z`;
}
