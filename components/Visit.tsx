"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { journey } from "@/lib/content";
import { revealOnScroll, splitLinesIn } from "@/lib/motion";

/**
 * What actually happens when you come in.
 *
 * This is the anxiety section. Aesthetic clinics lose bookings to
 * uncertainty far more than to price — people don't know whether
 * they'll be sold to, whether it hurts, or what they're committing to.
 * Naming the five steps, with durations, removes most of that.
 *
 * Deliberately the calmest section on the page. It previously used a
 * sticky pile-up, which failed on its own terms: dimming white cards
 * with `brightness()` turned them muddy grey rather than distant, and
 * scaling each one a little smaller left every card a visibly different
 * width — it read as a rendering fault, not as depth. A person trying
 * to find out whether a laser appointment will hurt should not have to
 * decode a motion effect to do it.
 *
 * So: a plain timeline, and all the craft goes into the typography and
 * the spine. The only motion is one staggered entrance — the section
 * sits between two of the page's richest scenes and benefits from being
 * the quiet one.
 */
export default function Visit() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      splitLinesIn(root.current!.querySelector<HTMLElement>("[data-head]")!);
      revealOnScroll(root.current!);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="visit" data-nav="light" className="relative bg-mist py-24 lg:py-32">
      <div className="wrap">
        <header className="max-w-[44rem]">
          <p data-reveal className="eyebrow opacity-0">
            Your visit
          </p>
          <h2 data-head className="h-section gs-hide mt-5">
            Five steps, and <em>nobody sells you anything.</em>
          </h2>
          <p data-reveal data-reveal-delay="0.08" className="lede mt-6 opacity-0">
            The most common reason people put off a first appointment is not
            knowing what it involves. So here it is, start to finish.
          </p>
        </header>

        {/* The spine lives on each row rather than on the list, so it
            runs marker-to-marker and stops at the last one instead of
            trailing past it into empty space. Each marker punches
            through with a ring in the section's own background colour. */}
        <ol className="mt-14 max-w-[60rem] pl-[22px] sm:pl-[26px] lg:mt-20">
          {journey.map((s, i) => (
            <li
              key={s.step}
              data-reveal
              data-reveal-delay={0.06 * i}
              className="relative border-l border-azure-200 pb-11 pl-10 opacity-0 last:border-l-0 last:pb-0 sm:pl-14"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[23px] top-0 grid h-[46px] w-[46px] place-items-center rounded-full bg-azure-700 font-display text-[0.95rem] tabular-nums text-white ring-8 ring-mist sm:-left-[27px] sm:h-[54px] sm:w-[54px] sm:text-[1.05rem]"
              >
                {s.step}
              </span>

              <div className="grid gap-x-8 gap-y-3 pt-2 sm:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)] sm:pt-3">
                <div>
                  <h3 className="h-card font-display">{s.title}</h3>
                  <span className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em] text-azure-700 ring-1 ring-azure-100">
                    {s.duration}
                  </span>
                </div>

                <p className="text-[0.95rem] leading-relaxed text-slate-cool">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div
          data-reveal
          className="mt-16 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-azure-200 pt-10 opacity-0"
        >
          <a href="#book" className="btn btn-primary btn-lg">
            Start with step one
          </a>
          <span className="text-[0.85rem] text-slate-cool">
            Consultations are booked, not walked in.
          </span>
        </div>
      </div>
    </section>
  );
}
