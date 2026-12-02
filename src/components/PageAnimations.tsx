"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
  Page-wide GSAP animations. Renders nothing: it animates the server-rendered
  markup.

  - The hero has its own intro timeline on load.
  - Any element with data-anim="<variant>" animates once when scrolled into
    view. Variants are defined in `variants` below; ones with `children: true`
    animate the element's children one after another instead of the element.

  Each section uses a different variant (and some use none) so scrolling stays
  calm and doesn't repeat the same motion over and over.

  Start states are set by GSAP as soon as this mounts, so elements are already
  hidden before they scroll into view. The `js-anim` class (inline script in
  layout.tsx + globals.css) only covers the first paint, before this runs.
  Users who prefer reduced motion get no animation at all.
*/

type Variant = {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  children?: boolean;
};

const variants: Record<string, Variant> = {
  // Section headings: a short, quiet rise. The one shared motif.
  head: {
    from: { autoAlpha: 0, y: 24 },
    to: { autoAlpha: 1, y: 0, duration: 0.7 },
  },
  // Problems: each column is drawn in left to right, like its accent line.
  wipe: {
    children: true,
    from: { autoAlpha: 0, clipPath: "inset(0% 100% 0% 0%)" },
    to: {
      autoAlpha: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1,
      ease: "power2.inOut",
      stagger: 0.18,
      clearProps: "clipPath",
    },
  },
  // Combo sets: cards rise from further down with a slight tilt back.
  rise: {
    children: true,
    from: { autoAlpha: 0, y: 64, rotateX: -12, transformPerspective: 900, transformOrigin: "50% 100%" },
    to: { autoAlpha: 1, y: 0, rotateX: 0, duration: 1, stagger: 0.12, ease: "power3.out" },
  },
  // Lesson steps: opacity only, a calm beat after the busier sets.
  fade: {
    children: true,
    from: { autoAlpha: 0 },
    to: { autoAlpha: 1, duration: 0.9, stagger: 0.15, ease: "power1.out" },
  },
  // Offer: the cards settle in from a small zoom, together.
  zoom: {
    children: true,
    from: { autoAlpha: 0, scale: 0.94 },
    to: { autoAlpha: 1, scale: 1, duration: 0.9, stagger: 0.1, ease: "power3.out" },
  },
  // Testimonials: the whole row fades in at once.
  soft: {
    from: { autoAlpha: 0 },
    to: { autoAlpha: 1, duration: 1 },
  },
  // Teacher photo: revealed upward, like a curtain.
  curtain: {
    from: { autoAlpha: 0, clipPath: "inset(100% 0% 0% 0%)" },
    to: {
      autoAlpha: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1.2,
      ease: "power3.inOut",
      clearProps: "clipPath", // lets the photo's offset shadow show again
    },
  },
  // Teacher copy: slides in beside the photo, slightly after it.
  side: {
    from: { autoAlpha: 0, x: 32 },
    to: { autoAlpha: 1, x: 0, duration: 0.9, delay: 0.25 },
  },
};

export default function PageAnimations() {
  useGSAP(() => {
    // Tell the layout's fallback timer that GSAP is running.
    (window as Window & { __animReady?: boolean }).__animReady = true;

    // If the fallback timer already revealed the page (very slow load), don't
    // re-hide what the visitor can already see.
    const late = !document.documentElement.classList.contains("js-anim");

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.defaults({ ease: "power3.out", duration: 0.8 });

      // ---------- Hero intro ----------
      if (!late) {
        gsap
          .timeline({ delay: 0.1 })
          .fromTo(".hdr", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: "power1.out" })
          .fromTo(
            ".hero-copy > *",
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, stagger: 0.09 },
            "<0.1",
          )
          // The eyebrow's 8 beat dots pop in like a count: 1-2-3-(4)-5-6-7-(8)
          .fromTo(
            ".hero .beats i",
            { scale: 0 },
            { scale: 1, stagger: 0.06, duration: 0.35, ease: "back.out(3)" },
            "<0.15",
          )
          // The video opens out from its centre
          .fromTo(
            ".hero .video",
            { autoAlpha: 0, clipPath: "inset(12% 12% 12% 12% round 20px)" },
            {
              autoAlpha: 1,
              clipPath: "inset(0% 0% 0% 0% round 20px)",
              duration: 1.2,
              ease: "power3.inOut",
              clearProps: "clipPath",
            },
            "<0.1",
          )
          .fromTo(
            ".hero .video-bar span",
            { scaleX: 0 },
            { scaleX: 1, transformOrigin: "left center", duration: 1.2, ease: "power2.inOut" },
            "-=0.4",
          );
      }

      // ---------- Scroll reveals ----------
      gsap.utils.toArray<HTMLElement>("[data-anim]").forEach((el) => {
        const v = variants[el.dataset.anim ?? ""];
        if (!v) return;
        if (late && el.getBoundingClientRect().top < window.innerHeight) return;

        const targets = v.children ? Array.from(el.children) : el;

        // Hide now, while it's still off screen, so it never flashes.
        gsap.set(targets, v.from);
        if (v.children) gsap.set(el, { autoAlpha: 1 }); // container visible, children hidden

        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => gsap.to(targets, v.to),
        });
      });

      // Founding-price badge pops in once the offer cards have settled
      gsap.fromTo(
        ".badge",
        { autoAlpha: 0, scale: 0.6, rotate: -8 },
        {
          autoAlpha: 1,
          scale: 1,
          rotate: 0,
          duration: 0.6,
          delay: 0.6,
          ease: "back.out(2.5)",
          scrollTrigger: { trigger: ".offer", start: "top 85%", once: true },
        },
      );
    });

    return () => mm.revert();
  });

  return null;
}
