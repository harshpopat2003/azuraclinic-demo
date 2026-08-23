"use client";

import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { concerns } from "@/lib/content";
import { gsap, prefersReducedMotion, revealOnScroll, splitLinesIn, tilt3d } from "@/lib/motion";

/**
 * The one section that changes how this clinic gets found.
 *
 * The live site lists 28 treatments alphabetically, which requires the
 * visitor to already know that "Endolift" is the thing they want.
 * Nobody arrives knowing that. They arrive saying "my skin breaks out"
 * or "I want to look less tired". This maps the same 28 treatments onto
 * those five sentences, so the site answers the question people
 * actually ask.
 *
 * Motion: switching concerns is a *content* change, so it gets a
 * cross-fade with a shallow 3D hinge — enough to show the set was
 * replaced, short enough (260ms) not to tax someone comparing options.
 */
export default function Concerns() {
  const root = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const concern = concerns[active];

  useGSAP(
    () => {
      splitLinesIn(root.current!.querySelector<HTMLElement>("[data-head]")!);
      revealOnScroll(root.current!);
    },
    { scope: root },
  );

  // Re-runs on every tab change: the cards hinge in, and each gets its
  // tilt handler bound. useGSAP's scope reverts the previous set first,
  // so handlers never stack up across switches.
  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", gridRef.current!);
      if (!cards.length) return;

      if (prefersReducedMotion()) {
        gsap.set(cards, { autoAlpha: 1, rotationX: 0, y: 0 });
      } else {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, rotationX: -14, y: 22 },
          {
            autoAlpha: 1,
            rotationX: 0,
            y: 0,
            duration: 0.42,
            ease: "power3.out",
            stagger: 0.035,
            transformOrigin: "50% 100%",
          },
        );
      }

      const cleanups = cards.map((card) =>
        tilt3d(card, {
          max: 6,
          scale: 1.015,
          lift: 22,
          glare: card.querySelector<HTMLElement>("[data-glare]"),
        }),
      );
      return () => cleanups.forEach((fn) => fn());
    },
    { scope: gridRef, dependencies: [active] },
  );

  return (
    <section ref={root} id="concerns" data-nav="light" className="relative bg-porcelain py-24 lg:py-32">
      <div className="wrap">
        <header className="max-w-[46rem]">
          <p data-reveal className="eyebrow opacity-0">
            Find your treatment
          </p>
          <h2 data-head className="h-section gs-hide mt-5">
            Tell us what brought you in. <em>We&apos;ll name the treatment.</em>
          </h2>
          <p data-reveal data-reveal-delay="0.08" className="lede mt-6 opacity-0">
            Twenty-eight treatments, sorted by the problem rather than the
            machine. Pick the sentence that sounds most like you.
          </p>
        </header>

        {/* Concern selector. Radio semantics, because exactly one is
            active and arrow keys should move between them. */}
        <div
          role="tablist"
          aria-label="Skin concerns"
          data-reveal
          data-reveal-delay="0.14"
          className="no-scrollbar mt-11 flex gap-2 overflow-x-auto pb-1 opacity-0"
        >
          {concerns.map((c, i) => {
            const on = i === active;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={on}
                aria-controls={`panel-${c.id}`}
                id={`tab-${c.id}`}
                onClick={() => setActive(i)}
                className={`btn btn-sm shrink-0 border ${
                  on
                    ? "border-azure-700 bg-azure-700 text-white shadow-[0_10px_26px_-12px_rgba(7,51,164,0.7)]"
                    : "border-mist bg-white text-ink/70 hover:border-azure-200 hover:text-azure-700"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Answer */}
        <div
          id={`panel-${concern.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${concern.id}`}
          className="mt-10 grid gap-x-12 gap-y-4 border-t border-mist pt-9 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)]"
        >
          <h3 key={`q-${concern.id}`} className="h-card font-display text-ink">
            {concern.question}
          </h3>
          <p key={`a-${concern.id}`} className="lede">
            {concern.answer}
          </p>
        </div>

        {/* Treatment grid */}
        <div
          ref={gridRef}
          className="scene-3d mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {concern.treatments.map((t) => (
            <article
              key={t.slug}
              data-card
              className="layer-3d backface-hidden group relative overflow-hidden rounded-[1.35rem] border border-mist bg-white opacity-0 shadow-[0_1px_2px_rgba(10,18,37,0.04),0_18px_40px_-30px_rgba(10,18,37,0.4)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-azure-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.image}
                  alt={t.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                />
                {/* Specular sweep, driven by tilt3d. Pure decoration —
                    it only exists on fine pointers. */}
                <div
                  data-glare
                  className="pointer-events-none absolute inset-[-40%] opacity-0 mix-blend-overlay"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.5), transparent 55%)",
                  }}
                />
              </div>

              <div className="p-5">
                <h4 className="font-display text-[1.05rem] leading-tight tracking-tight text-ink">
                  {t.name}
                </h4>
                {t.modality && (
                  <p className="mt-1.5 text-[0.72rem] uppercase tracking-[0.12em] text-azure-600">
                    {t.modality}
                  </p>
                )}
                <p className="mt-3 text-[0.875rem] leading-relaxed text-slate-cool">
                  {t.blurb}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p data-reveal className="mt-9 text-[0.85rem] text-slate-cool opacity-0">
          Not sure which applies?{" "}
          <a href="#book" className="text-azure-700 underline underline-offset-4">
            Book a consultation
          </a>{" "}
          — the assessment comes first either way.
        </p>
      </div>
    </section>
  );
}
