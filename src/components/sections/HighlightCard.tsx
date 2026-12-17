import type { ReactNode } from "react";

export default function HighlightCard({ children }: { children: ReactNode }) {
  return <article><div className="highlight-face">{children}</div></article>;
}
