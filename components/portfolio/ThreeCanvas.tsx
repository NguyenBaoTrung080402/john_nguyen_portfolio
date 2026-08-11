"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sphere } from "@react-three/drei";
import * as THREE from "three";

// 1. SATURN (Hero / Overview) - The Ringed Giant of Earth's Solar System
function SaturnPlanetScene() {
  const planetRef = useRef<THREE.Mesh>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);
  const moonGroupRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (planetRef.current) planetRef.current.rotation.y += delta * 0.18;
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.12;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.08;
    if (moonGroupRef.current) moonGroupRef.current.rotation.y += delta * 0.06;
  });

  return (
    <group scale={0.78}>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.5}>
        <group rotation={[Math.PI / 3.8, 0, Math.PI / 7]}>
          {/* Saturn Metallic Gas Core */}
          <Sphere ref={planetRef} args={[1.15, 64, 64]}>
            <meshStandardMaterial
              color="#1E293B"
              emissive="#F59E0B"
              emissiveIntensity={0.2}
              roughness={0.15}
              metalness={0.9}
            />
          </Sphere>

          {/* Saturn Tech Band Grid */}
          <Sphere args={[1.16, 24, 24]}>
            <meshBasicMaterial
              color="#FFFFFF"
              wireframe
              transparent
              opacity={0.3}
            />
          </Sphere>

          {/* Primary Saturn Golden Ring */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.5, 2.3, 128]} />
            <meshBasicMaterial
              color="#F59E0B"
              side={THREE.DoubleSide}
              transparent
              opacity={0.75}
              wireframe
            />
          </mesh>

          {/* Outer Saturn Silver Ring */}
          <mesh ref={ring2Ref} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2.4, 2.65, 128]} />
            <meshBasicMaterial
              color="#E2E8F0"
              side={THREE.DoubleSide}
              transparent
              opacity={0.5}
              wireframe
            />
          </mesh>

          {/* Titan & Orbiting Moons */}
          <group ref={moonGroupRef}>
            {[0, 1.5, 3.0, 4.5].map((angle, idx) => (
              <mesh
                key={idx}
                position={[Math.cos(angle) * 2.1, Math.sin(angle) * 2.1, 0]}
              >
                <sphereGeometry args={[0.045, 12, 12]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
            ))}
          </group>
        </group>
      </Float>

      <ambientLight intensity={0.7} />
      <directionalLight position={[8, 10, 8]} intensity={3.2} color="#FFFFFF" />
      <pointLight position={[-10, -8, -10]} intensity={2.2} color="#F59E0B" />
    </group>
  );
}

// 2. EARTH (About) - The Blue Marble & Atmosphere of Earth's Solar System
function EarthPlanetScene() {
  const earthRef = useRef<THREE.Mesh>(null!);
  const cloudRef = useRef<THREE.Mesh>(null!);
  const orbitRingRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (earthRef.current) earthRef.current.rotation.y += delta * 0.22;
    if (cloudRef.current) cloudRef.current.rotation.y += delta * 0.28;
    if (orbitRingRef.current) orbitRingRef.current.rotation.z += delta * 0.15;
  });

  const beacons = [
    { lat: 21.0285, lon: 105.8542 }, // Hanoi
    { lat: 35.6762, lon: 139.6503 }, // Tokyo
    { lat: 37.7749, lon: -122.4194 }, // SF
    { lat: 51.5074, lon: -0.1278 }, // London
  ].map((b) => {
    const phi = (90 - b.lat) * (Math.PI / 180);
    const theta = (b.lon + 180) * (Math.PI / 180);
    const r = 1.22;
    const x = -(r * Math.sin(phi) * Math.cos(theta));
    const z = r * Math.sin(phi) * Math.sin(theta);
    const y = r * Math.cos(phi);
    return [x, y, z] as [number, number, number];
  });

  return (
    <group scale={0.82}>
      <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.6}>
        {/* Earth Oceans & Continents Sphere */}
        <Sphere ref={earthRef} args={[1.2, 64, 64]}>
          <meshStandardMaterial
            color="#0F172A"
            emissive="#38BDF8"
            emissiveIntensity={0.25}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>

        {/* Earth Latitude/Longitude Tech Wireframe */}
        <Sphere ref={cloudRef} args={[1.21, 28, 28]}>
          <meshBasicMaterial
            color="#38BDF8"
            wireframe
            transparent
            opacity={0.35}
          />

          {beacons.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
          ))}
        </Sphere>

        {/* Earth Moon Orbit Ring */}
        <mesh ref={orbitRingRef} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
          <torusGeometry args={[1.85, 0.015, 16, 100]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.6} />
        </mesh>
      </Float>

      <ambientLight intensity={0.7} />
      <directionalLight
        position={[10, 10, 10]}
        intensity={3.0}
        color="#FFFFFF"
      />
      <pointLight position={[-10, -10, -10]} intensity={2.0} color="#38BDF8" />
    </group>
  );
}

