"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

/**
 * Motion layer.
 *
 * One Lenis instance drives ScrollTrigger from the GSAP ticker. That
 * single pipeline is what keeps the pinned scenes, the scrubbed 3D
 * rotations and the velocity marquee in lockstep instead of each
 * running its own clock.
 *
 * Components never touch Lenis or ScrollTrigger directly — they call
 * the primitives below from useGSAP() and let the scope clean up.
 *
 * Curves are the animate skill's, not hand-rolled:
 *   ease-out     cubic-bezier(0.23, 1, 0.32, 1)   → "power4.out"-ish
 *   ease-in-out  cubic-bezier(0.77, 0, 0.175, 1)
 */

let registered = false;
let lenis: Lenis | null = null;

/** Live scroll telemetry, read by the velocity-reactive pieces. */
export const scrollState = { velocity: 0, direction: 1 as 1 | -1, progress: 0 };

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  registered = true;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Pointer-driven effects are meaningless on touch and fire false hovers. */
export function hasFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * Register at import time, not from a component effect.
 *
 * useGSAP runs on useLayoutEffect, which fires before every useEffect
 * on the page — so registering inside <SmoothScroll/>'s effect happens
 * *after* the first components have already asked for a scrollTrigger,
 * and GSAP drops those with "Missing plugin?". Doing it in the module
 * body means the plugins are in place the moment anything imports this.
 */
registerGsap();

/* ------------------------------------------------------------------ *
 * Smooth scroll
 * ------------------------------------------------------------------ */

export function initLenis() {
  if (lenis || typeof window === "undefined") return null;
  registerGsap();

  if (prefersReducedMotion()) {
    // Native scrolling only — telemetry stays live so the progress
    // rail keeps tracking.
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollState.progress = max > 0 ? window.scrollY / max : 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return null;
  }

  lenis = new Lenis({
    duration: 1.1,
    // Long tail — the page should feel weighted, like a heavy door.
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.6,
  });

  lenis.on("scroll", (e: Lenis) => {
    scrollState.velocity = e.velocity;
    // Lenis reports 0 at rest; hold the last real direction so the
    // marquee doesn't snap to neutral every time you pause.
    if (e.direction === 1 || e.direction === -1) scrollState.direction = e.direction;
    scrollState.progress = e.progress;
    ScrollTrigger.update();
  });

  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

export function destroyLenis() {
  lenis?.destroy();
  lenis = null;
}

/** Freeze the page — used while the loader owns the screen. */
export function lockScroll(locked: boolean) {
  if (typeof document === "undefined") return;
  if (locked) {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  } else {
    lenis?.start();
    document.documentElement.style.overflow = "";
  }
}

export function scrollTo(target: string | number) {
  if (lenis) lenis.scrollTo(target, { offset: -76, duration: 1.3 });
  else if (typeof target === "string") {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  }
}

/* ------------------------------------------------------------------ *
 * Text
 * ------------------------------------------------------------------ */

type SplitOpts = { delay?: number; trigger?: boolean; start?: string; stagger?: number };

/** Wrap each split part in an overflow-hidden block so it rises out of a mask. */
function mask(parts: Element[]) {
  parts.forEach((part) => {
    const wrapper = document.createElement("span");
    wrapper.style.display = "block";
    wrapper.style.overflow = "hidden";
    // Descenders clip without a little breathing room.
    wrapper.style.paddingBottom = "0.12em";
    wrapper.style.marginBottom = "-0.12em";
    part.parentNode?.insertBefore(wrapper, part);
    wrapper.appendChild(part);
    (part as HTMLElement).style.display = "block";
  });
}

/** Lines sweep up out of a mask. The workhorse for section headings. */
export function splitLinesIn(el: HTMLElement, opts: SplitOpts = {}) {
  if (prefersReducedMotion()) {
    gsap.set(el, { autoAlpha: 1 });
    return null;
  }

  const split = new SplitText(el, { type: "lines", linesClass: "gs-line" });
  mask(split.lines);
  gsap.set(el, { autoAlpha: 1 });

  gsap.from(split.lines, {
    yPercent: 115,
    duration: 1.1,
    ease: "power4.out",
    stagger: opts.stagger ?? 0.08,
    delay: opts.delay ?? 0,
    scrollTrigger:
      opts.trigger === false
        ? undefined
        : { trigger: el, start: opts.start ?? "top 86%", once: true },
  });

  return split;
}

/**
 * Word-level with a whisper of rotation. Reserved for the hero and one
 * or two display moments, so it stays an event rather than a tic.
 */
export function splitWordsIn(el: HTMLElement, opts: SplitOpts = {}) {
  if (prefersReducedMotion()) {
    gsap.set(el, { autoAlpha: 1 });
    return null;
  }

  const split = new SplitText(el, {
    type: "lines,words",
    linesClass: "gs-line",
    wordsClass: "gs-word",
  });
  mask(split.lines);
  gsap.set(el, { autoAlpha: 1 });

  gsap.from(split.words, {
    yPercent: 118,
    rotate: 3,
    duration: 1.15,
    ease: "power4.out",
    stagger: opts.stagger ?? 0.042,
    delay: opts.delay ?? 0,
    scrollTrigger:
      opts.trigger === false
        ? undefined
        : { trigger: el, start: opts.start ?? "top 86%", once: true },
  });

  return split;
}

/* ------------------------------------------------------------------ *
 * Scroll primitives
 * ------------------------------------------------------------------ */

/** Soft entrance for supporting copy. Deliberately quieter than headings. */
export function revealOnScroll(scope: HTMLElement, selector = "[data-reveal]") {
  const targets = gsap.utils.toArray<HTMLElement>(selector, scope);
  if (!targets.length) return;

  if (prefersReducedMotion()) {
    gsap.set(targets, { autoAlpha: 1, y: 0 });
    return;
  }

  targets.forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 26 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.95,
        ease: "power3.out",
        delay: Number(el.dataset.revealDelay ?? 0),
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      },
    );
  });
}

