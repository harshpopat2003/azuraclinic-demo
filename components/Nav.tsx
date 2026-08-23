"use client";

import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { clinic, nav } from "@/lib/content";
import { gsap, scrollState } from "@/lib/motion";
import Logo from "./Logo";

/**
 * The bar is a translucent material, not an opaque strip — content
 * passes underneath it (Apple materials §12). It only materialises once
 * you've left the hero; over the hero it stays invisible so the 3D
 * scene reads full-bleed.
 *
 * A clinic's nav has one job beyond wayfinding: keep the booking action
 * within reach at every scroll position. Hence the persistent CTA, and
 * the phone number surfaced at desktop widths.
 */
export default function Nav() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  /**
   * The page alternates light and dark sections, so a single fixed bar
   * cannot pick one palette and be right. Each tick we find which
   * section the bar is currently sitting over and read its `data-nav`
   * flag, then flip both the material and the contents together — a
   * light glass panel over the dark laser section reads as a mistake,
   * and dark text on deep azure is simply unreadable.
   */
  const [onDark, setOnDark] = useState(true);

  useGSAP(
    () => {
      const bar = root.current!.querySelector("[data-bar]") as HTMLElement;
      const rail = root.current!.querySelector("[data-rail]") as HTMLElement;

      const setBar = gsap.quickTo(bar, "opacity", { duration: 0.25, ease: "power2.out" });
      const setY = gsap.quickTo(bar, "y", { duration: 0.35, ease: "power3.out" });

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-nav]"),
      );

      let lastSolid = false;
      let lastDark = true;
      // The bar is 72px; we sample a little past it. Reading only the
      // bar's own strip leaves the very bottom of the page ambiguous —
      // there the FAQ's last 44px and the footer's first 28px split it,
      // and the light half wins a screen that is otherwise all footer.
      // Including the band just below settles it the way the eye does.
      const SAMPLE_H = 120;

      const onScroll = () => {
        gsap.set(rail, { scaleX: scrollState.progress });

        const past = window.scrollY > window.innerHeight * 0.72;
        if (past !== lastSolid) {
          lastSolid = past;
          setBar(past ? 1 : 0);
          setY(past ? 0 : -6);
        }

        // Whichever section covers most of that band wins, rather than
        // whichever owns a single probe pixel. On a boundary that lands
        // inside the bar — the FAQ/footer seam does exactly this — a
        // point probe picks the section that is only a few pixels tall
        // behind the glass, and the palette disagrees with what you see.
        let best: HTMLElement | undefined;
        let bestCover = 0;
        for (const s of sections) {
          const r = s.getBoundingClientRect();
          const cover = Math.min(r.bottom, SAMPLE_H) - Math.max(r.top, 0);
          if (cover > bestCover) {
            bestCover = cover;
            best = s;
          }
        }
        const dark = best?.dataset.nav === "dark";
        if (dark !== lastDark) {
          lastDark = dark;
          setOnDark(dark);
        }
      };

      gsap.set(bar, { opacity: 0, y: -6 });
      gsap.ticker.add(onScroll);
      return () => gsap.ticker.remove(onScroll);
    },
    { scope: root },
  );

  // Colour transitions are kept, not dropped, under reduced motion —
  // they carry meaning here rather than movement.
  const fade = "transition-colors duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]";
  // Before the bar materialises there is no panel to contrast against,
  // so the contents follow the section behind them either way.
  const light = onDark;

  return (
    <header ref={root} className="fixed inset-x-0 top-0 z-50">
      {/* The material sits behind the contents so the logo and links
          never blur themselves. */}
      <div
        data-bar
        className={`absolute inset-0 border-x-0 border-t-0 transition-[background-color,border-color] duration-300 ${
          onDark ? "glass-dark border-b-white/10" : "glass border-b-white/70"
        }`}
      />

      {/* Reading progress, doubling as the bar's bottom edge. */}
      <div
        data-rail
        className={`absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-colors duration-300 ${
          onDark ? "bg-azure-400" : "bg-azure-600"
        }`}
      />

      <div className="wrap relative flex h-[72px] items-center justify-between gap-6">
        {/* Both tints are rendered and cross-faded. Swapping the `src`
            instead would decode the new file mid-scroll and flash. */}
        <a
          href="#top"
          aria-label={`${clinic.name} — home`}
          className="relative block shrink-0"
        >
          <Logo variant="azure" height={30} style={{ opacity: light ? 0 : 1 }} />
          <Logo
            variant="white"
            height={30}
            className="absolute inset-0"
            style={{ opacity: light ? 1 : 0 }}
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`group relative py-1 text-[0.875rem] ${fade} ${
                light ? "text-white/80 hover:text-white" : "text-ink/75 hover:text-azure-700"
              }`}
            >
              {item.label}
              {/* Underline grows from the left, matching reading direction. */}
              <span
                className={`absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-x-100 ${
                  light ? "bg-white" : "bg-azure-600"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={clinic.phoneHref}
            className={`hidden text-[0.875rem] tabular-nums xl:block ${fade} ${
              light ? "text-white/75 hover:text-white" : "text-ink/70 hover:text-azure-700"
            }`}
          >
            {clinic.phone}
          </a>
          <a
            href="#book"
            className={`btn btn-sm hidden sm:inline-flex ${
              light ? "btn-light" : "btn-primary"
            }`}
          >
            Book a consultation
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${fade} ${
              light ? "text-white" : "text-ink"
            }`}
          >
            <span className="relative block h-3 w-4">
              <span
                className="absolute left-0 block h-px w-full bg-current transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
                style={{
                  top: open ? "6px" : "1px",
                  transform: open ? "rotate(45deg)" : "none",
                }}
              />
              <span
                className="absolute left-0 block h-px w-full bg-current transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
                style={{
                  top: open ? "6px" : "11px",
                  transform: open ? "rotate(-45deg)" : "none",
                }}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile sheet. It enters and exits along the same axis, so the
          path in and the path out agree (spatial consistency §7). */}
      <div
        className="overflow-hidden lg:hidden"
        style={{
          height: open ? "auto" : 0,
          transition: "height 240ms cubic-bezier(0.32, 0.72, 0, 1)",
        }}
      >
        <div className="glass border-x-0 border-t-0 px-6 pb-7 pt-3">
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-mist py-3.5 text-lg text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-2.5">
            <a href="#book" onClick={() => setOpen(false)} className="btn btn-primary">
              Book a consultation
            </a>
            <a href={clinic.whatsapp} className="btn btn-ghost text-ink">
              WhatsApp {clinic.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
