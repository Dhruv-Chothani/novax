import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Stars, OrbitControls } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function FloatingCore() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15;
    ref.current.rotation.y = state.clock.elapsedTime * 0.2;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <Sphere ref={ref} args={[1.4, 96, 96]}>
        <MeshDistortMaterial
          color="#7c5cff"
          emissive="#3a1f8f"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.9}
          distort={0.45}
          speed={1.6}
        />
      </Sphere>
    </Float>
  );
}

function OrbitRing({ radius = 2.3, color = "#22d3ee", speed = 0.4 }: { radius?: number; color?: string; speed?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.x = s.clock.elapsedTime * speed;
      ref.current.rotation.y = s.clock.elapsedTime * speed * 0.7;
    }
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.012, 16, 200]} />
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </mesh>
  );
}

export default function HeroScene({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={2} color="#7c5cff" />
          <pointLight position={[-5, -3, -3]} intensity={1.5} color="#22d3ee" />
          <FloatingCore />
          <OrbitRing radius={2.2} color="#22d3ee" speed={0.3} />
          <OrbitRing radius={2.7} color="#a855f7" speed={-0.2} />
          <OrbitRing radius={3.2} color="#60a5fa" speed={0.15} />
          <Stars radius={50} depth={30} count={1500} factor={3} saturation={0} fade speed={0.5} />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}
