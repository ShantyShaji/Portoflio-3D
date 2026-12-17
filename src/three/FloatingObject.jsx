import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";

function FloatingObject() {
  const groupRef = useRef();
  const orbRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Smooth mouse-following movement
    groupRef.current.rotation.y +=
      (state.pointer.x * 0.25 -
        groupRef.current.rotation.y) *
      delta * 2;

    groupRef.current.rotation.x +=
      (-state.pointer.y * 0.2 -
        groupRef.current.rotation.x) *
      delta * 2;

    // Continuous orb rotation
    if (orbRef.current) {
      orbRef.current.rotation.y += delta * 0.25;
      orbRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={1.5}
        rotationIntensity={0.3}
        floatIntensity={0.5}
      >
        {/* Main glowing orb */}
        <mesh ref={orbRef}>
          <icosahedronGeometry args={[1.45, 32]} />

          <MeshDistortMaterial
            color="#7135ff"
            emissive="#4c12c9"
            emissiveIntensity={1.2}
            roughness={0.15}
            metalness={0.65}
            distort={0.25}
            speed={2}
          />
        </mesh>

        {/* Outer orbital rings */}
        <mesh rotation={[1.1, 0.3, 0.2]}>
          <torusGeometry args={[2, 0.012, 16, 160]} />
          <meshBasicMaterial
            color="#b78cff"
            transparent
            opacity={0.8}
          />
        </mesh>

        <mesh rotation={[0.3, 1.1, 0.8]}>
          <torusGeometry args={[1.85, 0.009, 16, 160]} />
          <meshBasicMaterial
            color="#398bff"
            transparent
            opacity={0.8}
          />
        </mesh>

        <mesh rotation={[1.5, 0.8, 1.2]}>
          <torusGeometry args={[2.2, 0.007, 16, 160]} />
          <meshBasicMaterial
            color="#8b5cf6"
            transparent
            opacity={0.65}
          />
        </mesh>

        {/* Small glowing center */}
        <mesh scale={0.25}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#e9d5ff" />
        </mesh>

        {/* Floating particles */}
        <Sparkles
          count={100}
          scale={5}
          size={3}
          speed={0.4}
          color="#c4a5ff"
          opacity={0.8}
        />
      </Float>
    </group>
  );
}

export default FloatingObject;