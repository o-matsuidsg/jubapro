"use client";

import gsap from "gsap";
import Image from "@/components/ui/SiteImage";
import { useLayoutEffect, useRef } from "react";

// Limites nos espaços entre as letras do SVG original (1152 × 268).
const cuts = [330, 415, 538, 661, 803, 954, 1040, 1152];
const centeredPaw = ((1152 - 313) / 2 / 1152) * 100;

export default function BrandIntro() {
  const overlay = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = overlay.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || getComputedStyle(root).visibility === "hidden") return;

    const context = gsap.context(() => {
      const logo = root.querySelector(".intro-logo")!;
      // Mover o recorte inteiro mantém cada glifo intacto durante a entrada.
      const letters = root.querySelectorAll(".intro-mask");
      gsap.set(logo, { x: 0, xPercent: centeredPaw });
      gsap.timeline()
        .to(logo, { xPercent: 0, duration: 1.45, ease: "power2.inOut" }, 0.45)
        .fromTo(letters, {
          opacity: 0, xPercent: 10, filter: "blur(2px)",
        }, {
          opacity: 1, xPercent: 0, filter: "blur(0px)",
          stagger: 0.08, duration: 0.65, ease: "power2.out",
        }, 0.98)
        .set(".intro-original", { opacity: 1 })
        .set(".intro-mask, .intro-paw", { visibility: "hidden" })
        .to(root, { autoAlpha: 0, duration: 0.45, ease: "sine.inOut" }, 2.55);
    }, root);

    const skip = () => {
      context.revert();
      root.hidden = true;
    };
    motion.addEventListener("change", skip);
    window.addEventListener("focusin", skip, { once: true });
    return () => {
      motion.removeEventListener("change", skip);
      window.removeEventListener("focusin", skip);
      context.revert();
    };
  }, []);

  return <div ref={overlay} className="loading" aria-hidden="true">
    <div className="intro-logo" style={{transform: `translateX(${centeredPaw}%)`}}>
      <Image className="intro-paw" src="/images/patinha.svg" width={313} height={268} priority alt=""/>
      {cuts.slice(1).map((end, index) => {
        const start = cuts[index];
        const width = end - start;
        return <span className="intro-mask" key={start}
          style={{left: `${start / 1152 * 100}%`, width: `${width / 1152 * 100}%`}}>
          <span className="intro-letter">
            <Image src="/images/logo.svg" width={1152} height={268} priority alt=""
              style={{width: `${1152 / width * 100}%`, left: `${-start / width * 100}%`}}/>
          </span>
        </span>;
      })}
      <Image className="intro-original" src="/images/logo.svg" width={1152} height={268} priority alt=""/>
    </div>
  </div>;
}