// 3. JUPITER (Tech Stack / Skills) - The King Gas Giant of Earth's Solar System
function JupiterPlanetScene() {
  const jupiterRef = useRef<THREE.Mesh>(null!);
  const bandsRef = useRef<THREE.Mesh>(null!);
  const moonsGroupRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (jupiterRef.current) jupiterRef.current.rotation.y += delta * 0.25;
    if (bandsRef.current) bandsRef.current.rotation.y += delta * 0.25;
    if (moonsGroupRef.current) moonsGroupRef.current.rotation.y += delta * 0.1;
  });

  return (
    <group scale={0.8}>
      <Float speed={2.0} rotationIntensity={0.4} floatIntensity={0.7}>
        {/* Jupiter Core Sphere */}
        <Sphere ref={jupiterRef} args={[1.28, 64, 64]}>
          <meshStandardMaterial
            color="#334155"
            emissive="#F59E0B"
            emissiveIntensity={0.3}
            roughness={0.15}
            metalness={0.85}
          />
        </Sphere>

        {/* Jupiter Latitudinal Gas Band Wireframe */}
        <Sphere ref={bandsRef} args={[1.29, 32, 16]}>
          <meshBasicMaterial
            color="#F59E0B"
            wireframe
            transparent
            opacity={0.4}
          />
        </Sphere>

        {/* 4 Galilean Moons (Io, Europa, Ganymede, Callisto) */}
        <group ref={moonsGroupRef}>
          {[0, 1.57, 3.14, 4.71].map((angle, idx) => (
            <mesh
              key={idx}
              position={[
                Math.cos(angle) * 2.0,
                Math.sin(angle) * 0.8,
                Math.sin(angle) * 1.5,
              ]}
            >
              <sphereGeometry args={[0.05, 12, 12]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
          ))}
        </group>
      </Float>

      <ambientLight intensity={0.6} />
      <directionalLight position={[8, 10, 8]} intensity={3.0} color="#FFFFFF" />
    </group>
  );
}

// 4. MARS (Experience) - The Red Planet of Earth's Solar System
function MarsPlanetScene() {
  const marsRef = useRef<THREE.Mesh>(null!);
  const phobosRef = useRef<THREE.Mesh>(null!);
  const orbitRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (marsRef.current) marsRef.current.rotation.y += delta * 0.2;
    if (phobosRef.current) phobosRef.current.rotation.y += delta * 0.35;
    if (orbitRef.current) orbitRef.current.rotation.z += delta * 0.15;
  });

  return (
    <group scale={0.8}>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        {/* Mars Copper-Red Metallic Core */}
        <Sphere ref={marsRef} args={[1.15, 64, 64]}>
          <meshStandardMaterial
            color="#451A03"
            emissive="#EF4444"
            emissiveIntensity={0.35}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>

        {/* Mars Olympus Volcano Grid */}
        <Sphere args={[1.16, 24, 24]}>
          <meshBasicMaterial
            color="#EF4444"
            wireframe
            transparent
            opacity={0.35}
          />
        </Sphere>

        {/* Phobos & Deimos Moons */}
        <group ref={phobosRef}>
          <mesh position={[1.8, 0.4, 0]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[-2.1, -0.3, 0]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color="#CBD5E1" />
          </mesh>
        </group>

        <mesh ref={orbitRef} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.8, 0.015, 16, 100]} />
          <meshBasicMaterial color="#EF4444" transparent opacity={0.5} />
        </mesh>
      </Float>

      <ambientLight intensity={0.6} />
      <directionalLight position={[8, 10, 8]} intensity={3.0} color="#FFFFFF" />
      <pointLight position={[-8, -8, -8]} intensity={2.0} color="#EF4444" />
    </group>
  );
}

