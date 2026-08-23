"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { asset } from "@/lib/asset";
import { clinic } from "@/lib/content";
import { gsap, prefersReducedMotion, revealOnScroll, splitLinesIn } from "@/lib/motion";

/**
 * Where you're actually going.
 *
 * Aesthetic clinics in Muscat are mostly a floor inside a tower, and
 * arriving somewhere you can't picture is its own small friction. Azura
 * is a restored villa with Omani arched windows on its own plot, which
 * is a genuine differentiator — so it gets shown at the size it
 * deserves rather than as a thumbnail beside the address.
 *
 * Sits between the journey and the team: what happens, then where, then
 * who. It also breaks the two light sections that would otherwise run
 * back to back.
 *
 * Motion: the backdrop drifts slower than the page (classic parallax,
 * scrubbed) and the inset card rises on entry. Both are marketing-tier,
 * where the animate skill allows longer, more expressive motion.
 */
export default function Clinic() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      splitLinesIn(root.current!.querySelector<HTMLElement>("[data-head]")!);
      revealOnScroll(root.current!);

      if (prefersReducedMotion()) return;

      // Oversized backdrop so the parallax travel never exposes an edge.
      gsap.fromTo(
        "[data-bg]",
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        "[data-inset]",
        { autoAlpha: 0, y: 60, rotate: -1.5 },
        {
          autoAlpha: 1,
          y: 0,
          rotate: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-inset]", start: "top 88%", once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="clinic"
      data-nav="dark"
      className="relative isolate overflow-hidden bg-abyss py-24 text-white lg:py-36"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div data-bg className="absolute inset-x-0 -top-[8%] h-[116%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/assets/clinic-2.jpg")}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        {/* Scrim: holds near-opaque across the whole copy column, then
            clears so the architecture is still the thing you look at.
            The falloff starts past 45%, which is where the text ends —
            a gradient that thins earlier puts body copy over the
            arched windows and makes it work to read. */}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(3,11,33,0.95)_0%,rgba(3,11,33,0.9)_34%,rgba(3,11,33,0.78)_48%,rgba(3,11,33,0.4)_72%,rgba(3,11,33,0.26)_100%)]" />
      </div>

      <div className="wrap relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.86fr)] lg:gap-16">
          <div className="max-w-[36rem]">
            <p data-reveal className="eyebrow text-azure-300 opacity-0">
              The clinic
            </p>

            <h2 data-head className="h-section gs-hide mt-5 text-white">
              A villa in Sarooj — <em className="text-azure-300">not a floor in a tower.</em>
            </h2>

            <p
              data-reveal
              data-reveal-delay="0.08"
              className="lede mt-6 text-azure-100/80 opacity-0"
            >
              Two storeys, arched Omani windows and its own garden, a few
              minutes from Qurum. Parking is on the plot, the entrance is at
              ground level, and treatment rooms are private — which matters
              more than it sounds when you&apos;d rather not be seen in a
              waiting area.
            </p>

            <dl
              data-reveal
              data-reveal-delay="0.14"
              className="mt-9 grid grid-cols-2 gap-x-8 gap-y-6 opacity-0 sm:grid-cols-3"
            >
              {[
                ["Where", clinic.district + ", " + clinic.city],
                ["Open", "7 days · 09:00–21:00"],
                ["Parking", "On site, free"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.66rem] uppercase tracking-[0.16em] text-azure-300/70">
                    {k}
                  </dt>
                  <dd className="mt-1.5 text-[0.9rem] leading-snug text-azure-100">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>

            <div data-reveal className="mt-9 flex flex-wrap gap-3 opacity-0">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapsQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-light"
              >
                Get directions
              </a>
              <a href="#book" className="btn btn-ghost text-white">
                Book a consultation
              </a>
            </div>
          </div>

          {/* Second angle, as a floating plate. */}
          <figure data-inset className="opacity-0">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/12 shadow-[0_50px_100px_-45px_rgba(3,11,33,0.95)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/assets/clinic-1.jpg")}
                alt="Azura Clinic's villa in Sarooj, Muscat, at sunset"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] h-full w-full object-cover"
              />
              {/* Caption rides inside the plate — over the backdrop it
                  was competing with the architecture behind it. */}
              <figcaption className="glass-dark flex items-center justify-between gap-3 border-0 border-t border-white/10 px-5 py-3.5">
                <span className="text-[0.78rem] text-azure-100">
                  Al Kharijiyah Street, Sarooj
                </span>
                <span className="text-[0.68rem] uppercase tracking-[0.14em] text-azure-300/70">
                  Muscat
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
