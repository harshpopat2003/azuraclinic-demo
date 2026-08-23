"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap, lockScroll, prefersReducedMotion } from "@/lib/motion";
import Logo from "./Logo";

/**
 * First-impression moment — the rarest tier there is, so it gets the
 * delight budget the animate skill reserves for exactly this.
 *
 * The wordmark is the clinic's own artwork, so it can't be drawn on
 * stroke-by-stroke. Instead it's revealed by a left-to-right clip-path
 * wipe, which reads as the light coming up on a sign — and matches the
 * reading direction of the word itself.
 *
 * The whole thing is under 2s, and scroll unlocks as the curtain starts
 * to leave rather than after it lands, so it never holds anyone hostage.
 */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        // No curtain at all — a reduced-motion visitor just gets the page.
        gsap.set(root.current, { autoAlpha: 0, display: "none" });
        lockScroll(false);
        return;
      }

      lockScroll(true);

      const tl = gsap.timeline({
        onComplete: () => gsap.set(root.current, { display: "none" }),
      });

      tl.fromTo(
        "[data-loader-logo]",
        { clipPath: "inset(0% 100% 0% 0%)", autoAlpha: 1 },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut" },
      )
        .fromTo(
          "[data-loader-word]",
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" },
          "-=0.3",
        )
        // Unlock as the curtain starts to move, not after it lands.
        .add(() => lockScroll(false))
        .to(
          "[data-loader-panel]",
          { yPercent: -101, duration: 0.9, ease: "power4.inOut", stagger: 0.06 },
          "+=0.2",
        )
        .to(
          "[data-loader-mark]",
          { autoAlpha: 0, duration: 0.3, ease: "power2.in" },
          "<",
        );
    },
    { scope: root },
  );

  return (
    <div ref={root} className="fixed inset-0 z-[100] pointer-events-none">
      {/* Three panels rather than one — the stagger gives the curtain a
          diagonal edge as it leaves. */}
      <div className="absolute inset-0 flex">
        {[0, 1, 2].map((i) => (
          <div key={i} data-loader-panel className="h-full flex-1 bg-azure-900" />
        ))}
      </div>

      <div data-loader-mark className="absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center gap-5">
          {/* Wrapper carries the hook so the clip-path animates the whole
              lockup rather than the <img> inside it. */}
          <div data-loader-logo className="opacity-0">
            <Logo variant="white" height={54} />
          </div>
          <span
            data-loader-word
            className="translate-y-2 text-[0.62rem] uppercase tracking-[0.3em] text-azure-200/70 opacity-0"
          >
            Sarooj · Muscat
          </span>
        </div>
      </div>
    </div>
  );
}
