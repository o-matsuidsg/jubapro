// Quadros transparentes já decodificados, na ordem da passada.
// Sem material de caminhada, a imagem original permanece intacta.
export function walkPlayer(dog: HTMLImageElement, frames: readonly HTMLImageElement[] = []) {
  const original = dog.src;
  const sources = dog.srcset;
  let current = -1;
  return {
    seek(progress: number) {
      if (!frames.length) return;
      const index = Math.round(Math.max(0, Math.min(1, progress)) * (frames.length - 1));
      if (index === current) return;
      if (current < 0) dog.removeAttribute("srcset");
      dog.src = frames[index].src;
      current = index;
    },
    dispose() {
      if (current < 0) return;
      dog.srcset = sources;
      dog.src = original;
    },
  };
}
