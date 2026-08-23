"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { clinic, concerns, nav } from "@/lib/content";
import { revealOnScroll, splitWordsIn } from "@/lib/motion";
import Logo from "./Logo";

/**
 * Closing panel. The oversized wordmark is the only place the brand
 * gets to be purely graphic, and it doubles as the sign-off.
 *
 * A clinic footer carries real weight for local search and for trust:
 * address, hours, licence number and the sister dental practice all
 * belong here, not buried.
 */
export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      splitWordsIn(root.current!.querySelector<HTMLElement>("[data-sign]")!, {
        start: "top 92%",
      });
      revealOnScroll(root.current!);
    },
    { scope: root },
  );

  return (
    <footer ref={root} data-nav="dark" className="relative overflow-hidden bg-abyss text-white grain">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_100%,rgba(7,51,164,0.5),transparent_65%)]" />

      <div className="wrap relative z-[2] pt-20 lg:pt-28">
        {/* ---- Call to action ---- */}
        <div className="flex flex-col items-start justify-between gap-8 pb-16 lg:flex-row lg:items-end lg:pb-20">
          <div>
            <p data-reveal className="eyebrow text-azure-300 opacity-0">
              {clinic.district} · {clinic.city}
            </p>
            <h2 data-sign className="h-display gs-hide mt-5 max-w-[18ch] text-white">
              Elevating beauty <em className="text-azure-300">&amp; wellness.</em>
            </h2>
          </div>

          <div data-reveal className="flex shrink-0 flex-wrap gap-3 opacity-0">
            <a href="#book" className="btn btn-light btn-lg">
              Book a consultation
            </a>
            <a href={clinic.whatsapp} className="btn btn-ghost btn-lg text-white">
              WhatsApp
            </a>
          </div>
        </div>

        <div className="hairline text-azure-200" />

        {/* ---- Columns ---- */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr] lg:gap-8">
          <div>
            <Logo variant="white" height={38} />
            <p className="mt-5 max-w-[24rem] text-[0.875rem] leading-relaxed text-azure-100/60">
              {clinic.positioning}. Operating as {clinic.legal} under{" "}
              {clinic.licence}.
            </p>

            <ul className="mt-6 flex gap-4">
              {(
                [
                  ["Instagram", clinic.social.instagram],
                  ["Snapchat", clinic.social.snapchat],
                  ["YouTube", clinic.social.youtube],
                  ["LinkedIn", clinic.social.linkedin],
                ] as const
              ).map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[0.78rem] text-azure-200/60 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterCol title="Explore">
            {nav.map((n) => (
              <FooterLink key={n.href} href={n.href}>
                {n.label}
              </FooterLink>
            ))}
            <FooterLink href={clinic.dental} external>
              Azura Dental
            </FooterLink>
          </FooterCol>

          <FooterCol title="Treatments">
            {concerns.map((c) => (
              <FooterLink key={c.id} href="#concerns">
                {c.label}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Visit">
            <li className="text-[0.85rem] leading-relaxed text-azure-100/60">
              {clinic.address}
            </li>
            <li className="text-[0.85rem] leading-relaxed text-azure-100/60">
              {clinic.hours}
            </li>
            <li>
              <a
                href={clinic.phoneHref}
                className="text-[0.85rem] tabular-nums text-azure-100/60 transition-colors duration-200 hover:text-white"
              >
                {clinic.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${clinic.email}`}
                className="text-[0.85rem] text-azure-100/60 transition-colors duration-200 hover:text-white"
              >
                {clinic.email}
              </a>
            </li>
          </FooterCol>
        </div>

        <div className="hairline text-azure-200" />

        <div className="flex justify-center py-7">
          <p className="text-[0.8rem] text-azure-100/70">
            Demo concept by{" "}
            <span className="font-medium text-white">The Auren Studio</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[0.68rem] uppercase tracking-[0.2em] text-azure-300/70">
        {title}
      </p>
      <ul className="mt-5 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="text-[0.85rem] text-azure-100/60 transition-colors duration-200 hover:text-white"
      >
        {children}
      </a>
    </li>
  );
}
