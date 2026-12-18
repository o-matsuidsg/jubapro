import "@fontsource-variable/inter";
import "@/styles/global.css";

export const metadata = {
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH}/images/patinha.svg` },
  title: "Juba Pro | Gestão para pet shops, banho e tosa e hospedagem",
  description: "Conheça a Juba Pro, sistema de gestão para pet shops, banho e tosa, hotel e daycare. Veja os recursos e o plano Full Access.",
};

// Executado antes da pintura e da hidratação, inclusive com movimento reduzido.
const initialScroll = `
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
`;

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR">
      <head><script dangerouslySetInnerHTML={{ __html: initialScroll }}/></head>
      <body>{children}</body>
    </html>
  );
}
