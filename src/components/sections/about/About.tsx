import Image from "@/components/ui/SiteImage";
import { contactConversation } from "@/lib/links";
import styles from "./sobre.module.css";

const principles = [
  ["operacional", "Simplicidade", "Tecnologia intuitiva para facilitar a rotina de quem empreende."],
  ["pets", "Especialização", "Uma plataforma pensada para as necessidades do mercado pet."],
  ["financeiro", "Evolução", "Um produto desenvolvido para acompanhar o crescimento dos negócios."],
];

function WhatsAppAction() {
  const label = <>
    <Image src="/icons/whatsapp.svg" width={75} height={75} alt=""/>
    Fale com a gente pelo WhatsApp
  </>;
  const className = `action ${styles.whatsapp}`;
  return contactConversation
    ? <a className={className} href={contactConversation}>{label}</a>
    : <button className={className} type="button" disabled title="WhatsApp indisponível no momento">{label}</button>;
}

export default function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo">
      <section className="dark-panel">
        <div className={`frame ${styles.hero}`}>
          <div className={styles.intro}>
            <p className={styles.label}>Sobre a Juba Pro</p>
            <h2 id="sobre-titulo">Tecnologia para<br/> quem transforma<br/> <em>cuidado em negócio.</em></h2>
            <p>A Juba Pro nasceu para simplificar a gestão de negócios do mercado pet, conectando tecnologia, organização e praticidade em uma única plataforma.</p>
          </div>
          <div className={styles.art}>
            <Image src="/images/forma-home.svg" width={646} height={622} priority alt=""/>
            <Image className={styles.dog} src="/images/diferenciais.png" width={804} height={766}
              sizes="(max-width: 700px) 90vw, (max-width: 1440px) 48vw, 690px" priority alt=""/>
          </div>
        </div>
      </section>
      <div className={`frame ${styles.editorial}`}>
        <section className={styles.purpose} data-enter="row">
          <div>
            <p className={styles.label}>Nosso propósito</p>
            <h2>Menos complexidade.<br/> <mark>Mais tempo</mark> para&nbsp;cuidar.</h2>
          </div>
          <p>Acreditamos que gerenciar um negócio pet não precisa ser complicado. Nosso propósito é transformar processos operacionais em experiências mais simples, intuitivas e eficientes, permitindo que profissionais de banho e tosa concentrem sua energia no que realmente importa.</p>
        </section>
        <section className={styles.principles}>
          <h2 data-enter>O que nos move</h2>
          <ul data-enter="row">
            {principles.map(([icon, title, text]) => (
              <li key={title}>
                <Image src={`/icons/${icon}.svg`} width={40} height={40} alt=""/>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section id="contato" className={`dark-panel ${styles.contact}`} aria-labelledby="contato-titulo">
        <div className={`frame ${styles.closing}`} data-enter="sequence">
          <Image src="/images/patinha.svg" width={313} height={268} alt=""/>
          <div>
            <h2 id="contato-titulo">O futuro da gestão pet <em>começa aqui.</em></h2>
            <p>Conheça uma nova maneira de organizar, gerenciar e desenvolver seu negócio.</p>
          </div>
          <WhatsAppAction/>
        </div>
        <div className={styles.trail} aria-hidden="true">
          {Array.from({ length: 12 }, (_, step) => (
            <span key={step} style={{ animationDelay: `${step * 420}ms` }}/>
          ))}
        </div>
      </section>
    </section>
  );
}