// 5. NEPTUNE (Projects) - The Ice Giant of Earth's Solar System
function NeptunePlanetScene() {
  const neptuneRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const iceShardsRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (neptuneRef.current) neptuneRef.current.rotation.y += delta * 0.22;
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.2;
    if (iceShardsRef.current) iceShardsRef.current.rotation.y += delta * 0.12;
  });

  return (
    <group scale={0.8}>
      <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.7}>
        {/* Neptune Cyan Ice Core */}
        <Sphere ref={neptuneRef} args={[1.15, 64, 64]}>
          <meshStandardMaterial
            color="#0369A1"
            emissive="#06B6D4"
            emissiveIntensity={0.35}
            roughness={0.1}
            metalness={0.9}
          />
        </Sphere>

        {/* Neptune Ice Tech Grid */}
        <Sphere args={[1.16, 24, 24]}>
          <meshBasicMaterial
            color="#06B6D4"
            wireframe
            transparent
            opacity={0.4}
          />
        </Sphere>

        {/* Vertical Neptune Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.2, Math.PI / 4, 0]}>
          <ringGeometry args={[1.5, 2.1, 128]} />
          <meshBasicMaterial
            color="#06B6D4"
            side={THREE.DoubleSide}
            transparent
            opacity={0.65}
            wireframe
          />
        </mesh>

        {/* Orbiting Ice Shards */}
        <group ref={iceShardsRef}>
          {[0, 1.2, 2.4, 3.6, 4.8].map((angle, idx) => (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 2.0, Math.sin(angle) * 1.8, 0]}
            >
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
          ))}
        </group>
      </Float>

      <ambientLight intensity={0.6} />
      <directionalLight
        position={[10, 10, 10]}
        intensity={3.2}
        color="#FFFFFF"
      />
      <pointLight position={[-10, -10, -10]} intensity={2.2} color="#06B6D4" />
    </group>
  );
}

// 6. MERCURY & SUN (Contact) - The Solar Beacon of Earth's Solar System
function MercurySunScene() {
  const sunRef = useRef<THREE.Mesh>(null!);
  const flareRingRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (sunRef.current) sunRef.current.rotation.y += delta * 0.28;
    if (flareRingRef.current) flareRingRef.current.rotation.z += delta * 0.35;
  });

  return (
    <group scale={0.8}>
      <Float speed={2.5} rotationIntensity={0.3} floatIntensity={0.8}>
        {/* Sun/Mercury Emitter Planet Core */}
        <Sphere ref={sunRef} args={[1.15, 64, 64]}>
          <meshStandardMaterial
            color="#451A03"
            emissive="#FFFFFF"
            emissiveIntensity={0.5}
            roughness={0.05}
            metalness={0.95}
          />
        </Sphere>

        {/* Solar Flare Grid */}
        <Sphere args={[1.16, 24, 24]}>
          <meshBasicMaterial
            color="#FFFFFF"
            wireframe
            transparent
            opacity={0.45}
          />
        </Sphere>

        {/* Solar Magnetic Signal Ring */}
        <mesh ref={flareRingRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.8, 0.02, 16, 100]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.85} />
        </mesh>
      </Float>

      <ambientLight intensity={0.7} />
      <pointLight position={[5, 10, 5]} intensity={3.5} color="#FFFFFF" />
    </group>
  );
}

