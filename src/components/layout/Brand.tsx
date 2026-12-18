import Image from "next/image";

export default function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Juba Pro — voltar ao topo">
      <Image src="/images/logo.svg" width={1152} height={268} alt="Juba Pro" priority/>
    </a>
  );
}
