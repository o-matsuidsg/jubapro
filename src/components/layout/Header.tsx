"use client";

import { useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Brand from "./Brand";
import { contact, login } from "@/lib/links";
import { observeHeader } from "./observeHeader";
import { scrollPosition } from "./scrollPosition";

function destination(hash: string) {
  const id = hash === "#plano" ? "planos" : hash.slice(1);
  return id && document.getElementById(id);
}

export default function Header() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const header = ref.current!;
    const disconnect = observeHeader(header);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    function navigate(target: HTMLElement, instant = false) {
      const top = scrollPosition(target, header);
      if (!instant) {
        const focus = target.id === "inicio" ? header : target;
        focus.tabIndex = -1;
        focus.focus({ preventScroll: true });
      }
      window.scrollTo({ top: Math.max(0, top), behavior: instant || reduced.matches ? "instant" : "smooth" });
    }

    function onLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey ||
          event.shiftKey || event.metaKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const target = link && destination(link.hash);
      if (!target) return;
      event.preventDefault();
      navigate(target);
    }

    // Aceitar links antigos sem manter fragmentos na barra de endereço.
    function consumeHash() {
      const target = destination(location.hash);
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
      if (target) navigate(target, true);
    }

    const reload = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming)?.type === "reload";
    if (reload) window.scrollTo({ top: 0, behavior: "instant" });
    else consumeHash();
    const frame = requestAnimationFrame(() => ScrollTrigger.update());
    document.addEventListener("click", onLink);
    window.addEventListener("hashchange", consumeHash);
    return () => {
      cancelAnimationFrame(frame);
      disconnect();
      document.removeEventListener("click", onLink);
      window.removeEventListener("hashchange", consumeHash);
    };
  }, []);

  return (
    <header ref={ref}>
      <div className="frame">
        <div className="header-row">
          <span className="wordmark"><Brand /></span>
          <nav aria-label="Principal">
            <a href="#recursos">Recursos</a>
            <a href="#planos">Planos</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="links">
            <a href={login} aria-disabled={!login}>Entrar</a>
            <a className="outline-link" href={contact} aria-disabled={!contact}>WhatsApp</a>
          </div>
        </div>
      </div>
    </header>
  );
}
