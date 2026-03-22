import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef, useMemo } from "react";
import { MeshWobbleMaterial, OrbitControls, Stars } from "@react-three/drei";
import { motion } from "framer-motion";

function FloatingShape({ position, color, speed = 1, factor = 1 }) {
  const mesh = useRef();

  useFrame((state, delta) => {
    mesh.current.rotation.x += delta * 0.2 * speed;
    mesh.current.rotation.y += delta * 0.2 * speed;
    mesh.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * factor) * 0.5;
  });

  return (
    <mesh ref={mesh} position={position} castShadow receiveShadow>
      <icosahedronGeometry args={[0.8, 0]} />
      <MeshWobbleMaterial color={color} speed={speed} factor={0.6} />
    </mesh>
  );
}

export default function Background3D() {
  const colors = useMemo(
    () => ["#3b82f6", "#6366f1", "#8b5cf6", "#ec4899", "#f59e0b"],
    [],
  );

  const shapes = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, i) => ({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 20,
        ],
        color: colors[i % colors.length],
        speed: 0.5 + Math.random(),
        factor: 0.5 + Math.random(),
      })),
    [colors],
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 -z-10"
    >
      <Canvas
        camera={{ position: [0, 2, 10], fov: 60 }}
        shadows
        gl={{ antialias: true }}
      >
        {/* Lights */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[-5, -5, -5]} intensity={0.4} />

        {/* Stars */}
        <Stars
          radius={50}
          depth={50}
          count={500}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />

        {/* Floating Shapes */}
        <Suspense fallback={null}>
          {shapes.map((props, i) => (
            <FloatingShape key={i} {...props} />
          ))}
        </Suspense>

        {/* Controls for subtle interaction */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </motion.div>
  );
}
