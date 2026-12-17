"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { walkPlayer } from "./walkPlayer";

export default function HighlightScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const track = ref.current!;
    const stage = track.querySelector<HTMLElement>(".highlights")!;
    const dog = stage.querySelector<HTMLImageElement>(".puppy")!;
    const faces = stage.querySelectorAll<HTMLElement>(".highlight-face");
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      compact: "(max-width: 950px)",
    }, ({ conditions }) => {
      if (!conditions?.motion) return;
      const compact = conditions.compact;
      const walk = walkPlayer(dog);
      track.dataset.scene = "";

      // O trilho fica no fluxo, independente do deslocamento da máscara da Hero.
      function measure() {
        // Em telas baixas, manter o focinho em cena e deixar o último
        // card continuar pelo fluxo normal se o conjunto não couber.
        const height = stage.offsetHeight;
        const art = stage.querySelector<HTMLElement>(".art")!;
        const header = parseFloat(getComputedStyle(track).getPropertyValue("--header-height")) || 0;
        const limit = header - art.offsetTop + art.offsetHeight * (compact ? .15 : .34);
        const fit = window.innerHeight - height * (compact ? 1 : .9);
        const top = Math.min(0, Math.max(limit, fit));
        track.style.setProperty("--stage-top", top + "px");
        return top;
      }
      const distance = () => track.offsetHeight - stage.offsetHeight;
      measure();

      const entry = gsap.timeline({
        defaults: { ease: "sine.inOut" },
        scrollTrigger: {
          trigger: track, start: "clamp(top 95%)", end: "top top", scrub: true,
          invalidateOnRefresh: true,
        },
      });
      entry.from(stage.querySelectorAll(".eyebrow, h2"), { opacity: 0, duration: .35, stagger: .08 })
        .from(stage.querySelector(".art"), { opacity: 0, duration: .45 }, .18)
        .from(stage.querySelectorAll("article"), { opacity: 0, duration: .36, stagger: .07 }, .38)
        .to(stage.querySelector(".eyebrow"), { opacity: 0, duration: .12 }, .88)
        .to(stage.querySelector("h2"), {
          opacity: () => {
            const heading = stage.querySelector("h2")!;
            const header = parseFloat(getComputedStyle(track).getPropertyValue("--header-height")) || 0;
            return heading.offsetTop + measure() < header ? 0 : 1;
          },
          duration: .12,
        }, .88);

      const angles = compact ? [3, -2, -3] : [9, -10, -7];
      gsap.set(faces, { rotationY: (i) => angles[i], rotationX: compact ? 1 : 3 });

      // Primeiro preservar a leitura, depois mover os planos em sentidos opostos.
      const exit = gsap.timeline({
        defaults: { duration: .72, ease: "sine.inOut" },
        scrollTrigger: {
          trigger: track,
          start: () => "top " + measure() + "px",
          end: () => "+=" + distance(),
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      exit.to(faces, {
        z: compact ? -135 : -320, scale: compact ? .97 : .9,
        rotationY: (i) => angles[i] * 1.6, rotationX: compact ? 3 : 6,
      }, .28)
        .to(dog, { z: compact ? 100 : 175, scale: compact ? 1.05 : 1.12,
          onUpdate() { walk.seek(this.ratio); },
        }, .28);

      return () => {
        walk.dispose();
        delete track.dataset.scene;
        track.style.removeProperty("--stage-top");
      };
    });
    return () => media.revert();
  }, []);

  return <div className="highlight-track" ref={ref}>
    <section className="frame highlights">{children}</section>
  </div>;
}