// 7. 12 ZODIAC ASTEROIDS ORBITING SCENE (Main Page Canvas)
const ZODIAC_NODES = [
  { id: "aries", name: "Aries", symbol: "♈", angle: 0 },
  { id: "taurus", name: "Taurus", symbol: "♉", angle: Math.PI / 6 },
  { id: "gemini", name: "Gemini", symbol: "♊", angle: (2 * Math.PI) / 6 },
  { id: "cancer", name: "Cancer", symbol: "♋", angle: (3 * Math.PI) / 6 },
  { id: "leo", name: "Leo", symbol: "♌", angle: (4 * Math.PI) / 6 },
  { id: "virgo", name: "Virgo", symbol: "♍", angle: (5 * Math.PI) / 6 },
  { id: "libra", name: "Libra", symbol: "♎", angle: Math.PI },
  { id: "scorpio", name: "Scorpio", symbol: "♏", angle: (7 * Math.PI) / 6 },
  { id: "sagittarius", name: "Sagittarius", symbol: "♐", angle: (8 * Math.PI) / 6 },
  { id: "capricorn", name: "Capricorn", symbol: "♑", angle: (9 * Math.PI) / 6 },
  { id: "aquarius", name: "Aquarius", symbol: "♒", angle: (10 * Math.PI) / 6 },
  { id: "pisces", name: "Pisces", symbol: "♓", angle: (11 * Math.PI) / 6 },
];

function ZodiacOrbitingAsteroidsScene({ activeZodiac }: { activeZodiac?: string }) {
  const groupRef = useRef<THREE.Group>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const radius = 3.6;

  const targetNode = ZODIAC_NODES.find((n) => n.id === activeZodiac) || ZODIAC_NODES[0];
  const targetRotationY = -targetNode.angle;

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotationY,
        delta * 3.0
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <group scale={0.78}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
        {/* Central Zodiac Core Beacon */}
        <Sphere args={[0.9, 48, 48]}>
          <meshStandardMaterial
            color="#1E293B"
            emissive="#FFFFFF"
            emissiveIntensity={0.4}
            roughness={0.1}
            metalness={0.9}
          />
        </Sphere>
        <Sphere args={[0.92, 20, 20]}>
          <meshBasicMaterial color="#FFFFFF" wireframe transparent opacity={0.35} />
        </Sphere>

        {/* Main Zodiac Wheel Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.02, 16, 128]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.5} />
        </mesh>

        {/* 12 Zodiac Asteroid Planet Nodes */}
        <group ref={groupRef}>
          {ZODIAC_NODES.map((node) => {
            const x = Math.sin(node.angle) * radius;
            const z = Math.cos(node.angle) * radius;
            const isActive = node.id === targetNode.id;

            return (
              <group key={node.id} position={[x, 0, z]}>
                {/* Asteroid Planet Sphere */}
                <Sphere args={[isActive ? 0.52 : 0.38, 32, 32]}>
                  <meshStandardMaterial
                    color={isActive ? "#0F172A" : "#1E293B"}
                    emissive={isActive ? "#FFFFFF" : "#64748B"}
                    emissiveIntensity={isActive ? 0.6 : 0.2}
                    roughness={0.15}
                    metalness={0.85}
                  />
                </Sphere>

                {/* Outer Wireframe Tech Lat/Lon Lattice */}
                <Sphere args={[isActive ? 0.54 : 0.39, 16, 16]}>
                  <meshBasicMaterial
                    color="#FFFFFF"
                    wireframe
                    transparent
                    opacity={isActive ? 0.8 : 0.3}
                  />
                </Sphere>

                {/* Orbiting Satellite Moons */}
                <mesh position={[Math.sin(node.angle) * 0.8, 0.3, Math.cos(node.angle) * 0.8]}>
                  <sphereGeometry args={[0.04, 12, 12]} />
                  <meshBasicMaterial color="#FFFFFF" />
                </mesh>
              </group>
            );
          })}
        </group>
      </Float>

      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 10, 10]} intensity={3.5} color="#FFFFFF" />
      <pointLight position={[-10, -10, -10]} intensity={2.5} color="#FFFFFF" />
    </group>
  );
}

