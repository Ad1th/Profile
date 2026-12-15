"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { easings } from "@/lib/motion";
import { profile } from "@/lib/profile";

/**
 * The resume as a sheet of paper taped to the page: tilted, hard shadow,
 * a strip of lime tape across the top and a folded corner. It drops in and
 * the tape presses down after it lands; hover straightens it, as if picked
 * up to read. The whole sheet opens the PDF.
 */
/** The sheet with its top-right corner cut off for the fold. */
const FOLD = 30;
const CUT = `polygon(0 0, calc(100% - ${FOLD}px) 0, 100% ${FOLD}px, 100% 100%, 0 100%)`;

export default function ResumeSheet() {
  const reduce = useReducedMotion();
  const { resume } = profile;

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[640px]"
      initial={reduce ? false : { y: -36, rotate: -6, opacity: 0 }}
      animate={{ y: 0, rotate: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.15, ease: easings.primary }}
    >
      <motion.a
        href={resume.path}
        target="_blank"
        rel="noopener"
        aria-label={`Open ${profile.name}'s resume (PDF, ${resume.size}) in a new tab`}
        className="group relative block outline-none focus-visible:outline-[4px] focus-visible:outline-offset-8 focus-visible:outline-[#E8420A]"
        initial={{ rotate: -1.6 }}
        whileHover={reduce ? undefined : { rotate: 0, x: -5, y: -5 }}
        whileTap={reduce ? undefined : { x: 0, y: 0 }}
        transition={{ duration: 0.28, ease: easings.editorial }}
      >
        {/* Hard shadow as its own layer: clip-path would cut a box-shadow off. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-x-[12px] translate-y-[12px] bg-[#111] transition-transform duration-300 group-hover:translate-x-[17px] group-hover:translate-y-[17px]"
          style={{ clipPath: CUT }}
        />
        <div
          className="relative border-[3px] border-[#111] bg-white"
          style={{ clipPath: CUT }}
        >
          <Image
            src={resume.preview.path}
            alt={`${profile.name}'s one-page resume: education, experience, projects, open source, publications and patents, skills, leadership and achievements.`}
            width={resume.preview.width}
            height={resume.preview.height}
            sizes="(min-width: 1024px) 640px, 92vw"
            quality={85}
            priority
            className="block h-auto w-full"
          />
        </div>

        {/* The folded corner, drawn over the cut. */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0"
          width={FOLD}
          height={FOLD}
          viewBox={`0 0 ${FOLD} ${FOLD}`}
        >
          <path
            d={`M1.5 1.5 L1.5 ${FOLD - 1.5} L${FOLD - 1.5} ${FOLD - 1.5} Z`}
            fill="#E5DED2"
            stroke="#111"
            strokeWidth="3"
            strokeLinejoin="miter"
          />
          <path d={`M1.5 1.5 L${FOLD - 1.5} ${FOLD - 1.5}`} stroke="#111" strokeWidth="3" />
        </svg>

        {/* Masking tape across the top-left corner, clear of the name. Lands after the sheet does. */}
        <motion.span
          aria-hidden="true"
          className="absolute left-[-34px] top-[14px] block h-[34px] w-[130px] origin-left"
          style={{
            rotate: -38,
            background: "rgba(207, 222, 0, 0.82)",
            border: "2px solid rgba(17, 17, 17, 0.55)",
            // Torn ends.
            clipPath:
              "polygon(3% 0, 97% 4%, 100% 22%, 96% 45%, 100% 70%, 97% 100%, 2% 96%, 0 76%, 4% 50%, 0 26%)",
          }}
          initial={reduce ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.75, ease: easings.primary }}
        />

        {/* "Click me" stamp hanging off the bottom edge, only while hovering, so it never covers the page. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 right-8 flex rotate-[3deg] items-center gap-2 border-[3px] border-[#111] bg-[#E8420A] px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#111] opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-y-1 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          Open full PDF &#8599;
        </span>
      </motion.a>
    </motion.div>
  );
}
