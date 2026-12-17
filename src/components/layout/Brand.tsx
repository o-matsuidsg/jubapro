import Image from "next/image";

export default function Brand() {
  return <Image className="brand" src="/images/logo.svg" width={1152} height={268} alt="Juba Pro" priority/>;
}