/** Number that counts as the section scrolls, rather than on a timer. */
export function scrubCount(
  el: HTMLElement,
  value: number,
  prefix = "",
  suffix = "",
  trigger?: Element,
) {
  const state = { n: 0 };
  const write = () => {
    el.textContent = `${prefix}${Math.round(state.n)}${suffix}`;
  };

  if (prefersReducedMotion()) {
    state.n = value;
    write();
    return;
  }

  gsap.to(state, {
    n: value,
    ease: "none",
    onUpdate: write,
    scrollTrigger: { trigger: trigger ?? el, start: "top 88%", end: "bottom 62%", scrub: 0.6 },
  });
}

/** Scroll-linked parallax. Positive `strength` trails the page. */
export function parallax(el: HTMLElement, strength = 8) {
  if (prefersReducedMotion()) return;

  gsap.fromTo(
    el,
    { yPercent: -strength },
    {
      yPercent: strength,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
    },
  );
}

/** Clip-path wipe, fired once on entry. */
export function maskWipe(el: HTMLElement, from = "inset(0% 0% 100% 0%)") {
  if (prefersReducedMotion()) {
    gsap.set(el, { clipPath: "none" });
    return;
  }

  gsap.fromTo(
    el,
    { clipPath: from },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      ease: "power3.out",
      duration: 1.4,
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    },
  );
}

/* ------------------------------------------------------------------ *
 * 3D
 *
 * Everything here assumes an ancestor carries `.scene-3d` (which owns
 * the perspective) and the moving element carries `.layer-3d`.
 * Perspective on the parent rather than per-element is what makes
 * sibling layers share one vanishing point instead of each having
 * their own — the difference between a real scene and stacked cards.
 * ------------------------------------------------------------------ */

/**
 * Pointer-tracked tilt. Rotation is derived from the pointer's offset
 * within the element, and `quickTo` retargets an in-flight tween from
 * its current value rather than restarting — so moving the cursor fast
 * never produces a jump.
 *
 * Returns a cleanup function; callers inside useGSAP can ignore it,
 * since the scope reverts listeners added through gsap.
 */
