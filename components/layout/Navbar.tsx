"use client";

/**
 * Navbar.tsx  (fully wired)
 *
 * Features added:
 * ─────────────────────────────────────────────────────────────────────────────
 * 1. SCROLL-TO-SECTION: each link scrolls to [data-section] element smoothly.
 *    Map: WORK → skills, ABOUT → about, CONTACT → contact
 *
 * 2. ACTIVE STATE: lime underline animates scaleX 0→1 on the active link.
 *    Driven by IntersectionObserver on data-section elements (same as dots).
 *
 * 3. BACKGROUND SNAP: transparent for first 60px of scroll, then snaps to
 *    #F0EBE0 + border. No transition — brutalist snap.
 *
 * 4. Logo click scrolls to top smoothly.
 *
 * 5. Mobile hamburger opens a full-screen overlay nav (matches brutalist style).
 *
 * 6. Every item is a real link (/#section, or a page) that JS upgrades to the
 *    smooth scroll. Crawlers, agents and no-JS readers only follow hrefs;
 *    as buttons, the nav was invisible to all three.
 */

import { useEffect, useState, useCallback, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { easings } from "@/lib/motion";

const NAV_LINKS: { label: string; section: string }[] = [
  { label: "WORK", section: "projects" },
  { label: "ABOUT", section: "about" },
  { label: "CONTACT", section: "contact" },
];

const MENU_LINKS: { label: string; section?: string; href?: string }[] = [
  { label: "HOME", section: "hero" },
  { label: "RESEARCH", href: "/research" },
  { label: "RESUME", href: "/resume" },
  { label: "ABOUT", section: "about" },
  { label: "SKILLS", section: "skills" },
  { label: "EXPERIENCE", section: "experience" },
  { label: "PROJECTS", section: "projects" },
  { label: "PATENTS", section: "patents" },
  { label: "HACKATHONS", section: "hackathons" },
  { label: "CONTACT", section: "contact" },
];

const SECTIONS = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "patents",
  "hackathons",
  "contact",
];

/**
 * The resume link: a tilted lime tag with a dog-eared corner, so it reads
 * as "the document" next to the plain section links. Straightens on hover.
 */
function ResumeTag({
  compact = false,
  current = false,
  onNavigate,
}: {
  compact?: boolean;
  /** On /resume itself. */
  current?: boolean;
  /** Closes the full-screen menu, which the tag sits above on phones. */
  onNavigate?: () => void;
}) {
  return (
    <motion.div
      // Below 360px the name needs the room; the menu and hero still link it.
      className={`pointer-events-auto relative ${compact ? "max-[359px]:hidden" : ""}`}
      // whileTap makes Motion add tabIndex=0; the link inside takes focus.
      tabIndex={-1}
      initial={{ rotate: -4 }}
      whileHover={{ rotate: 0, y: -2 }}
      whileTap={{ rotate: 0, y: 1 }}
      transition={{ duration: 0.16, ease: easings.editorial }}
    >
      <Link
        href="/resume"
        onClick={onNavigate}
        aria-current={current ? "page" : undefined}
        // The ::after pad grows the tap target to 44px without changing the tag.
        className="relative inline-flex items-center border-[2px] border-[#111] bg-[#CFDE00] text-[#111] outline-none after:absolute after:-inset-x-[6px] after:-inset-y-[9px] after:content-[''] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#E8420A]"
        style={{
          fontFamily: "var(--font-archivo), sans-serif",
          fontSize: compact ? 12 : 14,
          fontWeight: 900,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          textTransform: "uppercase",
          padding: compact ? "6px 13px 5px 8px" : "6px 16px 5px 10px",
          boxShadow: "3px 3px 0 #111",
        }}
      >
        Resume
        {/* Dog-ear: page colour outside the fold, ink inside it. */}
        <span
          aria-hidden="true"
          className="absolute"
          style={{
            top: -2,
            right: -2,
            width: compact ? 9 : 10,
            height: compact ? 9 : 10,
            background:
              "linear-gradient(225deg, #F0EBE0 0 50%, #111 50% 100%)",
          }}
        />
      </Link>
    </motion.div>
  );
}