// 8. PURE MASCOT CONSTELLATION DRAWING SCENE (Popup Modal Canvas)
const MAJOR_CONSTELLATION_STARS: Record<string, [number, number, number][]> = {
  aries: [
    [-1.2, 0.2, 0], [0.1, 0.4, 0], [0.9, -0.2, 0], [1.3, -0.6, 0]
  ],
  taurus: [
    [-1.1, 0.8, 0], [-0.4, 0.2, 0], [0, 0, 0], [0.6, -0.4, 0], [1.2, 0.5, 0]
  ],
  gemini: [
    [-0.9, 1.2, 0], [-0.9, -0.6, 0], [0.9, -0.6, 0], [0.9, 1.2, 0]
  ],
  cancer: [
    [0, 0.9, 0], [-0.5, 0.3, 0], [-0.8, 0.8, 0], [0.5, 0.3, 0], [0.8, 0.8, 0]
  ],
  leo: [
    [0.7, 1.1, 0], [0.2, 1.3, 0], [-0.4, 0.8, 0], [-0.4, 0.1, 0], [0.7, 0.1, 0], [-0.8, -0.4, 0]
  ],
  virgo: [
    [0, 1.2, 0], [-0.6, 0.4, 0], [0, -0.4, 0], [0.6, 0.4, 0], [0.3, -0.9, 0]
  ],
  libra: [
    [-0.9, 0.7, 0], [0.9, 0.7, 0], [0, 0, 0], [-0.6, 0.1, 0], [0.6, 0.1, 0]
  ],
  scorpio: [
    [-0.9, 0.9, 0], [-0.4, 0.4, 0], [0, 0.1, 0], [0.4, -0.3, 0], [0.8, -0.7, 0], [0.4, -1.0, 0]
  ],
  sagittarius: [
    [0, 1.1, 0], [-0.7, 0.2, 0], [0, -0.7, 0], [0.7, 0.2, 0], [0.9, 0.9, 0]
  ],
  capricorn: [
    [-0.7, 0.9, 0], [0.7, 0.9, 0], [0.2, -0.6, 0], [-0.5, -0.3, 0]
  ],
  aquarius: [
    [-0.9, 0.9, 0], [-0.3, 0.4, 0], [0.3, 0.8, 0], [0.8, 0.3, 0]
  ],
  pisces: [
    [-0.8, 0.8, 0], [-0.2, 0.2, 0], [0.2, 0.2, 0], [0.8, -0.6, 0]
  ],
};