export function tilt3d(
  el: HTMLElement,
  opts: { max?: number; scale?: number; lift?: number; glare?: HTMLElement | null } = {},
) {
  // Decorative and pointer-only — it has no meaning on touch, and
  // vestibular users should not get it at all.
  if (prefersReducedMotion() || !hasFinePointer()) return () => {};

  const max = opts.max ?? 9;
  const scale = opts.scale ?? 1.02;
  const lift = opts.lift ?? 14;

  // Independent springs per axis. A single tween across both desyncs
  // the moment X and Y move at different rates.
  const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" });
  const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" });
  const tz = gsap.quickTo(el, "z", { duration: 0.5, ease: "power3.out" });
  // quickTo needs a resettable single property — `scale` is a shorthand
  // for the two axes, so it has to be driven as scaleX/scaleY.
  const scx = gsap.quickTo(el, "scaleX", { duration: 0.5, ease: "power3.out" });
  const scy = gsap.quickTo(el, "scaleY", { duration: 0.5, ease: "power3.out" });
  const sc = (v: number) => {
    scx(v);
    scy(v);
  };

  const gx = opts.glare ? gsap.quickTo(opts.glare, "xPercent", { duration: 0.5, ease: "power3.out" }) : null;
  const gy = opts.glare ? gsap.quickTo(opts.glare, "yPercent", { duration: 0.5, ease: "power3.out" }) : null;
  const ga = opts.glare ? gsap.quickTo(opts.glare, "opacity", { duration: 0.4, ease: "power2.out" }) : null;

  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    // −0.5 … 0.5, measured from the element's centre.
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;

    // Y-rotation follows horizontal travel; X-rotation is inverted so
    // pushing the cursor up tips the top edge away, as a real panel would.
    ry(px * max * 2);
    rx(-py * max * 2);

    gx?.(px * 60);
    gy?.(py * 60);
  };

  const onEnter = () => {
    tz(lift);
    sc(scale);
    ga?.(1);
  };

  const onLeave = () => {
    rx(0);
    ry(0);
    tz(0);
    sc(1);
    ga?.(0);
  };

  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerenter", onEnter);
  el.addEventListener("pointerleave", onLeave);

  return () => {
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerenter", onEnter);
    el.removeEventListener("pointerleave", onLeave);
  };
}

/**
 * Whole-scene pointer parallax: layers drift by a per-layer depth,
 * read from `data-depth`. Negative depths travel against the pointer,
 * which is what sells the near/far separation in the hero.
 *
 * Driven from the scene element rather than window so the effect stops
 * at the section boundary instead of tracking the whole page.
 */
export function pointerScene(scene: HTMLElement, selector = "[data-depth]") {
  if (prefersReducedMotion() || !hasFinePointer()) return () => {};

  const layers = gsap.utils.toArray<HTMLElement>(selector, scene);
  if (!layers.length) return () => {};

  const setters = layers.map((layer) => ({
    depth: Number(layer.dataset.depth ?? 1),
    rot: Number(layer.dataset.depthRot ?? 0),
    x: gsap.quickTo(layer, "x", { duration: 1.1, ease: "power3.out" }),
    y: gsap.quickTo(layer, "y", { duration: 1.1, ease: "power3.out" }),
    ry: gsap.quickTo(layer, "rotationY", { duration: 1.1, ease: "power3.out" }),
  }));

  const onMove = (e: PointerEvent) => {
    const r = scene.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;

    setters.forEach((s) => {
      s.x(px * s.depth * -34);
      s.y(py * s.depth * -22);
      if (s.rot) s.ry(px * s.rot);
    });
  };

  const onLeave = () => {
    setters.forEach((s) => {
      s.x(0);
      s.y(0);
      if (s.rot) s.ry(0);
    });
  };

  scene.addEventListener("pointermove", onMove);
  scene.addEventListener("pointerleave", onLeave);

  return () => {
    scene.removeEventListener("pointermove", onMove);
    scene.removeEventListener("pointerleave", onLeave);
  };
}

/**
 * Cards that enter by rotating up out of the page plane, as if hinged
 * along their bottom edge. Staggered so the group reads as one gesture.
 */
export function flipIn3d(cards: HTMLElement[], stagger = 0.07) {
  if (!cards.length) return;

  if (prefersReducedMotion()) {
    gsap.set(cards, { autoAlpha: 1, rotationX: 0, y: 0 });
    return;
  }

  gsap.fromTo(
    cards,
    { autoAlpha: 0, rotationX: -32, y: 46, transformOrigin: "50% 100%" },
    {
      autoAlpha: 1,
      rotationX: 0,
      y: 0,
      duration: 1.05,
      ease: "power3.out",
      stagger,
      scrollTrigger: { trigger: cards[0].parentElement ?? cards[0], start: "top 82%", once: true },
    },
  );
}

export { gsap, ScrollTrigger, SplitText };
