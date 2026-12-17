"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Clone, useGLTF } from "@react-three/drei";
import type { Group } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = { trigger: string; model?: string };

function Model({url}: {url:string}) {
  const {scene} = useGLTF(url);
  return <Clone object={scene}/>;
}

function Biscuit({trigger, model}: Props) {
  const ref = useRef<Group>(null);
  const {invalidate, camera} = useThree();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const group = ref.current!;
    const context = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {trigger, start:"top bottom", end:"bottom top", scrub:0.45},
        onUpdate: () => invalidate(),
        defaults: {ease:"none"},
      })
        .to(group.rotation, {y: Math.PI * 2, x:0.5}, 0)
        .fromTo(group.position, {x:-0.65}, {x:0.65}, 0)
        .to(group.scale, {x:1.25,y:1.25,z:1.25}, 0)
        .to(camera.position, {z:4.5}, 0);
    });
    return () => context.revert();
  }, [camera, invalidate, trigger]);

  return <group ref={ref}>
    {model ? <Model url={model}/> : <mesh rotation={[Math.PI/2,0,0]}>
      <cylinderGeometry args={[0.85,0.85,0.35,32]}/>
      <meshStandardMaterial color="#00D0DE"/>
    </mesh>}
  </group>;
}

export default function Scene(props: Props) {
  return <Canvas frameloop="demand" dpr={[1,1.5]} camera={{position:[0,0,6], fov:42}} fallback={null}>
    <ambientLight intensity={1.2}/>
    <directionalLight position={[4,5,3]} intensity={2}/>
    <Suspense fallback={null}><Biscuit {...props}/></Suspense>
  </Canvas>;
}
