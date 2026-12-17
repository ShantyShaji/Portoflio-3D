
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
} from "@react-three/drei";
import { Suspense } from "react";
import FloatingObject from "./FloatingObject";

function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ alpha: true, antialias: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={1.5} />

        <pointLight
          position={[5, 5, 5]}
          intensity={50}
          color="#8b5cf6"
        />

        <pointLight
          position={[-5, -3, 2]}
          intensity={30}
          color="#2563eb"
        />

        <Stars
          radius={80}
          depth={50}
          count={1500}
          factor={4}
          fade
          speed={1}
        />

        <FloatingObject />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Suspense>
    </Canvas>
  );
}

export default Scene;
