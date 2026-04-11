import { useRef, useMemo, Suspense, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

const skillWords = [
  "Java", "Python", "Communication", "Leadership", "Testing",
  "Selenium", "JUnit", "SQL", "Git", "DSA",
  "React", "Spring Boot", "Teamwork", "Problem Solving", "Agile",
];

function SkillWord({ text, position }: { text: string; position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  const speed = useMemo(() => 0.2 + Math.random() * 0.3, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed + position[0]) * 0.15;
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
      <Text
        ref={ref}
        position={position}
        fontSize={0.18}
        color="#38bdf8"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/spacegrotesk/v16/V8mDoQDjQSkFtoMM3T6r8E7mPbF4C_k3HqUtEw.woff"
      >
        {text}
      </Text>
    </Float>
  );
}

function CloudContent() {
  const groupRef = useRef<THREE.Group>(null);

  const positions = useMemo(() => {
    return skillWords.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / skillWords.length);
      const theta = Math.sqrt(skillWords.length * Math.PI) * phi;
      return [
        Math.cos(theta) * Math.sin(phi) * 1.5,
        Math.sin(theta - Math.PI) * 0.8,
        Math.cos(phi) * 0.8,
      ] as [number, number, number];
    });
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {skillWords.map((word, i) => (
        <SkillWord key={word} text={word} position={positions[i]} />
      ))}
    </group>
  );
}

export default function SkillCloud() {
  const [canRender, setCanRender] = useState(true);
  const [dpr, setDpr] = useState(Math.min(window.devicePixelRatio, 2));

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      if (!c.getContext("webgl")) setCanRender(false);
    } catch {
      setCanRender(false);
    }
  }, []);

  if (!canRender) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground text-sm">Skill Cloud</p>
      </div>
    );
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 50 }}
      dpr={dpr}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      shadows={false}
      performance={{ min: 0.5 }}
    >
      <PerformanceMonitor onIncline={() => setDpr(Math.min(window.devicePixelRatio, 2))} onDecline={() => setDpr(1)} />
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <CloudContent />
      </Suspense>
    </Canvas>
  );
}
