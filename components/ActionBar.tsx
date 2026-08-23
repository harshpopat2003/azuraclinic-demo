"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { clinic } from "@/lib/content";
import { gsap } from "@/lib/motion";

/**
 * Mobile-only action rail.
 *
 * On a phone the nav's booking button is behind a hamburger, which puts
 * the clinic's single most valuable action two taps away for most of
 * the page. This keeps call, WhatsApp and book permanently in reach.
 *
 * It stays hidden over the hero — where the primary CTAs are already
 * on screen — and hides again inside the booking section, where it
 * would sit on top of the form it's pointing at.
 */
export default function ActionBar() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const setY = gsap.quickTo(el, "yPercent", { duration: 0.32, ease: "power3.out" });
      // `autoAlpha` bundles opacity + visibility, so quickTo can't reset
      // it. Opacity carries the fade; pointer-events keeps the hidden
      // bar from swallowing taps meant for the page underneath.
      const setA = gsap.quickTo(el, "opacity", { duration: 0.25, ease: "power2.out" });

      gsap.set(el, { yPercent: 130, opacity: 0, pointerEvents: "none" });
      let shown = false;

      const tick = () => {
        const book = document.getElementById("book");
        const pastHero = window.scrollY > window.innerHeight * 0.85;
        // Suppressed once the booking form itself is in view.
        const atForm = book
          ? book.getBoundingClientRect().top < window.innerHeight * 0.8
          : false;

        const next = pastHero && !atForm;
        if (next === shown) return;
        shown = next;
        setY(next ? 0 : 130);
        setA(next ? 1 : 0);
        gsap.set(el, { pointerEvents: next ? "auto" : "none" });
      };

      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="fixed inset-x-0 bottom-0 z-40 p-3 sm:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="glass flex items-center gap-2 rounded-full p-1.5 shadow-[0_18px_40px_-18px_rgba(10,18,37,0.5)]">
        <a
          href={clinic.phoneHref}
          aria-label={`Call ${clinic.phone}`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-azure-700 ring-1 ring-mist"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.7.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.7.1.3 0 .7-.2 1l-2.2 2.1Z" />
          </svg>
        </a>

        <a
          href={clinic.whatsapp}
          aria-label="Message on WhatsApp"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-[#07361b]"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91a9.85 9.85 0 0 0-9.91-9.93Zm4.52 11.99c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
          </svg>
        </a>

        <a href="#book" className="btn btn-primary h-11 flex-1 px-4 text-[0.85rem]">
          Book a consultation
        </a>
      </div>
    </div>
  );
}
