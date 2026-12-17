// Usar as posições de layout, independentes dos deslocamentos temporários do GSAP.
function documentTop(element: HTMLElement) {
  let top = 0;
  for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) {
    top += node.offsetTop;
  }
  return top;
}

export function scrollPosition(target: HTMLElement, header: HTMLElement) {
  if (target.id === "inicio") return 0;
  const start = documentTop(target);
  const offset = header.getBoundingClientRect().bottom + 8;
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  if (target.id === "contato") return start - offset;
  if (target.id === "sobre") {
    const curve = target.parentElement!.querySelector(".block-curve")!.getBoundingClientRect().height;
    if (mobile) return start - offset - curve;
    // A ilustração da abertura institucional começa antes do título.
    return start + Math.min(curve * 0.72, Math.max(0, target.clientWidth * 0.11 - offset));
  }
  const label = target.querySelector<HTMLElement>(".eyebrow");
  if (!label) return start - offset;
  const titleTop = documentTop(label) + parseFloat(getComputedStyle(label).paddingTop);
  return titleTop - offset + (mobile ? 6 : 0);
}