const DETAILED_MASCOT_OUTLINES: Record<string, [number, number, number][]> = {
  aries: [
    // Horns & Head
    [-0.8, 0.4, 0], [-0.6, 0.8, 0], [-0.2, 1.2, 0], [0.2, 1.3, 0], [0.5, 1.1, 0], [0.2, 0.8, 0], [0, 0.9, 0],
    [-0.3, 0.7, 0], [-0.6, 0.8, 0], [-0.8, 0.4, 0], [-1.0, 0.3, 0], [-0.7, 0.2, 0], [-0.5, 0.4, 0],
    // Back & Tail
    [-0.3, 0.5, 0], [0.3, 0.4, 0], [0.8, 0.3, 0], [1.0, 0.1, 0], [0.9, -0.1, 0],
    // Rear Legs
    [0.7, -0.4, 0], [0.8, -0.9, 0], [0.7, -1.2, 0], [0.5, -1.2, 0], [0.6, -0.7, 0], [0.4, -0.3, 0],
    // Belly & Front Legs
    [0, -0.2, 0], [-0.3, -0.3, 0], [-0.4, -0.7, 0], [-0.5, -1.2, 0], [-0.7, -1.2, 0], [-0.6, -0.6, 0], [-0.5, 0.1, 0], [-0.8, 0.4, 0]
  ],
  taurus: [
    [-0.8, 1.1, 0], [-0.4, 0.6, 0], [0, 0.7, 0], [0.4, 0.6, 0], [0.8, 1.1, 0],
    [0.4, 0.6, 0], [0.6, 0.2, 0], [0.8, -0.3, 0], [0.6, -0.9, 0], [-0.6, -0.9, 0], [-0.8, 0.3, 0], [-0.4, 0.6, 0]
  ],
  gemini: [
    [-0.6, 1.1, 0], [-0.6, -0.8, 0], [-0.2, -0.8, 0], [-0.2, 1.1, 0], [-0.6, 1.1, 0],
    [0.2, 1.1, 0], [0.2, -0.8, 0], [0.6, -0.8, 0], [0.6, 1.1, 0], [0.2, 1.1, 0]
  ],
  cancer: [
    [-0.5, 0.5, 0], [-0.9, 0.9, 0], [-0.6, 0.2, 0], [0.6, 0.2, 0], [0.9, 0.9, 0], [0.5, 0.5, 0],
    [0.5, -0.5, 0], [-0.5, -0.5, 0], [-0.5, 0.5, 0]
  ],
  leo: [
    [0.7, 1.1, 0], [0.2, 1.3, 0], [-0.4, 0.8, 0], [-0.6, 0.3, 0], [-0.4, -0.2, 0],
    [0.4, -0.2, 0], [0.8, -0.7, 0], [0.6, -1.0, 0], [-0.6, -1.0, 0], [-0.8, -0.5, 0], [-0.4, 0.8, 0]
  ],
  virgo: [
    [0, 1.2, 0], [-0.6, 0.5, 0], [-0.4, -0.3, 0], [0, -0.9, 0], [0.4, -0.3, 0], [0.6, 0.5, 0], [0, 1.2, 0]
  ],
  libra: [
    [-1.0, 0.7, 0], [1.0, 0.7, 0], [0, 0, 0], [-0.8, 0.1, 0], [0.8, 0.1, 0], [-1.0, 0.7, 0]
  ],
  scorpio: [
    [-0.9, 0.9, 0], [-0.5, 0.4, 0], [0, 0.1, 0], [0.5, -0.3, 0], [0.9, -0.7, 0],
    [0.7, -1.1, 0], [0.2, -0.9, 0], [0.5, -0.4, 0]
  ],
  sagittarius: [
    [0, 1.1, 0], [-0.7, 0.3, 0], [-0.5, -0.6, 0], [0.5, -0.6, 0], [0.7, 0.3, 0], [0, 1.1, 0],
    [1.0, 1.0, 0], [0.7, 0.3, 0]
  ],
  capricorn: [
    [-0.7, 0.9, 0], [0.7, 0.9, 0], [0.2, -0.6, 0], [-0.5, -0.4, 0], [-0.7, 0.9, 0]
  ],
  aquarius: [
    [-0.9, 0.9, 0], [-0.4, 0.4, 0], [0.2, 0.8, 0], [0.8, 0.3, 0],
    [-0.9, 0.3, 0], [-0.4, -0.2, 0], [0.2, 0.2, 0], [0.8, -0.3, 0]
  ],
  pisces: [
    [-0.8, 0.8, 0], [-0.3, 0.3, 0], [0.3, 0.3, 0], [0.8, -0.5, 0],
    [-0.3, 0.3, 0], [-0.6, -0.3, 0]
  ],
};

function ZodiacMascotLineDrawer({ zodiacId }: { zodiacId: string }) {
  const majorStars = MAJOR_CONSTELLATION_STARS[zodiacId] || MAJOR_CONSTELLATION_STARS.aries;
  const mascotOutline = DETAILED_MASCOT_OUTLINES[zodiacId] || DETAILED_MASCOT_OUTLINES.aries;
  
  const [progress, setProgress] = useState(0);

  useFrame((state, delta) => {
    if (progress < 1) {
      setProgress((prev) => Math.min(1, prev + delta * 2.2));
    }
  });

  const majorFlatPoints = new Float32Array(majorStars.flatMap((p) => p));
  const mascotFlatPoints = new Float32Array(mascotOutline.flatMap((p) => p));

  return (
    <group scale={progress}>
      {/* 1. MAJOR CONSTELLATION LINE */}
      <line>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[majorFlatPoints, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#FFFFFF" linewidth={4} transparent opacity={progress * 0.95} />
      </line>

      {/* 2. DETAILED MASCOT SILHOUETTE OUTLINE */}
      <lineLoop>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[mascotFlatPoints, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#E2E8F0" linewidth={2} transparent opacity={progress * 0.85} />
      </lineLoop>

      {/* 3. MAJOR STAR BEACONS */}
      {majorStars.map((pt, idx) => (
        <group key={`major-${idx}`} position={pt}>
          <mesh>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={1.0} />
          </mesh>
          <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
            <ringGeometry args={[0.09, 0.15, 16]} />
            <meshBasicMaterial color="#FFFFFF" transparent opacity={progress * 0.9} />
          </mesh>
        </group>
      ))}

      {/* 4. MASCOT JOINT STAR NODES */}
      {mascotOutline.map((pt, idx) => (
        <mesh key={`node-${idx}`} position={pt}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={progress * 0.9} />
        </mesh>
      ))}
    </group>
  );
}

function PureMascotDrawingScene({ activeZodiac }: { activeZodiac?: string }) {
  const zodiacId = activeZodiac || "aries";

  return (
    <group scale={1.35}>
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.3}>
        <ZodiacMascotLineDrawer key={zodiacId} zodiacId={zodiacId} />
      </Float>
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 10, 10]} intensity={3.5} color="#FFFFFF" />
      <pointLight position={[-10, -10, -10]} intensity={2.5} color="#FFFFFF" />
    </group>
  );
}

