import BrandIntro from "@/components/layout/BrandIntro";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Highlights from "@/components/sections/Highlights";
import MaskReveal from "@/components/sections/MaskReveal";
import ScrollReveals from "@/components/sections/ScrollReveals";
import Demo from "@/components/sections/Demo";
import Plan from "@/components/sections/Plan";
import About from "@/components/sections/about/About";
import Brand from "@/components/layout/Brand";

export default function Home() {
  return <>
    <BrandIntro/>
    <Header/>
    <ScrollReveals>
      <MaskReveal variant="opening">
        <Hero/>
        <Highlights/>
      </MaskReveal>
      <Demo/>
      <MaskReveal variant="plans">
        <div id="planos">
          <span id="plano" className="absolute top-0 left-0" aria-hidden="true"/>
          <div className="plan-surface">
            <div className="plan-exit"><Plan/></div>
          </div>
        </div>
        <About/>
      </MaskReveal>
    </ScrollReveals>
    <footer className="dark-panel">
      <div className="frame">
        <Brand/>
        <a href="#inicio">Voltar ao topo <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  </>;
}
