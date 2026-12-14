import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ResumeSheet from "@/components/sections/resume/ResumeSheet";
import StructuredData from "@/components/seo/StructuredData";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/lib/profile";
import { resumeGraph } from "@/lib/structured-data";

const DISPLAY = "var(--font-anton), 'Arial Black', Impact, sans-serif";

const description =
  "Adith Manikonda's one-page resume: backend and systems work, internships at IIT Hyderabad and Matrix Capital, projects, patents and awards. Download the PDF.";

export const metadata: Metadata = pageMetadata({
  title: "Adith Manikonda Resume (PDF)",
  absolute: true,
  description,
  path: "/resume",
  markdown: "/resume.md",
  type: "profile",
  keywords: [
    "Adith Manikonda resume",
    "Adith Manikonda CV",
    "Adith resume",
    "Ad1th resume",
  ],
});

const { resume } = profile;

/** "2026-12-12" -> "12 Dec 2026", without depending on the server's locale. */
function humanDate(iso: string) {
  const [y, m, d] = iso.split("-");
  const month = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[
    Number(m) - 1
  ];
  return `${Number(d)} ${month} ${y}`;
}

/** Receipt-style spec lines: label, dotted leader, value. */
const SPECS: [string, string][] = [
  ["Pages", String(resume.pages)],
  ["Paper", resume.paper],
  ["Format", "PDF, real text"],
  ["Size", resume.size],
  ["Updated", humanDate(resume.updated)],
];

/**
 * The resume, previewed as a sheet taped to the page, with the download
 * one click away. The PDF itself is the source of truth; this page only
 * frames it, and /about carries the same facts as HTML.
 */
export default function ResumePage() {
  return (
    <main
      id="main"
      className="relative min-h-screen overflow-hidden bg-[#F0EBE0] px-6 pb-28 pt-24 text-[#111] sm:px-10 lg:px-16"
    >
      <StructuredData data={resumeGraph(description)} />

      {/* Cutting-mat grid behind everything. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17,17,17,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(17,17,17,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/*
        Three blocks: intro and buttons, the sheet, then the details. Below
        1280px they stack in that order, so the preview comes right after the
        download; wider, the sheet takes the right column. (At 1024px a
        640px sheet would leave the heading about 180px.)
      */}
      <div className="relative mx-auto grid max-w-6xl gap-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,640px)] xl:grid-rows-[auto_1fr] xl:gap-x-20 xl:gap-y-14">
        {/* ── Words and buttons ─────────────────────────────────────── */}
        <div className="xl:col-start-1 xl:row-start-1">
          <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Resume" }]} />

          <h1
            className="mt-8 uppercase leading-[0.86]"
            style={{ fontFamily: DISPLAY, fontSize: "clamp(64px, 11vw, 124px)" }}
          >
            <span className="block">Adith&apos;s</span>
            <span
              className="block text-transparent [-webkit-text-stroke:2px_#111] md:[-webkit-text-stroke:3px_#111]"
            >
              Resume<span className="text-[#E8420A]" style={{ WebkitTextStroke: "0" }}>.</span>
            </span>
          </h1>

          <span aria-hidden="true" className="mt-7 block h-[8px] w-[54px] bg-[#A9B26E]" />

          <p className="mt-6 max-w-md font-mono text-base font-bold leading-[1.5] sm:text-lg">
            Two internships, a SQL engine and a screen streamer. Somehow it all
            fits on A4.
          </p>

          {/* Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
            <a
              href={resume.path}
              download={resume.fileName}
              className="group relative block h-[64px] w-[260px] outline-none"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-[8px] translate-y-[8px] border-[4px] border-[#111] bg-[#E8420A]"
              />
              <span className="absolute inset-0 flex items-center justify-center gap-4 border-[4px] border-[#111] bg-[#CFDE00] transition-transform duration-150 ease-out group-hover:-translate-x-[3px] group-hover:-translate-y-[3px] group-active:translate-x-[2px] group-active:translate-y-[2px] group-focus-visible:outline group-focus-visible:outline-[3px] group-focus-visible:outline-offset-4 group-focus-visible:outline-[#111]">
                <span
                  className="text-[20px] font-black uppercase tracking-[-0.03em]"
                  style={{ fontFamily: "var(--font-archivo), sans-serif" }}
                >
                  Download PDF
                </span>
                <ArrowDown
                  aria-hidden="true"
                  size={24}
                  strokeWidth={3.5}
                  className="motion-safe:group-hover:animate-[resume-dip_280ms_cubic-bezier(0.22,1,0.36,1)_1]"
                />
              </span>
            </a>

            {/* Secondary: a plain link, so the download is the one button. */}
            <a
              href={resume.path}
              target="_blank"
              rel="noopener"
              className="group inline-flex min-h-[44px] items-center gap-2 self-center text-[16px] uppercase tracking-[-0.02em] underline decoration-[3px] underline-offset-[6px] outline-none transition-colors hover:text-[#E8420A] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#E8420A]"
              style={{ fontFamily: "var(--font-archivo), sans-serif" }}
            >
              Open PDF
              <ArrowUpRight
                aria-hidden="true"
                size={20}
                strokeWidth={3.25}
                className="transition-transform duration-200 group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
              />
            </a>
          </div>
        </div>

        {/* ── The sheet ─────────────────────────────────────────────── */}
        <div className="relative pr-4 pt-6 xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:pr-0">
          <ResumeSheet />
        </div>

        {/* ── Details ───────────────────────────────────────────────── */}
        <div className="sm:flex sm:items-end sm:gap-12 xl:col-start-1 xl:row-start-2 xl:block">
          {/* Spec receipt */}
          <dl className="max-w-sm sm:min-w-[300px] sm:flex-1 border-[3px] border-[#111] bg-[#FFFDF5] px-5 py-4 font-mono text-[13px] uppercase tracking-[0.08em] shadow-[6px_6px_0_0_#111]">
            {SPECS.map(([term, value]) => (
              <div key={term} className="flex items-baseline gap-2 py-[3px]">
                <dt className="shrink-0 text-[#111]/60">{term}</dt>
                <span
                  aria-hidden="true"
                  className="min-w-4 flex-1 translate-y-[-3px] border-b-[2px] border-dotted border-[#111]/30"
                />
                <dd className="shrink-0 font-bold">{value}</dd>
              </div>
            ))}
          </dl>

          <p
            className="mt-10 max-w-sm -rotate-3 text-[28px] leading-[1.05] text-[#A14A32] sm:mt-0 sm:pb-2 xl:mt-10 xl:pb-0"
            style={{ fontFamily: "var(--font-note), cursive" }}
          >
            The long version lives on the{" "}
            <Link
              href="/about"
              className="underline decoration-[2px] underline-offset-4 hover:text-[#E8420A]"
            >
              About page &rarr;
            </Link>
          </p>
        </div>
      </div>

      <style>{`@keyframes resume-dip{50%{transform:translateY(5px)}}`}</style>
    </main>
  );
}
