import type { ReactNode } from "react";

export default function HighlightCard({ children }: { children: ReactNode }) {
  return (
    <article>
      <div className="highlight-face">
        <div className="highlight-plane">{children}</div>
      </div>
    </article>
  );
}
