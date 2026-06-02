"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Torus, MeshDistortMaterial, Environment, Float } from "@react-three/drei";
import * as THREE from "three";

function GripDevice() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <group>
        {/* Main grip body */}
        <mesh ref={meshRef} castShadow>
          <capsuleGeometry args={[0.5, 1.4, 8, 32]} />
          <MeshDistortMaterial
            color="#1d4ed8"
            metalness={0.8}
            roughness={0.15}
            distort={0.08}
            speed={2}
            envMapIntensity={1.2}
          />
        </mesh>

        {/* Grip rings */}
        {[-0.5, 0, 0.5].map((y, i) => (
          <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.52, 0.06, 16, 64]} />
            <meshStandardMaterial
              color="#60a5fa"
              metalness={0.9}
              roughness={0.1}
              emissive="#1e40af"
              emissiveIntensity={0.3}
            />
          </mesh>
        ))}

        {/* Top cap */}
        <mesh position={[0, 1.0, 0]}>
          <sphereGeometry args={[0.5, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#1e3a8a" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Bottom cap */}
        <mesh position={[0, -1.0, 0]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry args={[0.5, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#1e3a8a" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Neon glow ring */}
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.7, 0.02, 8, 64]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={2}
            metalness={0}
            roughness={0}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function ProductScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} castShadow />
        <pointLight position={[-3, 2, 2]} color="#3b82f6" intensity={2} />
        <pointLight position={[3, -2, -2]} color="#818cf8" intensity={1.5} />
        <spotLight
          position={[0, 5, 0]}
          angle={0.4}
          penumbra={0.5}
          intensity={2}
          color="#60a5fa"
        />
        <Environment preset="city" />
        <GripDevice />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={(3 * Math.PI) / 4}
        />
      </Canvas>
    </div>
  );
}
