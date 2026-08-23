"use client";

import { useGSAP } from "@gsap/react";
import { useMemo, useRef, useState } from "react";
import { clinic, concerns } from "@/lib/content";
import { revealOnScroll, splitLinesIn } from "@/lib/motion";

/**
 * The booking section — the page's actual job.
 *
 * There is no backend here, and rather than fake a submit that goes
 * nowhere, the form composes a pre-filled WhatsApp message and hands
 * the visitor to the clinic's real number. In Oman that is how clinic
 * bookings are actually made, so the "demo" path and the production
 * path are the same path: reception receives a structured enquiry with
 * the name, the concern and the preferred time already in it.
 *
 * Everything stays client-side, so no patient detail is transmitted
 * anywhere until the person taps send in their own WhatsApp.
 */
export default function Book() {
  const root = useRef<HTMLElement>(null);

  const [name, setName] = useState("");
  const [concern, setConcern] = useState("");
  const [when, setWhen] = useState("");
  const [note, setNote] = useState("");

  useGSAP(
    () => {
      splitLinesIn(root.current!.querySelector<HTMLElement>("[data-head]")!);
      revealOnScroll(root.current!);
    },
    { scope: root },
  );

  const waLink = useMemo(() => {
    const lines = [
      "Hello Azura Clinic, I'd like to book a consultation.",
      "",
      name.trim() && `Name: ${name.trim()}`,
      concern && `Interested in: ${concern}`,
      when && `Preferred time: ${when}`,
      note.trim() && `Note: ${note.trim()}`,
    ].filter(Boolean);

    return `${clinic.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [name, concern, when, note]);

  const ready = name.trim().length > 1 && concern !== "";

  return (
    <section ref={root} id="book" data-nav="light" className="relative bg-mist py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-16">
          {/* ---- Left: the ask ---- */}
          <div>
            <p data-reveal className="eyebrow opacity-0">
              Book
            </p>
            <h2 data-head className="h-section gs-hide mt-5">
              Start with a <em>conversation</em>, not a treatment.
            </h2>
            <p data-reveal data-reveal-delay="0.08" className="lede mt-6 max-w-[32rem] opacity-0">
              Tell us roughly what you&apos;re after and when suits. Reception
              will confirm a slot with a specialist — usually the same day.
            </p>

            <div data-reveal data-reveal-delay="0.14" className="mt-10 space-y-5 opacity-0">
              <Detail label="Clinic">
                {clinic.address}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapsQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-2 whitespace-nowrap text-azure-700 underline underline-offset-4"
                >
                  Directions
                </a>
              </Detail>

              <Detail label="Hours">{clinic.hours}</Detail>

              <Detail label="Call">
                <a href={clinic.phoneHref} className="tabular-nums hover:text-azure-700">
                  {clinic.phone}
                </a>
                <span className="mx-2 opacity-30">·</span>
                <span className="tabular-nums">{clinic.mobile}</span>
              </Detail>

              <Detail label="Email">
                <a href={`mailto:${clinic.email}`} className="hover:text-azure-700">
                  {clinic.email}
                </a>
              </Detail>

              <Detail label="Licence">{clinic.licence}</Detail>
            </div>

            <p
              data-reveal
              className="mt-9 max-w-[30rem] rounded-2xl border border-azure-100 bg-azure-50 p-4 text-[0.8rem] leading-relaxed text-slate-cool opacity-0"
            >
              Instalments available. The clinic runs an EPP payment plan, and
              the full course cost is confirmed in writing at consultation —
              before anything is booked.
            </p>
          </div>

          {/* ---- Right: the form ---- */}
          <div data-reveal data-reveal-delay="0.1" className="opacity-0">
            <form
              className="card rounded-[1.6rem] p-7 sm:p-9"
              onSubmit={(e) => e.preventDefault()}
            >
              <p className="text-[0.72rem] uppercase tracking-[0.16em] text-azure-600">
                Consultation request
              </p>

              <div className="mt-7 space-y-5">
                <Field label="Your name" htmlFor="bk-name">
                  <input
                    id="bk-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    autoComplete="name"
                    className="input"
                  />
                </Field>

                <Field label="What would you like to discuss?" htmlFor="bk-concern">
                  <select
                    id="bk-concern"
                    value={concern}
                    onChange={(e) => setConcern(e.target.value)}
                    className="input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 12 8%22 fill=%22none%22 stroke=%22%235b6b87%22 stroke-width=%221.5%22><path d=%22M1 1.5 6 6.5 11 1.5%22/></svg>')] bg-[length:12px] bg-[right_1.1rem_center] bg-no-repeat pr-11"
                  >
                    <option value="">Select a concern…</option>
                    {concerns.map((c) => (
                      <optgroup key={c.id} label={c.label}>
                        {c.treatments.map((t) => (
                          <option key={t.slug} value={t.name}>
                            {t.name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                    <option value="Not sure — please advise">
                      Not sure — please advise
                    </option>
                  </select>
                </Field>

                <Field label="Preferred time" htmlFor="bk-when">
                  <div className="flex flex-wrap gap-2">
                    {["Morning", "Afternoon", "Evening", "Weekend"].map((slot) => {
                      const on = when === slot;
                      return (
                        <button
                          key={slot}
                          id={slot === "Morning" ? "bk-when" : undefined}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setWhen(on ? "" : slot)}
                          className={`btn btn-sm border ${
                            on
                              ? "border-azure-700 bg-azure-700 text-white"
                              : "border-mist bg-white text-ink/70 hover:border-azure-200"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </Field>

                <Field label="Anything we should know? (optional)" htmlFor="bk-note">
                  <textarea
                    id="bk-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Previous treatments, medication, skin sensitivities…"
                    className="input resize-none"
                  />
                </Field>
              </div>

              <a
                href={ready ? waLink : undefined}
                target="_blank"
                rel="noreferrer"
                aria-disabled={!ready}
                onClick={(e) => {
                  if (!ready) e.preventDefault();
                }}
                className={`btn btn-lg mt-8 w-full ${
                  ready
                    ? "bg-[#25D366] text-[#07361b] hover:bg-[#1fbe5a]"
                    : "cursor-not-allowed bg-mist text-slate-cool"
                }`}
              >
                <WhatsAppIcon />
                {ready ? "Send on WhatsApp" : "Add your name and concern"}
              </a>

              <a href={clinic.phoneHref} className="btn btn-ghost mt-2.5 w-full text-ink">
                Or call {clinic.phone}
              </a>

              <p className="mt-5 text-center text-[0.72rem] leading-relaxed text-slate-cool">
                Nothing is sent until you tap send in WhatsApp. Your details stay
                on your device.
              </p>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.85rem;
          border: 1px solid var(--color-mist);
          background: var(--color-porcelain);
          padding: 0.85rem 1rem;
          font-size: 0.925rem;
          color: var(--color-ink);
          transition:
            border-color 0.2s var(--ease-out),
            background-color 0.2s var(--ease-out),
            box-shadow 0.2s var(--ease-out);
        }
        .input::placeholder { color: var(--color-slate-cool); opacity: 0.65; }
        .input:focus {
          outline: none;
          background: #fff;
          border-color: var(--color-azure-400);
          box-shadow: 0 0 0 3px rgb(26 122 241 / 0.12);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-[0.8rem] font-medium text-ink/80">
        {label}
      </label>
      {children}
    </div>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-4 border-b border-azure-100 pb-4">
      <span className="text-[0.7rem] uppercase tracking-[0.14em] text-slate-cool">
        {label}
      </span>
      <span className="text-[0.925rem] leading-relaxed text-ink">{children}</span>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}