/** Leave modified clicks (new tab, new window) to the browser. */
function isPlainClick(e: MouseEvent) {
  return !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0);
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  // ── State ──────────────────────────────────────────────────────────────
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // ── Scroll state: background snap only ────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Track independently rendered layouts so the fixed navbar sits on a
  // solid strip instead of showing page background through it.
  useEffect(() => {
    const sync = () => setIsMobile(window.innerWidth <= 1180);
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  // Escape closes the full-screen menu.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  // ── Active section via IntersectionObserver ────────────────────────────
  useEffect(() => {
    if (pathname !== "/") return;

    const els = SECTIONS.map((id) =>
      document.querySelector(`[data-section="${id}"]`),
    ).filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-section");
            if (id) setActiveSection(id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // A /#section URL (pasted, or from another page) lands on its section.
  // Sections are marked with data-section rather than id, so the browser
  // cannot resolve the hash by itself.
  useEffect(() => {
    if (pathname !== "/") return;
    const section = decodeURIComponent(window.location.hash.slice(1));
    if (!SECTIONS.includes(section)) return;
    const frame = requestAnimationFrame(() => {
      document
        .querySelector(`[data-section="${section}"]`)
        ?.scrollIntoView({ behavior: "auto" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  // ── Scroll to section or navigate back to home section ──────────────
  const scrollTo = useCallback((section: string) => {
    setMobileOpen(false);
    if (pathname !== "/") {
      router.push(`/#${section}`);
      return;
    }
    const el = document.querySelector(`[data-section="${section}"]`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/#${section}`);
    }
  }, [pathname, router]);

  const handleLogoClick = useCallback(() => {
    setMobileOpen(false);
    if (pathname !== "/") {
      router.push("/");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, router]);

  // ── Derived: which nav link is "active" ───────────────────────────────
  // Only desktop links use a reduced "active" set (WORK/ABOUT/CONTACT)
  // to match the existing design and requested behavior.
  const getActiveLinkSection = () => {
    if (activeSection === "projects" || activeSection === "skills") return "projects";
    if (activeSection === "about") return "about";
    if (activeSection === "contact") return "contact";
    return null;
  };
  const activeLinkSection = getActiveLinkSection();

  // ── Background style (brutalist snap — no transition) ─────────────────
  // Keep navbar solid when body padding reserves space for it.
  const navBg = scrolled || isMobile ? "#F0EBE0" : "transparent";
  const navBorder =
    scrolled || isMobile ? "3px solid #111" : "3px solid transparent";

  return (
    <>
      {/* ── MAIN NAVBAR ─────────────────────────────────────────────────── */}
      <motion.nav
        className="fixed left-0 right-0 top-0 z-[100] flex h-[56px] items-center justify-between px-[12px] md:px-[16px]"
        style={{
          background: navBg,
          borderBottom: navBorder,
          pointerEvents: "none",
          // No CSS transition on bg — brutalist snap
        }}
      >
        {/* ── Logo ──────────────────────────────────────────────────────── */}
        <motion.a
          href="/"
          className="pointer-events-auto flex items-center gap-[12px] cursor-pointer"
          onClick={(e) => {
            if (!isPlainClick(e)) return;
            e.preventDefault();
            handleLogoClick();
          }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.14 }}
          aria-label="Adith Manikonda, home"
        >
          <div
            className="flex h-[36px] w-[36px] items-center justify-center border-[3px] border-[#111] bg-[#F45113] md:h-[40px] md:w-[40px]"
            style={{ boxShadow: "3px 3px 0 #111" }}
          >
            <span
              className="pt-[1px] font-archivo text-[20px] font-[900] leading-none tracking-[-0.08em] text-[#111] md:text-[22px]"
              style={{ fontFamily: "var(--font-archivo), sans-serif" }}
            >
              A.
            </span>
          </div>
          {/* The name, in words, on every page: the hero never says it. */}
          <span
            className="text-[14px] font-[900] uppercase leading-none tracking-[-0.04em] text-[#111] md:text-[15px]"
            style={{ fontFamily: "var(--font-archivo), sans-serif" }}
          >
            Adith Manikonda
          </span>
        </motion.a>

        {/* ── Desktop links ─────────────────────────────────────────────── */}
        <div className="pointer-events-auto hidden items-center gap-[28px] md:flex">
          {NAV_LINKS.map(({ label, section }) => {
            const isActive = activeLinkSection === section;
            return (
              <a
                key={label}
                href={`/#${section}`}
                onClick={(e) => {
                  if (!isPlainClick(e)) return;
                  e.preventDefault();
                  scrollTo(section);
                }}
                className="relative inline-block cursor-pointer"
                aria-current={isActive ? "location" : undefined}
                style={{
                  fontFamily: "var(--font-archivo), sans-serif",
                  fontSize: 14,
                  fontWeight: 900,
                  letterSpacing: "-0.04em",
                  textTransform: "uppercase",
                  color: "#111",
                  background: "none",
                  border: "none",
                  padding: "4px 0",
                  lineHeight: 1,
                }}
              >
                <span
                  style={{
                    opacity: isActive ? 1 : 0.72,
                    transition: "opacity 0.18s",
                  }}
                >
                  {label}
                </span>

                {/* Lime underline — draws in on active */}
                <motion.div
                  style={{
                    position: "absolute",
                    bottom: -2,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: "#8A8B6D",
                    originX: 0,
                  }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isActive ? 1 : 0 }}
                  transition={{ duration: 0.24, ease: easings.primary }}
                />
              </a>
            );
          })}

          <ResumeTag
            current={pathname === "/resume"}
            onNavigate={() => setMobileOpen(false)}
          />

          <span className="h-[18px] w-[2px] bg-[#111]" />

          {/* Grid icon — acts as hamburger hint on desktop */}
          <button
            className=" cursor-pointer"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Open menu"
            style={{ background: "none", border: "none", padding: 0 }}
          >
            <div
              className="grid h-[28px] w-[28px] grid-cols-3 place-items-center bg-[#111] p-[5px]"
              style={{ transition: "opacity 0.15s" }}
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <span
                  key={i}
                  className="h-[2px] w-[2px] rounded-full bg-[#EEE7DC]"
                />
              ))}
            </div>
          </button>
        </div>

        {/* ── Mobile: resume tag + hamburger ─────────────────────────────── */}
        <div className="flex items-center gap-[14px] md:hidden">
        <ResumeTag
          compact
          current={pathname === "/resume"}
          onNavigate={() => setMobileOpen(false)}
        />
        <button
          className="pointer-events-auto flex md:hidden items-center justify-center cursor-pointer"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          style={{ background: "none", border: "none", padding: 4 }}
        >
          <div
            style={{
              width: 28,
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            <motion.div
              style={{
                height: 2.5,
                background: "#111",
                transformOrigin: "center",
              }}
              animate={
                mobileOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }
              }
              transition={{ duration: 0.2 }}
            />
            <motion.div
              style={{ height: 2.5, background: "#111" }}
              animate={
                mobileOpen
                  ? { opacity: 0, scaleX: 0 }
                  : { opacity: 1, scaleX: 1 }
              }
              transition={{ duration: 0.15 }}
            />
            <motion.div
              style={{
                height: 2.5,
                background: "#111",
                transformOrigin: "center",
              }}
              animate={
                mobileOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }
              }
              transition={{ duration: 0.2 }}
            />
          </div>
        </button>
        </div>
      </motion.nav>

      {/* ── MOBILE / FULL-SCREEN OVERLAY MENU ──────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            // Scrolls on short screens: ten rows do not fit a landscape phone.
            className="fixed inset-0 z-[99] flex flex-col overflow-y-auto overscroll-contain"
            style={{
              background: "#111",
              paddingTop: 80,
              paddingBottom: 32,
              paddingLeft: 32,
              paddingRight: 32,
            }}
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.38, ease: easings.primary }}
          >
            {/* Close button */}
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 cursor-pointer"
              style={{
                background: "none",
                border: "none",
                fontFamily: "var(--font-archivo), sans-serif",
                fontSize: 28,
                fontWeight: 900,
                color: "#F0EBE0",
                lineHeight: 1,
                padding: 8,
              }}
              aria-label="Close menu"
            >
              ✕
            </button>

            {/* Links */}
            <nav className="flex flex-col" style={{ gap: 4 }}>
              {MENU_LINKS.map(({ label, section, href }, i) => {
                const isActive = section ? activeSection === section : false;

                if (href) {
                  return (
                    <motion.div key={label}>
                      <Link
                        href={href}
                        onClick={() => setMobileOpen(false)}
                        className="block cursor-pointer text-left"
                        style={{
                          borderBottom: "2px solid #222",
                          paddingTop: 16,
                          paddingBottom: 18,
                          fontFamily: "var(--font-anton), 'Arial Black', sans-serif",
                          fontSize: "clamp(36px, 7vw, 54px)",
                          fontWeight: 400,
                          letterSpacing: "-0.03em",
                          lineHeight: 0.9,
                          textTransform: "uppercase",
                          color: "#CFDE00",
                        }}
                      >
                        {label} <span aria-hidden="true">↗</span>
                      </Link>
                    </motion.div>
                  );
                }

                return (
                  <motion.a
                    key={label}
                    href={`/#${section}`}
                    onClick={(e) => {
                      if (!section || !isPlainClick(e)) return;
                      e.preventDefault();
                      scrollTo(section);
                    }}
                    className="block cursor-pointer text-left"
                    style={{
                      background: "none",
                      border: "none",
                      borderBottom: "2px solid #222",
                      paddingTop: 16,
                      paddingBottom: 18,
                      fontFamily:
                        "var(--font-anton), 'Arial Black', sans-serif",
                      fontSize: "clamp(36px, 7vw, 54px)",
                      fontWeight: 400,
                      letterSpacing: "-0.03em",
                      lineHeight: 0.9,
                      textTransform: "uppercase",
                      color: isActive ? "#8A8B6D" : "#F0EBE0",
                    }}
                    initial={{ x: -40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: i * 0.05,
                      ease: easings.primary,
                    }}
                    whileHover={{ x: 12, color: "#8A8B6D" } as any}
                  >
                    {label}
                  </motion.a>
                );
              })}
            </nav>

            {/* Footer */}
            <div
              style={{
                marginTop: "auto",
                paddingBottom: 45,
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11,
                fontWeight: 700,
                color: "#555",
                letterSpacing: "0.1em",
              }}
            >
              ADITH MANIKONDA | 2026
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
