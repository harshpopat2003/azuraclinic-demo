"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { clinicalTeam, doctors } from "@/lib/content";
import { flipIn3d, gsap, revealOnScroll, splitLinesIn, tilt3d } from "@/lib/motion";

/**
 * Faces and credentials.
 *
 * In aesthetics the single strongest trust signal is a named specialist
 * with a stated sub-speciality — it separates a medical clinic from a
 * salon with a laser. The portraits are cut-outs on a pale field, so
 * they're set on a tinted plinth rather than in a photographic box.
 *
 * The support team gets its own row: a patient's laser sessions are
 * usually delivered by a therapist, and pretending otherwise sets the
 * wrong expectation on arrival.
 */
export default function Team() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      splitLinesIn(root.current!.querySelector<HTMLElement>("[data-head]")!);
      revealOnScroll(root.current!);

      const cards = gsap.utils.toArray<HTMLElement>("[data-doc]", grid.current!);
      flipIn3d(cards, 0.09);

      const cleanups = cards.map((c) => tilt3d(c, { max: 5, scale: 1.012, lift: 18 }));
      return () => cleanups.forEach((fn) => fn());
    },
    { scope: root },
  );

  return (
    <section ref={root} id="team" data-nav="light" className="relative bg-porcelain py-24 lg:py-32">
      <div className="wrap">
        <header className="max-w-[44rem]">
          <p data-reveal className="eyebrow opacity-0">
            The team
          </p>
          <h2 data-head className="h-section gs-hide mt-5">
            Specialist dermatologists. <em>Not consultants on commission.</em>
          </h2>
          <p data-reveal data-reveal-delay="0.08" className="lede mt-6 opacity-0">
            Every medical and injectable treatment here is assessed and
            performed by a specialist dermatologist. Device sessions are
            delivered by trained therapists working to that dermatologist&apos;s
            written plan.
          </p>
        </header>

        <div ref={grid} className="scene-3d mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((d) => (
            <article
              key={d.name}
              data-doc
              className="layer-3d backface-hidden group overflow-hidden rounded-[1.5rem] border border-mist bg-white opacity-0"
            >
              <div className="relative aspect-[4/4.2] overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#ffffff_0%,#eef3fb_58%,#dfe9ff_100%)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={d.image}
                  alt={`${d.name}, ${d.role} at Azura Clinic`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-[700ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                />
              </div>

              <div className="border-t border-mist p-6">
                <h3 className="font-display text-[1.2rem] leading-tight tracking-tight">
                  {d.name}
                </h3>
                <p className="mt-1.5 text-[0.72rem] uppercase tracking-[0.14em] text-azure-600">
                  {d.role}
                </p>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-slate-cool">
                  {d.focus}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Clinical & support team */}
        <div data-reveal className="mt-16 opacity-0">
          <div className="hairline text-ink" />
          <p className="mt-8 text-[0.72rem] uppercase tracking-[0.2em] text-slate-cool">
            Clinical &amp; support team
          </p>

          <ul className="no-scrollbar mt-6 flex gap-8 overflow-x-auto pb-2">
            {clinicalTeam.map((m) => (
              <li key={m.name} className="flex shrink-0 items-center gap-3.5">
                <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full bg-azure-50 ring-1 ring-mist">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.image}
                    alt={`${m.name}, ${m.role}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </span>
                <span className="whitespace-nowrap">
                  <span className="block font-display text-[0.95rem] tracking-tight">
                    {m.name}
                  </span>
                  <span className="block text-[0.75rem] text-slate-cool">{m.role}</span>
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-7 text-[0.8rem] text-slate-cool">
            Arabic, English and Farsi spoken across the clinic.
          </p>
        </div>
      </div>
    </section>
  );
}
