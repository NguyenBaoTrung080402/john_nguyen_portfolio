"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshWobbleMaterial, OrbitControls, Sphere } from "@react-three/drei";
import * as THREE from "three";

// Inner 3D Cyber Core Mesh
function CyberCoreScene() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const outerRingRef = useRef<THREE.Mesh>(null!);
  const secondaryRingRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.25;
      meshRef.current.rotation.y += delta * 0.35;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.2;
      outerRingRef.current.rotation.x += delta * 0.1;
    }
    if (secondaryRingRef.current) {
      secondaryRingRef.current.rotation.y += delta * 0.3;
      secondaryRingRef.current.rotation.z += delta * 0.15;
    }
  });

  return (
    <group scale={1.1}>
      {/* Central Pulsing Cyber Node */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh ref={meshRef}>
          <torusKnotGeometry args={[1.1, 0.32, 128, 32]} />
          <MeshWobbleMaterial
            factor={0.3}
            speed={1.5}
            color="#00F0FF"
            wireframe
            emissive="#00F0FF"
            emissiveIntensity={0.8}
            roughness={0.1}
          />
        </mesh>
      </Float>

      {/* Inner Glowing Core Sphere */}
      <Sphere args={[0.65, 32, 32]}>
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={2.0}
          roughness={0.2}
          transparent
          opacity={0.85}
        />
      </Sphere>

      {/* Primary Orbital Cyber Ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.2, 0.025, 16, 100]} />
        <meshBasicMaterial color="#00F0FF" wireframe opacity={0.6} transparent />
      </mesh>

      {/* Secondary Orbital Ring */}
      <mesh ref={secondaryRingRef} rotation={[Math.PI / 3, 0, Math.PI / 4]}>
        <torusGeometry args={[2.6, 0.015, 16, 100]} />
        <meshBasicMaterial color="#8B5CF6" wireframe opacity={0.4} transparent />
      </mesh>

      {/* Ambient Lighting */}
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} color="#00F0FF" intensity={3} />
      <pointLight position={[-10, -10, -10]} color="#8B5CF6" intensity={2.5} />
    </group>
  );
}

// Particle Swarm
function ParticleSwarm() {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 350;

  const positions = useState(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 12;
      pos[i + 1] = (Math.random() - 0.5) * 12;
      pos[i + 2] = (Math.random() - 0.5) * 12;
    }
    return pos;
  })[0];

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04;
      pointsRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#00F0FF"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

const ThreeCanvas: IThreeCanvasComponent<IThreeCanvasProps> = (props) => {
  const { className } = props;

  const [, setState] = useState<IThreeCanvasState>({
    isCanvasLoaded: true,
    mousePosition: { x: 0, y: 0 },
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setState((prev) => ({ ...prev, isCanvasLoaded: true }));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`relative h-full w-full min-h-[380px] lg:min-h-[500px] flex items-center justify-center ${className ?? ""}`}>
      {/* 3D R3F Canvas */}
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 50 }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <CyberCoreScene />
        <ParticleSwarm />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>

      {/* Cyber Frame Vignette Overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-radial from-transparent via-transparent to-[#030712]/90 border border-white/5" />
      
      {/* Status indicator badge */}
      <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-[#00F0FF]/30 bg-[#0D121F]/80 px-3 py-1 text-[10px] font-mono text-[#00F0FF] backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF] animate-ping" />
        <span>3D RENDER CORE // ACTIVE</span>
      </div>
    </div>
  );
};

export { ThreeCanvas };
