"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { devices } from "@/lib/content";
import { gsap, prefersReducedMotion, splitLinesIn } from "@/lib/motion";

/**
 * The device inventory, as a scroll-driven 3D coverflow.
 *
 * Why coverflow and not a rotating ring: on a ring, half the items face
 * away from the viewer and their text is unreadable. Here every card
 * stays legible — rotationY is derived from each card's distance from
 * the centre of the viewport, so the focused card faces you square-on
 * and its neighbours angle away into the depth.
 *
 * That derivation happens on the GSAP ticker rather than per-card
 * ScrollTriggers: one read of the geometry per frame instead of eight,
 * and the angles stay exact through a pinned scrub.
 *
 * Editorially this section earns its place — patients are told a
 * device name ("Fotona", "Splendor X") and have no way to know what it
 * is. This says what each one actually does.
 */
export default function Technology() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      splitLinesIn(root.current!.querySelector<HTMLElement>("[data-head]")!);

      const cards = gsap.utils.toArray<HTMLElement>("[data-device]", track.current!);
      if (!cards.length) return;

      if (prefersReducedMotion()) {
        // No pin, no horizontal hijack — the track becomes an ordinary
        // horizontally-scrollable rail the user drives themselves.
        gsap.set(track.current, { x: 0 });
        gsap.set(cards, { rotationY: 0, z: 0, opacity: 1 });
        return;
      }

      // Distance the track must travel to bring the last card home.
      const distance = () => track.current!.scrollWidth - window.innerWidth * 0.62;

      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance() + window.innerHeight * 0.5}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // Per-frame: angle each card by how far its centre is from the
      // viewport's focal line.
      const focal = () => window.innerWidth * 0.42;

      const tick = () => {
        const f = focal();
        cards.forEach((card) => {
          const r = card.getBoundingClientRect();
          const centre = r.left + r.width / 2;
          // −1 … 1 across roughly two card-widths either side.
          const d = gsap.utils.clamp(-1.4, 1.4, (centre - f) / (r.width * 1.25));
          gsap.set(card, {
            rotationY: d * -26,
            z: -Math.abs(d) * 190,
            opacity: 1 - Math.abs(d) * 0.34,
          });
        });
      };

      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        tween.kill();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="technology"
      data-nav="dark"
      className="relative overflow-hidden bg-abyss py-20 text-white grain lg:min-h-screen lg:py-0"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_20%_10%,rgba(7,51,164,0.55),transparent_60%)]" />

      <div className="relative z-[2] flex min-h-full flex-col justify-center py-8 lg:py-24">
        <div className="wrap">
          <header className="max-w-[44rem]">
            <p className="eyebrow text-azure-300">The equipment</p>
            <h2 data-head className="h-section gs-hide mt-5 text-white">
              You&apos;ll be told a device name. <em className="text-azure-300">Here&apos;s what it does.</em>
            </h2>
            <p className="lede mt-6 max-w-[36rem] text-azure-100/75">
              Eight medical-grade platforms, and the reason each one is in the
              building. The device decides what&apos;s safe on your skin type — so
              it&apos;s worth knowing which is pointed at you.
            </p>
          </header>
        </div>

        {/* Rail. `scene-3d` holds the shared perspective; each card is a
            face inside it. */}
        <div className="scene-3d relative mt-12 overflow-hidden lg:mt-16">
          <div
            ref={track}
            className="layer-3d flex w-max gap-5 px-[max(1.25rem,5vw)] will-change-transform lg:gap-7"
          >
            {devices.map((d, i) => (
              <article
                key={d.name}
                data-device
                className="layer-3d backface-hidden glass-dark flex w-[78vw] shrink-0 flex-col rounded-[1.6rem] p-7 sm:w-[26rem] lg:w-[28rem]"
                style={{ transformOrigin: "50% 50%" }}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-[0.7rem] tabular-nums tracking-[0.2em] text-azure-300/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.68rem] uppercase tracking-[0.16em] text-azure-200/60">
                    {d.origin}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-[1.65rem] font-light leading-[1.05] tracking-tight text-white lg:text-[1.85rem]">
                  {d.name}
                </h3>

                <p className="mt-2.5 text-[0.8rem] uppercase tracking-[0.13em] text-azure-400">
                  {d.role}
                </p>

                <div className="hairline my-6 text-azure-200" />

                <p className="text-[0.9rem] leading-relaxed text-azure-100/75">
                  {d.detail}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="wrap mt-10">
          <p className="text-[0.78rem] text-azure-200/45">
            Operated under {`MOH Licence No. 5087`} · settings selected per patient
            after assessment
          </p>
        </div>
      </div>
    </section>
  );
}
