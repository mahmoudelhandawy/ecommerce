import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";

function CarLikeShape({ scrollY }) {
  const ref = useRef();

  useFrame(({ mouse }) => {
    if (ref.current) {
      const scroll = scrollY.get(); // 💥 الصح

      // rotation
      ref.current.rotation.y += 0.002;

      // mouse interaction
      ref.current.rotation.x = mouse.y * 0.2;
      ref.current.rotation.y += mouse.x * 0.2;

      // 💎 cinematic movement
      ref.current.position.z = scroll * -0.0025;
      ref.current.position.y = scroll * 0.0015;

      // ✨ scale dynamic
      const scale = 1.5 + scroll * 0.0005;
      ref.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
      <group ref={ref}>
        {/* Body */}
        <mesh>
          <boxGeometry args={[3, 0.6, 1.2]} />
          <meshStandardMaterial
            color="#4f46e5"
            emissive="#6366f1"
            emissiveIntensity={1.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Top */}
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[1.8, 0.6, 1]} />
          <meshStandardMaterial
            color="#6366f1"
            emissive="#818cf8"
            emissiveIntensity={1}
            metalness={0.8}
          />
        </mesh>

        {/* Wheels */}
        {[
          [-1, -0.4, 0.7],
          [1, -0.4, 0.7],
          [-1, -0.4, -0.7],
          [1, -0.4, -0.7],
        ].map((pos, i) => (
          <mesh key={i} position={pos}>
            <cylinderGeometry args={[0.3, 0.3, 0.5, 32]} />
            <meshStandardMaterial color="#111" />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function Hero3DScene({ scrollY }) {
  return (
    <Canvas camera={{ position: [0, 1, 6], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 3, 5]} intensity={1.5} />
      <CarLikeShape scrollY={scrollY} />
    </Canvas>
  );
}
