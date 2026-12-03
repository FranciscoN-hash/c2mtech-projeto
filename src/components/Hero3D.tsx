import { useRef, Suspense, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Points, PointMaterial, Ring } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

// Orbe de Dados Matemático Otimizado e Seguro
function DataCoreSphere({ count = 2000 }) {
  const pointsRef = useRef<THREE.Points>(null);

  // Geração segura de coordenadas esféricas
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      
      const r = 1.25; // Raio ideal do orbe
      arr[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Rotação suave contínua da estrutura de dados
    pointsRef.current.rotation.y = t * 0.12;
    pointsRef.current.rotation.x = Math.sin(t * 0.04) * 0.15;
  });

  return (
    // O componente Points do Drei vincula os atributos nativos sem quebrar o ciclo do Canvas
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#6ab7ff"
        size={0.028}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.7}
      />
    </Points>
  );
}

// Anéis Técnicos de Interface de Engenharia
function TechnicalRings() {
  const ringGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ringGroupRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Rotações inversas sincronizadas para efeito futurista premium
    if (ringGroupRef.current.children[0]) ringGroupRef.current.children[0].rotation.z = -t * 0.15;
    if (ringGroupRef.current.children[1]) {
      ringGroupRef.current.children[1].rotation.x = t * 0.08;
      ringGroupRef.current.children[1].rotation.y = t * 0.12;
    }
  });

  return (
    <group ref={ringGroupRef}>
      {/* Anel Externo azul da identidade Antryon */}
      <Ring args={[1.55, 1.57, 64]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#6ab7ff" transparent opacity={0.28} side={THREE.DoubleSide} />
      </Ring>
      
      {/* Anel interno em azul claro */}
      <Ring args={[0.95, 0.96, 48]} rotation={[0, Math.PI / 4, 0]}>
        <meshBasicMaterial color="#dbeeff" transparent opacity={0.18} side={THREE.DoubleSide} />
      </Ring>
    </group>
  );
}

function AntryonMark() {
  const markRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const crossbarRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!markRef.current) return;
    const t = state.clock.getElapsedTime();
    const pieces = [
      { mesh: leftLegRef.current, delay: 0, target: [-0.62, -0.04, 0], angle: -0.48 },
      { mesh: rightLegRef.current, delay: 0.28, target: [0.62, -0.04, 0], angle: 0.48 },
      { mesh: crossbarRef.current, delay: 0.56, target: [0, -0.34, 0.02], angle: 0 },
    ] as const;

    pieces.forEach(({ mesh, delay, target, angle }) => {
      if (!mesh) return;
      const progress = THREE.MathUtils.clamp((t - delay) / 0.95, 0, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      mesh.position.set(
        THREE.MathUtils.lerp(target[0] + (target[0] < 0 ? -1.5 : 1.5), target[0], eased),
        THREE.MathUtils.lerp(target[1] + 1.4, target[1], eased),
        THREE.MathUtils.lerp(-0.7, target[2], eased)
      );
      mesh.rotation.set(
        THREE.MathUtils.lerp(1.1, 0, eased),
        THREE.MathUtils.lerp(-1.4, 0, eased),
        angle + (1 - eased) * Math.PI * 1.5
      );
      mesh.scale.setScalar(Math.max(eased, 0.001));
    });

    markRef.current.rotation.y = -0.2 + t * 0.4 + Math.sin(t * 0.5) * 0.08;
    markRef.current.rotation.x = Math.sin(t * 0.32) * 0.06;
  });

  return (
    <group ref={markRef} scale={1.15} position={[1.25, 0, 0]}>
      <mesh ref={leftLegRef} position={[-0.62, -0.04, 0]} rotation={[0, 0, -0.48]}>
        <boxGeometry args={[0.2, 2.65, 0.2]} />
        <meshStandardMaterial color="#dbeeff" metalness={0.92} roughness={0.18} emissive="#6ab7ff" emissiveIntensity={0.12} />
      </mesh>
      <mesh ref={rightLegRef} position={[0.62, -0.04, 0]} rotation={[0, 0, 0.48]}>
        <boxGeometry args={[0.2, 2.65, 0.2]} />
        <meshStandardMaterial color="#9bcfff" metalness={0.92} roughness={0.16} emissive="#6ab7ff" emissiveIntensity={0.16} />
      </mesh>
      <mesh ref={crossbarRef} position={[0, -0.34, 0.02]}>
        <boxGeometry args={[1.05, 0.18, 0.2]} />
        <meshStandardMaterial color="#dbeeff" metalness={0.92} roughness={0.18} />
      </mesh>
      <pointLight position={[0, 0, 1.2]} intensity={3} color="#6ab7ff" distance={4} />
    </group>
  );
}

function Scene() {
  return (
    <>
      {/* Iluminação de Estúdio */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 8, 4]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-3, 2, 2]} intensity={3} color="#6ab7ff" distance={8} />
      <pointLight position={[3, -2, 1]} intensity={2} color="#dbeeff" distance={6} />

      {/* Flutuação Cinematográfica Suave */}
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.25}>
        <group position={[0.2, 0, 0]}>
          <DataCoreSphere count={2500} />
          <TechnicalRings />
          <AntryonMark />
        </group>
      </Float>

      {/* Processamento de Brilho Volumétrico Controlado */}
      <EffectComposer>
        <Bloom luminanceThreshold={0.05} mipmapBlur intensity={1.5} radius={0.6} />
      </EffectComposer>
    </>
  );
}

export default function Hero3D() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full z-0 bg-transparent">
      <Canvas
        camera={{ position: [0, 0, 4.4], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? "never" : "always"}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      {/* Overlay de Mascaramento para Integração Gradual com a UI */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#07182F] via-[#07182F]/85 to-transparent pointer-events-none" />
    </div>
  );
}
// Antryon - Identificacao: cena tridimensional do topo da pagina.