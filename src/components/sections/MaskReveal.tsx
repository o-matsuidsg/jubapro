"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Cada curva é compartilhada pela máscara e pela versão estática.
const transitions = {
  opening: {
    edge: "M0 10 C460 4 840 159 1440 48",
    surface: ".opening", outgoing: ".hero", incoming: ".highlights",
  },
  plans: {
    edge: "M0 58 C540 146 990 -2 1440 12",
    surface: ".plan-surface", outgoing: ".plan-exit", incoming: "#sobre > section:first-child",
  },
};

type Props = { variant: keyof typeof transitions; children: ReactNode };

export default function MaskReveal({ variant, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const { edge, surface, outgoing, incoming } = transitions[variant];
  const opening = variant === "opening";
  const maskId = `${variant}-edge`;

  useLayoutEffect(() => {
    const container = root.current!;
    const trigger = container.firstElementChild!;
    const layer = container.querySelector<HTMLElement>(surface)!;
    const previous = container.querySelector<HTMLElement>(outgoing)!;
    const next = container.querySelector<HTMLElement>(incoming)!;
    const path = container.querySelector<SVGPathElement>("clipPath path")!;
    const curve = container.querySelector<SVGSVGElement>(".block-curve")!;
    if (!CSS.supports("clip-path", `url(#${maskId})`)) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("screen and (prefers-reduced-motion: no-preference)", () => {
      const state = { progress: 0 };
      let height = 0;
      let travel = 0;
      let edgeHeight = 0;

      // Medir só na inicialização e no refresh. A rolagem apenas escreve valores.
      function measure() {
        // O SVG e translateY usam unidades locais, inclusive com zoom CSS.
        height = parseFloat(getComputedStyle(layer).height);
        const scale = layer.getBoundingClientRect().height / height;
        travel = Math.min(trigger.getBoundingClientRect().height, window.innerHeight) / scale;
        edgeHeight = curve.getBoundingClientRect().height / scale;
        render();
      }

      function render() {
        const p = state.progress;
        // A borda se adianta no meio do percurso e volta ao fluxo no final.
        const lift = travel * 0.15 * Math.sin(Math.PI * p) ** 2;
        const y = (height + (opening ? 1 : -1) - edgeHeight - lift) / height;
        path.setAttribute("transform", `translate(0 ${y}) scale(${1 / 1440} ${edgeHeight / (100 * height)})`);
        previous.style.transform = p > 0 && p < 1 ? `translateY(${travel * p * 0.46}px)` : "";
        next.style.transform = p > 0 && p < 1 ? `translateY(${-lift}px)` : "";
      }

      layer.style.setProperty("--mask-edge", `url(#${maskId})`);
      container.dataset.reveal = "active";
      measure();
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger,
          // Ao acessar #planos em telas altas, preservar o card inteiro.
          start: opening ? "clamp(bottom bottom)" : () =>
            trigger.getBoundingClientRect().height > window.innerHeight ? "bottom bottom" : "top top",
          end: "bottom top",
          scrub: true,
          onRefresh: measure,
        },
      })
        .to(state, { progress: 1, duration: 1, onUpdate: render }, 0)
        .to(previous, { opacity: 0, duration: 0.54, ease: "sine.inOut" }, 0.28);

      return () => {
        delete container.dataset.reveal;
        layer.style.removeProperty("--mask-edge");
        previous.style.removeProperty("transform");
        next.style.removeProperty("transform");
        path.removeAttribute("transform");
      };
    });
    return () => media.revert();
  }, [incoming, maskId, opening, outgoing, surface]);

  return (
    <div ref={root} className="mask-reveal" data-transition={variant}>
      {children}
      <svg className="block-curve" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <clipPath id={maskId} clipPathUnits="objectBoundingBox">
            <path d={`${edge} V-10000 H0Z`}/>
          </clipPath>
        </defs>
        <path d={`${edge} V${opening ? 100 : 0} H0Z`}/>
      </svg>
    </div>
  );
}
