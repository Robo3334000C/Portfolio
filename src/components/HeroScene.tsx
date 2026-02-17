import { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";
import * as THREE from "three";

function Earth() {
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  const [colorMap, specularMap, normalMap, cloudsMap] = useLoader(THREE.TextureLoader, [
    "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png",
  ]);

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.1; // Rotate Earth
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.12; // Rotate clouds slightly faster
    }
  });

  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[5, 3, 5]} intensity={2} />
      <group scale={2.5}>
        {/* Earth Sphere */}
        <mesh ref={earthRef}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhongMaterial
            map={colorMap}
            specularMap={specularMap}
            normalMap={normalMap}
            shininess={10}
          />
        </mesh>

        {/* Clouds Sphere */}
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[1.02, 64, 64]} />
          <meshPhongMaterial
            map={cloudsMap}
            transparent={true}
            opacity={0.6}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </>
  );
}

function Scene3DContent() {
  return (
    <>
      <Earth />
      <Stars radius={300} depth={60} count={10000} factor={7} saturation={0} fade speed={1} />
      <OrbitControls enableZoom={false} enablePan={false} enableRotate={true} autoRotate autoRotateSpeed={0.5} />
    </>
  );
}

export default function HeroScene() {
  const [canRender3D, setCanRender3D] = useState(true);

  useEffect(() => {
    // Simple GPU check - fallback on low-end devices
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl");
      if (!gl) setCanRender3D(false);
    } catch {
      setCanRender3D(false);
    }
  }, []);

  if (!canRender3D) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-64 h-64 rounded-full bg-blue-500/20 animate-pulse blur-3xl" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene3DContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
