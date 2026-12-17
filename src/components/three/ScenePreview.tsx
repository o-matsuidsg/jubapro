"use client";

import dynamic from "next/dynamic";
import { useMotion } from "@/hooks/useMotion";

const Scene = dynamic(() => import("./Scene"), {ssr:false});

export default function ScenePreview() {
  const motion = useMotion();
  if (!motion || new URLSearchParams(window.location.search).get("preview") !== "3d") return null;
  return <Scene trigger="#recursos" model={process.env.NEXT_PUBLIC_BISCUIT_GLB}/>;
}
