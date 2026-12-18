import Image from "@/components/ui/SiteImage";

export default function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Juba Pro — voltar ao topo">
      <Image src="/images/logo.svg" width={1152} height={268} alt="Juba Pro" priority/>
    </a>
  );
}
