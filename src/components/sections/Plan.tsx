import Image from "@/components/ui/SiteImage";
import Action from "@/components/ui/Action";
import { contact } from "@/lib/links";

const features = [
  ["agenda", "Agenda e Agendamentos"],
  ["pets", "Cadastro de tutores e Pets"],
  ["operacional", "Gestão operacional"],
  ["financeiro", "Gestão financeira"],
  ["comunicacao", "Comunicação e Automação"],
  ["fidelidade", "Pacotes e fidelização"],
  ["equipe", "Gestão de equipe"],
];

export default function Plan() {
  return <section className="frame center plan-content">
    <Image className="decor" src="/images/pata-plano.svg" alt="" width={265} height={265} data-enter/>
    <p className="eyebrow" data-enter>Planos</p>
    <h2 data-enter>Tudo que você precisa<br/>em um só plano</h2>
    <p data-enter>Acesso completo à plataforma, sem limitações e com <br/>todas as funcionalidades para a gestão do seu negócio.</p>
    <div className="plan-glow">
      <div className="pricing" data-enter>
        <span className="plan-paws" aria-hidden="true"><span/><span/><span/></span>
        <div>
          <h3>Full Access</h3>
          <strong>R$ 250,90<small>/mês</small></strong>
          <p>Todas as funcionalidades da Juba Pro<br/> em um único plano, sem complicação.</p>
          <Action href={contact}>Começar agora</Action>
        </div>
        <ul>{features.map(([icon,item]) => <li key={icon}>
          <Image src={`/icons/${icon}.svg`} width={40} height={icon === "equipe" ? 44 : 40} alt=""/>{item}
        </li>)}</ul>
      </div>
    </div>
  </section>;
}