// Orbiting Star Dust Swarm
function PlanetStarDust() {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 220;

  const positions = useState(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      const radius = 2.2 + Math.random() * 1.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i + 2] = radius * Math.cos(phi);
    }
    return pos;
  })[0];

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#FFFFFF"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

const ThreeCanvas: IThreeCanvasComponent<IThreeCanvasProps> = (props) => {
  const { className, mode = "planet", activeZodiac = "aries" } = props;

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

  const badgeLabels: Record<string, string> = {
    planet: "SATURN PLANET // SOLAR SYSTEM CORE",
    globe: "EARTH PLANET // HOME OF HUMANITY",
    prism: "JUPITER PLANET // THE GAS GIANT",
    orbit: "MARS PLANET // THE RED PLANET",
    hypercube: "NEPTUNE PLANET // THE ICE GIANT",
    beacon: "MERCURY & SUN // SOLAR BEACON",
    zodiac: `ZODIAC ASTEROID FIELD // LOCKED [${activeZodiac.toUpperCase()}]`,
    zodiac_drawing: `ZODIAC MASCOT BLUEPRINT // [${activeZodiac.toUpperCase()}]`,
  };

  return (
    <div
      className={`relative w-full h-[380px] sm:h-[450px] lg:h-[520px] flex items-center justify-center bg-transparent overflow-visible ${className ?? ""}`}
    >
      {/* R3F Canvas with expanded camera frustum [0, 0, 7.8] */}
      <Canvas
        camera={{ position: [0, 0, 7.8], fov: 45 }}
        className="w-full h-full cursor-grab active:cursor-grabbing overflow-visible"
      >
        {mode === "planet" && <SaturnPlanetScene />}
        {mode === "globe" && <EarthPlanetScene />}
        {mode === "prism" && <JupiterPlanetScene />}
        {mode === "orbit" && <MarsPlanetScene />}
        {mode === "hypercube" && <NeptunePlanetScene />}
        {mode === "beacon" && <MercurySunScene />}
        {mode === "zodiac" && <ZodiacOrbitingAsteroidsScene activeZodiac={activeZodiac} />}
        {mode === "zodiac_drawing" && <PureMascotDrawingScene activeZodiac={activeZodiac} />}

        <PlanetStarDust />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={mode !== "zodiac" && mode !== "zodiac_drawing"}
          autoRotateSpeed={0.7}
          maxPolarAngle={Math.PI / 1.3}
          minPolarAngle={Math.PI / 3.5}
        />
      </Canvas>

      {/* Status indicator badge */}
      <div className="pointer-events-none absolute bottom-2 left-2 flex items-center gap-2 rounded-full border border-white/20 bg-[#0A0A0A]/90 px-3.5 py-1 text-[10px] font-mono text-white backdrop-blur-md z-10">
        <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
        <span>{badgeLabels[mode] ?? badgeLabels.planet}</span>
      </div>
    </div>
  );
};

export { ThreeCanvas };
