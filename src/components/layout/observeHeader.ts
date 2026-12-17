// Ler a superfície visível após o recorte SVG. Textos, botões e ícones
// individuais não devem mudar o tema do menu.
const surfaces = ".opening, .highlights, #recursos, .pricing, .plan-surface, #sobre, footer, .mask-reveal";
const light = ".highlights, #recursos, .plan-surface, [data-transition=opening]";

export function observeHeader(header: HTMLElement) {
  const plan = document.querySelector<HTMLElement>(".plan-exit");
  let frame = 0;
  let x = 0;
  let y = 0;

  function onPaper(position: number) {
    const surface = document.elementsFromPoint(x, position).find(el => el.matches(surfaces));
    if (surface?.matches(".pricing") && plan) {
      // A máscara mantém a geometria do card mesmo depois do fade-out.
      const opacity = Number(getComputedStyle(plan).opacity) * Number(getComputedStyle(surface).opacity);
      return opacity < 0.85 || surface.getBoundingClientRect().top > 0;
    }
    return surface?.matches(light) ?? false;
  }

  function update() {
    frame = 0;
    // Manter a cor anterior enquanto a borda atravessa esta faixa de 12 px.
    const above = onPaper(y - 6);
    if (above === onPaper(y + 6)) header.classList.toggle("on-paper", above);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function measure() {
    const { width, height } = header.getBoundingClientRect();
    const row = header.querySelector(".header-row")!;
    x = width / 2;
    y = (height + parseFloat(getComputedStyle(row).paddingTop)) / 2;
    document.documentElement.style.setProperty("--header-height", height + "px");
    schedule();
  }

  const observer = new ResizeObserver(measure);
  observer.observe(header);
  measure();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("scrollend", schedule);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("scrollend", schedule);
    document.documentElement.style.removeProperty("--header-height");
  };
}
