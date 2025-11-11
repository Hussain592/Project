import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  PerspectiveCamera,
  Float,
  Text3D,
  Center,
  Environment,
  Sparkles,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";

/**
 * ⚡ HUSSAIN — MERN Stack Developer (Upgraded Clean Version)
 * Install first:
 *   npm install three @react-three/fiber @react-three/drei
 *
 * Font required:
 *   public/fonts/helvetiker_regular.typeface.json
 */

export default function Shall() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
      {/* 🌌 Animated Background Video (replaced broken one) */}
      <video
        src="https://cdn.pixabay.com/video/2024/06/07/220728-948589030_large.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />

      {/* ⚙️ 3D Canvas Section */}
      <Canvas className="absolute inset-0 z-10">
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={65} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 5, 5]} intensity={1.3} />
        <Environment preset="sunset" />
        <Lightformer
          form="ring"
          intensity={5}
          scale={7}
          color="#00ffff"
          position={[0, 2, 3]}
        />

        <FloatingText />

        <Sparkles count={80} color="#00ffff" size={4} scale={10} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>

      {/* 💎 Glass Overlay Info Card */}
      <div className="absolute inset-x-0 bottom-16 flex justify-center z-20">
        <div className="backdrop-blur-md bg-white/10 px-10 py-6 rounded-2xl border border-cyan-400/40 shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:scale-105 transform transition duration-500">
          <h2 className="text-4xl md:text-5xl font-bold text-cyan-400 drop-shadow-[0_0_25px_rgba(0,255,255,0.9)] tracking-wide text-center">
            MERN Stack Developer 💻
          </h2>
          <p className="text-gray-300 mt-3 text-center text-sm md:text-base max-w-md mx-auto">
            Creating futuristic web experiences with React, Node.js & immersive 3D designs using Three.js.
          </p>
        </div>
      </div>
    </section>
  );
}

/* 💫 Floating Animated 3D Text */
function FloatingText() {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.01;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.1;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.7} floatIntensity={1.2}>
      <Center>
        <Text3D
          ref={ref}
          font="/fonts/helvetiker_regular.typeface.json"
          size={1}
          height={0.3}
          bevelEnabled
          bevelSize={0.05}
          bevelThickness={0.05}
        >
          HUSSAIN
          <meshPhysicalMaterial
            color="#00ffff"
            metalness={0.9}
            roughness={0.1}
            clearcoat={1}
            transmission={0.4}
            emissive="#00ffff"
            emissiveIntensity={0.6}
          />
        </Text3D>
      </Center>
    </Float>
  );
}
