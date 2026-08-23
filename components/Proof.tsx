"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { asset } from "@/lib/asset";
import { google, stats, testimonials } from "@/lib/content";
import { gsap, maskWipe, revealOnScroll, scrubCount, splitLinesIn } from "@/lib/motion";

/**
 * The credential section.
 *
 * Two pieces of third-party proof, both real: the Oman CX Forum award,
 * won twice, and a 4.8 across 1,052 Google reviews. The award gets the
 * photograph; the reviews get their own words.
 *
 * The quotes are verbatim from the public Google listing, trimmed only
 * where an ellipsis marks it. Each carries the treatment the reviewer
 * actually named, which is what turns a wall of praise into something a
 * prospective patient can match against their own reason for coming.
 */
export default function Proof() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      splitLinesIn(root.current!.querySelector<HTMLElement>("[data-head]")!);
      revealOnScroll(root.current!);
      maskWipe(root.current!.querySelector<HTMLElement>("[data-award-img]")!);

      gsap.utils.toArray<HTMLElement>("[data-stat]", root.current!).forEach((el) => {
        const value = Number(el.dataset.value);
        const suffix = el.dataset.suffix ?? "";
        scrubCount(el, value, "", suffix, el.closest("[data-stat-row]") ?? undefined);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-nav="dark" className="relative overflow-hidden bg-azure-900 py-24 text-white grain lg:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_85%_15%,rgba(26,122,241,0.4),transparent_62%)]" />

      <div className="wrap relative z-[2]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p data-reveal className="eyebrow text-azure-300 opacity-0">
              Recognition
            </p>
            <h2 data-head className="h-section gs-hide mt-5 text-white">
              Best brand for customer experience. <em className="text-azure-300">Twice.</em>
            </h2>
            <p data-reveal data-reveal-delay="0.08" className="lede mt-6 text-azure-100/80 opacity-0">
              Named Best Brand in Customer Experience — Personal Care, Wellness
              &amp; Beauty at the Oman CX Forum Awards in 2025, and again in
              2026. An award for how patients are treated, not for what the
              equipment can do.
            </p>

            <div
              data-stat-row
              className="mt-11 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <p
                    data-stat
                    data-value={s.value}
                    data-suffix={s.suffix}
                    className="font-display text-[2.6rem] font-light leading-none tracking-tight text-white tabular-nums"
                  >
                    0{s.suffix}
                  </p>
                  <p className="mt-2.5 text-[0.78rem] leading-snug text-azure-200/70">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <figure className="relative">
            {/* The ceremony photograph rather than the award badge — the
                trophy in someone's hands is better proof than a graphic,
                and it puts faces on the claim. The source is portrait
                with an Arabic caption baked into its lower quarter, so
                the 4:5 box anchored to the top crops the caption out. */}
            <div
              data-award-img
              className="aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/12 shadow-[0_40px_90px_-40px_rgba(3,11,33,0.9)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/assets/award-cx-2026.png")}
                alt="Azura Clinic receiving the 2026 Oman CX Award for Best Brand in Customer Experience, Beauty & Wellness"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-4 text-[0.76rem] text-azure-200/55">
              Oman CX Forum Awards · Personal Care, Wellness &amp; Beauty
            </figcaption>
          </figure>
        </div>

        {/* ---- Quotes ---- */}
        <div className="mt-24 lg:mt-32">
          <div className="hairline text-azure-200" />

          <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <p data-reveal className="eyebrow text-azure-300 opacity-0">
                In their words
              </p>
              <p
                data-reveal
                data-reveal-delay="0.06"
                className="mt-3 flex items-center gap-3 opacity-0"
              >
                <span className="font-display text-[2rem] leading-none text-white">
                  {google.rating}
                </span>
                <Stars n={5} className="text-amber-400" />
                <span className="text-[0.85rem] text-azure-200/70">
                  {google.count.toLocaleString("en-GB")} Google reviews
                </span>
              </p>
            </div>

            <a
              href={google.url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm text-white"
            >
              Read them on Google
            </a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <blockquote
                key={t.name}
                data-reveal
                data-reveal-delay={0.05 * i}
                className="glass-dark flex flex-col rounded-[1.35rem] p-7 opacity-0"
              >
                <div className="flex items-center justify-between gap-3">
                  <Stars n={t.stars} className="text-amber-400" />
                  <span className="text-[0.68rem] uppercase tracking-[0.12em] text-azure-300">
                    {t.treatment}
                  </span>
                </div>

                <p className="mt-5 flex-1 font-accent text-[1.2rem] italic leading-[1.5] text-white/90">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <footer className="mt-6 flex items-baseline justify-between gap-3 border-t border-white/10 pt-4">
                  <p className="text-[0.82rem] text-azure-100">{t.name}</p>
                  <p className="text-[0.7rem] text-azure-200/45">{t.when}</p>
                </footer>
              </blockquote>
            ))}
          </div>

          <p className="mt-8 text-[0.72rem] text-azure-200/40">
            Verbatim from the clinic&apos;s public Google listing, captured{" "}
            {google.captured}. Ellipses mark trimmed passages; nothing is
            reworded.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Filled stars, drawn rather than typed so they align on the baseline. */
function Stars({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${n} out of 5`}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
          <path d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.2l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.6z" />
        </svg>
      ))}
    </span>
  );
}
