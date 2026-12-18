import Image from "@/components/ui/SiteImage";
import HighlightCard from "./HighlightCard";
import HighlightScene from "./HighlightScene";

const cards = [
  ["whatsapp", <>Comunicação<br/>e automação</>, "Integração com WhatsApp, confirmações, lembretes automáticos e mensagens personalizadas."],
  ["calendario", <>Pacotes e<br/>Fidelização</>, "Transforme atendimentos pontuais em clientes recorrentes."],
  ["camadas", <>Um plano.<br/>Acesso completo.</>, <>Todas as funcionalidades por um ÚNICO VALOR.<br/>SEM COBRANÇAS EXTRAS!</>],
] as const;

export default function Highlights() {
  return <HighlightScene>
    <p className="eyebrow">Diferenciais</p>
    <h2>Muito além da<br/><mark>Gestão.</mark></h2>
    <div className="art">
      <Image className="wave" src="/images/forma-diferenciais.svg" width={818} height={374} alt=""/>
      <Image className="puppy" src="/images/diferenciais.png" alt="" width={804} height={766} sizes="(max-width:950px) 70vw, 42vw"/>
    </div>
    {cards.map(([icon, title, text]) => <HighlightCard key={icon}>
      <h3><Image src={`/icons/${icon}.svg`} width={75} height={75} alt=""/>{title}</h3>
      <p>{text}</p>
    </HighlightCard>)}
  </HighlightScene>;
}
