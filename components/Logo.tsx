import { asset } from "@/lib/asset";

/**
 * The clinic's actual wordmark, not a redraw.
 *
 * The supplied artwork is pure white on an alpha mask, so the azure
 * variant is generated from that same mask (`logo-azure.png`) rather
 * than being separate artwork — the two are glyph-identical, and the
 * only thing that changes between them is the fill.
 *
 * Aspect is 558×178, so height drives the size and width follows.
 */
export default function Logo({
  variant = "azure",
  className = "",
  height = 30,
  style,
}: {
  variant?: "azure" | "white";
  className?: string;
  height?: number;
  style?: React.CSSProperties;
}) {
  const src = asset(variant === "white" ? "/assets/logo-white.png" : "/assets/logo-azure.png");

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={src}
      alt="Azura Clinic"
      width={558}
      height={178}
      className={`w-auto transition-opacity duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${className}`}
      style={{ height, ...style }}
    />
  );
}
