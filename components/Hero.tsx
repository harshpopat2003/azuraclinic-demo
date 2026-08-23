"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { asset } from "@/lib/asset";
import { clinic, google } from "@/lib/content";
import { gsap, pointerScene, prefersReducedMotion, splitWordsIn } from "@/lib/motion";

/**
 * The hero is a genuine 3D scene, not a stack of parallax divs: one
 * `perspective` on the stage, every layer placed at a real `translateZ`,
 * so they share a vanishing point and the pointer parallax reads as
 * depth rather than as sliding wallpaper.
 *
 * Depth ladder, back to front:
 *   -260  the aura bloom
 *   -140  the grid floor
 *    -60  the ring
 *      0  the clinicians
 *   +90   the glass credential chips
 *
 * The floating chips carry real information — licence, award, hours —
 * so the most decorative part of the page is also doing the trust work
 * a clinic homepage has to do above the fold.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const heading = root.current!.querySelector<HTMLElement>("[data-hero-h]")!;

      // Loader owns the first ~1.9s; the hero picks up from there.
      const delay = reduce ? 0 : 1.85;

      splitWordsIn(heading, { trigger: false, delay, stagger: 0.05 });

      const tl = gsap.timeline({ delay });

      tl.fromTo(
        "[data-hero-eyebrow]",
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" },
        0,
      )
        .fromTo(
          "[data-hero-copy]",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.85, ease: "power3.out" },
          0.45,
        )
        .fromTo(
          "[data-hero-cta]",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.75, ease: "power3.out", stagger: 0.07 },
          0.6,
        );

      if (!reduce) {
        // The clinicians arrive out of the depth of the scene rather
        // than sliding in from an edge — it's a 3D stage, so entrances
        // should use the Z axis too.
        tl.fromTo(
          "[data-hero-figures]",
          { autoAlpha: 0, z: -420, y: 40 },
          { autoAlpha: 1, z: 0, y: 0, duration: 1.5, ease: "power3.out" },
          0.25,
        )
          .fromTo(
            "[data-hero-ring]",
            { autoAlpha: 0, scale: 0.86, rotate: -18 },
            { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.6, ease: "power3.out" },
            0.3,
          )
          .fromTo(
            "[data-hero-chip]",
            { autoAlpha: 0, z: -160, y: 26, scale: 0.94 },
            {
              autoAlpha: 1,
              z: 90,
              y: 0,
              scale: 1,
              duration: 1,
              ease: "power3.out",
              stagger: 0.11,
            },
            0.85,
          );

        // Slow, continuous life. Kept well under the 0.2 Hz flicker
        // threshold and low-amplitude enough not to read as movement.
        gsap.to("[data-hero-figures]", {
          y: -12,
          duration: 6.5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: delay + 1.5,
        });

        gsap.to("[data-hero-ring]", {
          rotate: 360,
          duration: 78,
          ease: "none",
          repeat: -1,
        });

        // Scroll hands the scene backwards as you leave — the page
        // recedes rather than simply scrolling off.
        gsap.to("[data-hero-depth]", {
          z: -220,
          y: 60,
          autoAlpha: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });

        pointerScene(stage.current!);
      }
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      data-nav="dark"
      className="relative isolate min-h-[100svh] overflow-hidden bg-azure-900 text-white grain"
    >
      {/* Ground: a deep azure field with the brand's bright end
          blooming from the lower right, echoing the clinic's own
          slide gradient. */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_78%_78%,#1a7af1_0%,#0733a4_38%,#041d5c_68%,#030b21_100%)]" />

      <div
        ref={stage}
        className="scene-3d wrap relative z-[2] flex min-h-[100svh] flex-col justify-center pb-16 pt-28 lg:pb-24 lg:pt-24"
      >
        <div className="layer-3d grid items-center gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-x-8">
          {/* ---------------- Copy ---------------- */}
          <div className="relative z-20 max-w-[38rem]">
            <p
              data-hero-eyebrow
              className="eyebrow flex items-center gap-2.5 text-azure-200 opacity-0"
            >
              <span className="inline-block h-1 w-1 rounded-full bg-azure-300" />
              {clinic.district} · {clinic.city}
            </p>

            <h1
              data-hero-h
              className="h-hero gs-hide mt-6 text-white"
              style={{ textWrap: "balance" }}
            >
              Elevating <em className="text-azure-300">beauty</em> &amp; wellness
            </h1>

            <p
              data-hero-copy
              className="lede mt-7 max-w-[34rem] text-azure-100/85 opacity-0"
            >
              A specialist-led skin clinic in Muscat. Twenty-eight dermatology,
              laser and aesthetic treatments — each one assessed by a
              dermatologist before a single device is switched on.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a data-hero-cta href="#book" className="btn btn-light btn-lg opacity-0">
                Book a consultation
              </a>
              <a
                data-hero-cta
                href="#concerns"
                className="btn btn-ghost btn-lg text-white opacity-0"
              >
                Find your treatment
              </a>
            </div>

            {/* Hours are the single most-asked question a clinic gets. */}
            <p
              data-hero-cta
              className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8rem] text-azure-200/70 opacity-0"
            >
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Open seven days
              <span className="opacity-40">·</span>
              {clinic.hours.split("·")[1]?.trim()}
              <span className="opacity-40">·</span>
              {clinic.licence}
            </p>
          </div>

          {/* ---------------- 3D stage ----------------
              Shorter on phones: the copy and both CTAs have to clear the
              fold, and the stage is the part that can afford to be met
              halfway into the first scroll. */}
          <div
            data-hero-depth
            className="layer-3d relative mx-auto aspect-[4/2.5] w-full max-w-[38rem] sm:aspect-[4/3.2] lg:aspect-[4/4.1]"
          >
            {/* Bloom, furthest back and moving least. */}
            <div
              data-depth="0.35"
              className="layer-3d aura absolute left-1/2 top-1/2 h-[78%] w-[78%] rounded-full"
              style={{ transform: "translate(-50%,-50%) translateZ(-260px)" }}
            />

            {/* Floor grid — the layer that makes the perspective legible.
                Without a ruled surface, depth is invisible. */}
            <div
              data-depth="0.6"
              className="layer-3d absolute inset-x-0 bottom-0 h-[46%] opacity-[0.18] mask-fade-b"
              style={{
                transform: "translateZ(-140px) rotateX(74deg)",
                transformOrigin: "50% 100%",
                backgroundImage:
                  "linear-gradient(#8dbcff 1px, transparent 1px), linear-gradient(90deg, #8dbcff 1px, transparent 1px)",
                backgroundSize: "42px 42px",
              }}
            />

            {/* Slow ring, a nod to the laser aperture. */}
            <div
              data-depth="0.85"
              className="layer-3d absolute left-1/2 top-1/2 h-[86%] w-[86%]"
              style={{ transform: "translate(-50%,-50%) translateZ(-60px)" }}
            >
              <div
                data-hero-ring
                className="h-full w-full rounded-full border border-azure-300/25 opacity-0"
                style={{
                  maskImage:
                    "conic-gradient(from 0deg, transparent 0deg, #000 40deg, #000 150deg, transparent 200deg, transparent 360deg)",
                  WebkitMaskImage:
                    "conic-gradient(from 0deg, transparent 0deg, #000 40deg, #000 150deg, transparent 200deg, transparent 360deg)",
                }}
              />
            </div>

            {/* The clinicians. A cut-out PNG, so it composites into the
                scene instead of sitting in a rectangle. */}
            <div
              data-depth="1.15"
              data-depth-rot="4"
              className="layer-3d absolute inset-x-0 bottom-[8%] flex items-end justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-hero-figures
                src={asset("/assets/doctors-group.png")}
                alt="Dr. Mona Negm, Dr. Mehri Maghsoodi and Dr. Zahra Ghodsi, specialist dermatologists at Azura Clinic"
                className="mask-figure h-auto w-[92%] max-w-[32rem] opacity-0"
                width={669}
                height={476}
                fetchPriority="high"
              />
            </div>

            {/* Credential chips — nearest the viewer, moving most. */}
            <Chip
              className="left-[-4%] top-[16%]"
              depth="1.9"
              value={`${google.rating}★`}
              label="Google rating"
              sub={`${google.count.toLocaleString("en-GB")} reviews`}
            />
            <Chip
              className="right-[-3%] top-[36%]"
              depth="2.2"
              value="28"
              label="Treatments"
              sub="One licence"
            />
            <Chip
              className="bottom-[20%] left-[-9%]"
              depth="2.0"
              value="2×"
              label="Oman CX Best Brand"
              sub="2025 & 2026"
            />
          </div>
        </div>
      </div>

      {/* Scroll affordance. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
        <span className="wordmark text-[0.55rem] text-azure-200/50">Scroll</span>
      </div>
    </section>
  );
}

function Chip({
  className,
  depth,
  value,
  label,
  sub,
}: {
  className: string;
  depth: string;
  value: string;
  label: string;
  sub: string;
}) {
  return (
    <div
      data-depth={depth}
      className={`layer-3d absolute hidden sm:block ${className}`}
    >
      <div
        data-hero-chip
        className="glass-dark rounded-2xl px-4 py-3 opacity-0 shadow-[0_24px_50px_-24px_rgba(3,11,33,0.9)]"
      >
        <p className="font-display text-2xl leading-none text-white">{value}</p>
        <p className="mt-1.5 text-[0.7rem] leading-tight text-azure-100">{label}</p>
        <p className="text-[0.62rem] leading-tight text-azure-200/60">{sub}</p>
      </div>
    </div>
  );
}
