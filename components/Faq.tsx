"use client";

import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { faqs } from "@/lib/content";
import { revealOnScroll, splitLinesIn } from "@/lib/motion";

/**
 * The questions reception answers on the phone all day — price, safety
 * on darker skin, downtime, who actually holds the device. Answering
 * them here is not content filler; it's the difference between a call
 * that books and a call that doesn't.
 *
 * The open/close uses `grid-template-rows: 0fr → 1fr`, which animates
 * to the content's natural height without measuring it in JS. Height is
 * the one non-compositor property the animate skill tolerates, and this
 * is the case it tolerates it for.
 */
export default function Faq() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useGSAP(
    () => {
      splitLinesIn(root.current!.querySelector<HTMLElement>("[data-head]")!);
      revealOnScroll(root.current!);
    },
    { scope: root },
  );

  return (
    <section ref={root} data-nav="light" className="relative bg-porcelain py-24 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <p data-reveal className="eyebrow opacity-0">
            Questions
          </p>
          <h2 data-head className="h-section gs-hide mt-5">
            The ones we get <em>on the phone.</em>
          </h2>
          <p data-reveal data-reveal-delay="0.08" className="lede mt-6 opacity-0">
            Still unanswered?{" "}
            <a href="#book" className="text-azure-700 underline underline-offset-4">
              Ask us directly
            </a>
            .
          </p>
        </header>

        <div data-reveal className="opacity-0">
          <ul className="border-t border-mist">
            {faqs.map((f, i) => {
              const on = open === i;
              return (
                <li key={f.q} className="border-b border-mist">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(on ? null : i)}
                      aria-expanded={on}
                      aria-controls={`faq-${i}`}
                      className="flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={`font-display text-[1.08rem] leading-snug tracking-tight transition-colors duration-200 sm:text-[1.18rem] ${
                          on ? "text-azure-700" : "text-ink"
                        }`}
                      >
                        {f.q}
                      </span>

                      {/* A plus that becomes a minus — the vertical bar
                          rotates out. Cheaper and calmer than a chevron flip. */}
                      <span className="relative mt-1.5 grid h-5 w-5 shrink-0 place-items-center">
                        <span
                          className={`absolute h-px w-3.5 transition-colors duration-200 ${
                            on ? "bg-azure-700" : "bg-ink/45"
                          }`}
                        />
                        <span
                          className={`absolute h-px w-3.5 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                            on ? "rotate-0 bg-azure-700" : "rotate-90 bg-ink/45"
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-${i}`}
                    className="grid transition-[grid-template-rows] duration-[260ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
                    style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p
                        className="max-w-[42rem] pb-7 pr-8 text-[0.95rem] leading-relaxed text-slate-cool transition-opacity duration-200"
                        style={{ opacity: on ? 1 : 0 }}
                      >
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
