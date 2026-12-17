"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function reveal(trigger: HTMLElement, targets: HTMLElement[], delay = 0) {
  gsap.from(targets, {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    delay,
    ease: "power2.out",
    clearProps: "transform,opacity",
    scrollTrigger: {
      trigger,
      start: "top bottom",
      end: "bottom top",
      // Concluir mesmo com a rolagem parada. Rearmar só fora da tela.
      toggleActions: "play complete complete reset",
    },
  });
}

export default function ScrollReveals({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add({
      enabled: "screen and (prefers-reduced-motion: no-preference)",
      stacked: "(max-width: 700px)",
    }, ({ conditions }) => {
      if (!conditions?.enabled) return;
      const animated: HTMLElement[] = [];
      root.current?.querySelectorAll<HTMLElement>("[data-enter]").forEach((group) => {
        const targets = group.dataset.enter
          ? Array.from(group.querySelectorAll<HTMLElement>(":scope > *"))
          : [group];
        animated.push(...targets);
        const row = group.dataset.enter === "row";
        if (group.dataset.enter === "items" || (row && conditions.stacked)) {
          // Cada unidade empilhada entra ao chegar à viewport.
          targets.forEach((child, i) => reveal(child, [child], row ? i * 0.1 : 0));
        } else {
          reveal(group, targets);
        }
      });
      return () => {
        // Uma troca de breakpoint pode interromper o stagger antes do clearProps.
        for (const element of animated) {
          element.style.removeProperty("transform");
          element.style.removeProperty("opacity");
        }
      };
    });
    return () => motion.revert();
  }, []);

  return <main id="inicio" ref={root}>{children}</main>;
}
