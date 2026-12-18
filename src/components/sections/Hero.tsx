import Image from "@/components/ui/SiteImage";
import Action from "@/components/ui/Action";

export default function Hero() {
  return <section className="dark-panel opening">
    <div className="frame hero">
      <div className="copy">
        <h1>Cuidar de quem<br/>cuida dos <em>Pets.</em></h1>
        <p>O sistema de gestão completo para pet shops, banho e tosa e hospedagem Pet.</p>
        <Action href="#recursos">Conheça o sistema</Action>
      </div>
      <Image className="hero-shape" src="/images/forma-home.svg" width={646} height={622} alt="" priority/>
      <Image className="bath" src="/images/banho.png" width={1550} height={1366} alt="" priority sizes="(max-width: 700px) 95vw, 54vw"/>
    </div>
  </section>;
}
