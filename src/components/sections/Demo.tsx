import Image from "@/components/ui/SiteImage";
import ScenePreview from "@/components/three/ScenePreview";

export default function Demo() {
  return <section id="recursos">
    <div className="frame center" data-enter="items">
      <p className="eyebrow">Recursos</p>
      <h2>Conheça o sistema na <em>prática.</em></h2>
      <p>Explore a Juba Pro e descubra uma nova forma de gerenciar seu pet shop.</p>
      <div className="stage" aria-label="Espaço reservado para a demonstração" role="region">
        {process.env.NODE_ENV === "development" && <ScenePreview/>}
      </div>
      <p className="caption"><Image src="/icons/escudo.png" alt="" width={40} height={44}/>Demonstração interativa • Dados fictícios</p>
    </div>
  </section>;
}
