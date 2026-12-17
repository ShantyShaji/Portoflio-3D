import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { FEATURED } from './projectsData';

function Spaceship({ reduced }) {
  const group = useRef();
  const flameCore = useRef();
  const flameOuter = useRef();
  const navL = useRef();
  const navR = useRef();

  useFrame((state) => {
    if (!group.current || reduced) return;
    const t = state.clock.elapsedTime;

    group.current.position.y = Math.sin(t * 1.2) * 0.06;
    group.current.rotation.z = Math.sin(t * 0.7) * 0.05;
    group.current.rotation.x = Math.sin(t * 0.5) * 0.03;

    const flicker = 0.85 + Math.sin(t * 22) * 0.12 + Math.sin(t * 9) * 0.05;
    if (flameCore.current) {
      flameCore.current.scale.set(1, flicker, 1);
      flameCore.current.material.opacity = 0.42 + Math.sin(t * 26) * 0.04;
    }
    if (flameOuter.current) {
      flameOuter.current.scale.set(1.15, flicker * 1.15, 1.15);
      flameOuter.current.material.opacity = 0.12 + Math.sin(t * 18) * 0.035;
    }

    const pulse = 0.5 + Math.sin(t * 3) * 0.5;
    if (navL.current) navL.current.emissiveIntensity = 0.6 + pulse * 1.4;
    if (navR.current) navR.current.emissiveIntensity = 0.6 + pulse * 1.4;
  });

  return (
    <group ref={group} scale={0.72}>
      <mesh castShadow>
        <capsuleGeometry args={[0.3, 0.85, 8, 24]} />
        <meshStandardMaterial color="#e8e6df" metalness={0.78} roughness={0.26} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <capsuleGeometry args={[0.285, 0.82, 8, 24]} />
        <meshStandardMaterial color="#a5a39b" metalness={0.6} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.72, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.3, 0.5, 24]} />
        <meshStandardMaterial color="#e8e6df" metalness={0.82} roughness={0.22} />
      </mesh>
      <mesh position={[0, 1.02, 0]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#0a0c1a" metalness={0.9} roughness={0.15} emissive="#7FD5E8" emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[0, 0.22, 0.26]}>
        <sphereGeometry args={[0.17, 24, 24]} />
        <meshStandardMaterial color="#0a0c1a" metalness={0.95} roughness={0.12} />
      </mesh>
      <mesh position={[0, 0.22, 0.32]} scale={[1, 0.75, 0.55]}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color="#0a0c1a" metalness={0.6} roughness={0.1} emissive="#7FD5E8" emissiveIntensity={0.55} />
      </mesh>
      <group position={[-0.3, -0.08, -0.02]} rotation={[0, 0.15, -0.22]}>
        <mesh castShadow>
          <boxGeometry args={[0.62, 0.05, 0.34]} />
          <meshStandardMaterial color="#3a3a44" metalness={0.72} roughness={0.38} />
        </mesh>
        <mesh position={[0.02, 0.03, 0.17]}>
          <boxGeometry args={[0.6, 0.02, 0.03]} />
          <meshStandardMaterial color="#e8e6df" metalness={0.8} roughness={0.2} emissive="#EDDFE0" emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[-0.28, 0, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.075, 0.22, 12]} />
          <meshStandardMaterial color="#2a2a32" metalness={0.85} roughness={0.35} />
        </mesh>
      </group>
      <group position={[0.3, -0.08, -0.02]} rotation={[0, -0.15, 0.22]}>
        <mesh castShadow>
          <boxGeometry args={[0.62, 0.05, 0.34]} />
          <meshStandardMaterial color="#3a3a44" metalness={0.72} roughness={0.38} />
        </mesh>
        <mesh position={[-0.02, 0.03, 0.17]}>
          <boxGeometry args={[0.6, 0.02, 0.03]} />
          <meshStandardMaterial color="#e8e6df" metalness={0.8} roughness={0.2} emissive="#EDDFE0" emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[0.28, 0, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.075, 0.22, 12]} />
          <meshStandardMaterial color="#2a2a32" metalness={0.85} roughness={0.35} />
        </mesh>
      </group>
      <mesh position={[-0.17, 0.36, -0.33]} rotation={[0, 0, 0.35]} castShadow>
        <boxGeometry args={[0.03, 0.28, 0.22]} />
        <meshStandardMaterial color="#3a3a44" metalness={0.72} roughness={0.38} />
      </mesh>
      <mesh position={[0.17, 0.36, -0.33]} rotation={[0, 0, -0.35]} castShadow>
        <boxGeometry args={[0.03, 0.28, 0.22]} />
        <meshStandardMaterial color="#3a3a44" metalness={0.72} roughness={0.38} />
      </mesh>
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.18, 0.26, 0.22, 20]} />
        <meshStandardMaterial color="#2a2a32" metalness={0.88} roughness={0.32} />
      </mesh>
      <mesh position={[0, -1.02, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.02, 20]} />
        <meshBasicMaterial color="#BFE8F0" />
      </mesh>
      <mesh ref={flameOuter} position={[0, -1.42, 0]}>
        <coneGeometry args={[0.26, 0.85, 16, 1, true]} />
        <meshBasicMaterial color="#7FD5E8" transparent opacity={0.14} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={flameCore} position={[0, -1.35, 0]}>
        <coneGeometry args={[0.16, 0.7, 16, 1, true]} />
        <meshBasicMaterial color="#EAF7FA" transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <pointLight position={[0, -1.2, 0]} intensity={0.8} distance={2.8} color="#9FE2F0" />
      <mesh position={[-0.62, -0.06, -0.02]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial ref={navL} color="#ff2a2a" emissive="#ff2a2a" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[0.62, -0.06, -0.02]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial ref={navR} color="#2aff6a" emissive="#2aff6a" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

/* ────────────────────────────────────────────────────────────
   PLANET PALETTE
   ──────────────────────────────────────────────────────────── */
const PLANET_PALETTE = [
  { name: "Mars", base: "#C1440E", band: "#8A2B08", ring: "#E8A87C", glow: "#FF8A5B", tilt: 0.15, ringScale: 1.15, hasRing: true },
  { name: "Jupiter", base: "#D4A373", band: "#A97B4F", ring: "#F4E4C1", glow: "#FFD9A0", tilt: 0.05, ringScale: 1.05, hasRing: true },
  { name: "Neptune", base: "#3E6B9E", band: "#2A4D73", ring: "#7FB3D5", glow: "#6FA8DC", tilt: 0.25, ringScale: 1.35, hasRing: true },
  { name: "Venus", base: "#E6C27A", band: "#B8944A", ring: "#FFE9B0", glow: "#FFE08A", tilt: 0.10, ringScale: 1.10, hasRing: false },
  { name: "Earth", base: "#2E6F6E", band: "#1C4A4A", ring: "#8FD5C8", glow: "#5FBFB0", tilt: 0.20, ringScale: 1.20, hasRing: true },
  { name: "Saturn", base: "#C9B37E", band: "#9B8757", ring: "#F5E6C8", glow: "#F0D9A8", tilt: 0.35, ringScale: 1.55, hasRing: true },
];

function makePlanetTexture(base, band) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  const bands = 6 + Math.floor(Math.random() * 4);
  for (let i = 0; i < bands; i++) {
    const y = (i / bands) * size + (Math.random() - 0.5) * 20;
    const h = (size / bands) * (0.4 + Math.random() * 0.8);
    ctx.fillStyle = i % 2 === 0 ? band : base;
    ctx.globalAlpha = 0.25 + Math.random() * 0.35;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= size; x += 16) ctx.lineTo(x, y + Math.sin(x * 0.02 + i) * 6);
    for (let x = size; x >= 0; x -= 16) ctx.lineTo(x, y + h + Math.sin(x * 0.02 + i + 1) * 6);
    ctx.closePath();
    ctx.fill();
  }

  ctx.globalAlpha = 0.08;
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "#ffffff" : "#000000";
    ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }

  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, "rgba(255,255,255,0.18)");
  grad.addColorStop(0.15, "rgba(255,255,255,0)");
  grad.addColorStop(0.85, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(0,0,0,0.18)");
  ctx.globalAlpha = 1;
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* ────────────────────────────────────────────────────────────
   PROJECT PLANET
   ──────────────────────────────────────────────────────────── */
function ProjectPlanet({ project, position, index, reduced }) {
  const group = useRef();
  const ringRef = useRef();
  const palette = PLANET_PALETTE[index % PLANET_PALETTE.length];

  const texture = useMemo(
    () => makePlanetTexture(palette.base, palette.band),
    [palette.base, palette.band]
  );

  useFrame((state) => {
    if (!group.current || reduced) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * 0.15 + index;
    if (ringRef.current) ringRef.current.rotation.z = t * 0.25;
  });

  return (
    <group ref={group} position={position}>
      <mesh castShadow>
        <sphereGeometry args={[0.6, 64, 64]} />
        <meshStandardMaterial map={texture} metalness={0.25} roughness={0.75} emissive={palette.glow} emissiveIntensity={0.12} />
      </mesh>
      <mesh scale={1.18}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial color={palette.glow} transparent opacity={0.18} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {palette.hasRing && (
        <mesh ref={ringRef} rotation={[Math.PI / 2 + palette.tilt, 0, 0]}>
          <torusGeometry args={[0.6 * palette.ringScale, 0.025, 16, 80]} />
          <meshBasicMaterial color={palette.ring} transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      )}
      <pointLight color={palette.glow} intensity={1.4} distance={4.5} decay={2} />
    </group>
  );
}

/* ────────────────────────────────────────────────────────────
   LANDING MOON
   ──────────────────────────────────────────────────────────── */
/* ────────────────────────────────────────────────────────────
   LANDING MOON — visual only, no click (flag opens projects)
   ──────────────────────────────────────────────────────────── */
function LandingMoon({ reduced, moonRef }) {
  const [hovered, setHovered] = useState(false);
  const group = useRef();

  const moonTex = useMemo(() => {
    const size = 1024;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#e3e3e8";
    ctx.fillRect(0, 0, size, size);

    const maria = [
      { x: 0.22, y: 0.35, r: 0.17 },
      { x: 0.38, y: 0.26, r: 0.14 },
      { x: 0.62, y: 0.38, r: 0.18 },
      { x: 0.76, y: 0.5, r: 0.13 },
      { x: 0.3, y: 0.64, r: 0.15 },
      { x: 0.56, y: 0.72, r: 0.16 },
      { x: 0.15, y: 0.55, r: 0.11 },
      { x: 0.85, y: 0.3, r: 0.12 },
    ];
    for (const m of maria) {
      const cx = m.x * size;
      const cy = m.y * size;
      const r = m.r * size;
      const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
      grad.addColorStop(0, "rgba(150,150,165,0.55)");
      grad.addColorStop(0.7, "rgba(165,165,180,0.28)");
      grad.addColorStop(1, "rgba(165,165,180,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 50; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 30 + Math.random() * 100;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, "rgba(248,248,255,0.45)");
      grad.addColorStop(0.5, "rgba(245,245,252,0.15)");
      grad.addColorStop(1, "rgba(245,245,252,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 85; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 3 + Math.random() * 24;
      const inner = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
      inner.addColorStop(0, "rgba(120,120,135,0.7)");
      inner.addColorStop(0.65, "rgba(150,150,165,0.45)");
      inner.addColorStop(1, "rgba(180,180,195,0)");
      ctx.fillStyle = inner;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(250,250,255,0.85)";
      ctx.lineWidth = Math.max(1, r * 0.09);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(110,110,125,0.35)";
      ctx.lineWidth = Math.max(0.8, r * 0.05);
      ctx.beginPath();
      ctx.arc(x, y, r * 0.82, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.globalAlpha = 0.12;
    for (let i = 0; i < 2500; i++) {
      ctx.fillStyle = Math.random() > 0.4 ? "#ffffff" : "#c0c0cc";
      ctx.fillRect(Math.random() * size, Math.random() * size, 1.5, 1.5);
    }
    ctx.globalAlpha = 1;

    const sheen = ctx.createLinearGradient(0, 0, 0, size);
    sheen.addColorStop(0, "rgba(255,255,255,0.22)");
    sheen.addColorStop(0.15, "rgba(255,255,255,0)");
    sheen.addColorStop(0.85, "rgba(140,140,160,0)");
    sheen.addColorStop(1, "rgba(140,140,160,0.2)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, size, size);

    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);

  useFrame((state) => {
    if (!group.current || reduced) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * 0.06;
    group.current.position.y = -4 + Math.sin(t * 0.6) * 0.06;
  });

  return (
    <group ref={group} position={[0, -4, 0]}>
      <mesh
        ref={moonRef}
        castShadow
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.3, 96, 96]} />
        <meshStandardMaterial
          map={moonTex}
          color="#ffffff"
          roughness={0.35}
          metalness={0.45}
          emissive="#dde0ea"
          emissiveIntensity={hovered ? 0.45 : 0.18}
        />
      </mesh>
      <mesh scale={1.04} renderOrder={1}>
        <sphereGeometry args={[1.4, 48, 48]} />
        <meshBasicMaterial
          color="#d8dce8"
          transparent
          opacity={hovered ? 0.18 : 0.1}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          depthTest={true}
        />
      </mesh>
      <pointLight color="#e8ecf5" intensity={hovered ? 2.4 : 1.4} distance={7} decay={2} />
      <pointLight position={[0, 0, 1.2]} color="#f0f2f8" intensity={hovered ? 1.0 : 0.5} distance={3} decay={2} />
    </group>
  );
}

/* ────────────────────────────────────────────────────────────
   SHIP CONTROLLER
   ──────────────────────────────────────────────────────────── */
function ShipController({ progressRef, reduced }) {
  const group = useRef();
  const { camera } = useThree();

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 4, 0),
        new THREE.Vector3(2, 2, -1),
        new THREE.Vector3(-2, 0, -2),
        new THREE.Vector3(1.5, -2, -3),
        new THREE.Vector3(0, -4, -2),
      ]),
    []
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    const p = reduced ? 0.5 : progressRef.current;
    const clamped = THREE.MathUtils.clamp(p, 0, 1);
    const pos = curve.getPointAt(clamped);
    const tangent = curve.getTangentAt(clamped);

    group.current.position.lerp(pos, delta * 4);
    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      tangent.normalize()
    );
    group.current.quaternion.slerp(q, delta * 3);

    if (!reduced) {
      const camTarget = new THREE.Vector3(pos.x * 0.4, pos.y + 1.5, pos.z + 6);
      camera.position.lerp(camTarget, delta * 2.5);
      camera.lookAt(pos.x * 0.4, pos.y - 0.5, pos.z);
    }
  });

  return (
    <group ref={group}>
      <Spaceship reduced={reduced} />
      <pointLight position={[0, -1.5, 0]} intensity={2} distance={4} color="#EDDFE0" />
    </group>
  );
}

/* ────────────────────────────────────────────────────────────
   MILKY WAY
   ──────────────────────────────────────────────────────────── */
function MilkyWay() {
  const points = useMemo(() => {
    const count = 4000;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 0.6) * 22;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta) * 1.8;
      const y = r * Math.cos(phi) * 0.4 + 0.5;
      const z = r * Math.sin(phi) * Math.sin(theta) * 1.8;
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    }
    return arr;
  }, []);

  const ref = useRef();
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={4000} array={points} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#EDDFE0" transparent opacity={0.7} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

/* ────────────────────────────────────────────────────────────
   SCENE
   ──────────────────────────────────────────────────────────── */
function Scene({ progressRef, reduced, onExplore }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 3, 6], fov: 45, near: 0.1, far: 100 }}
    >
      <color attach="background" args={["#050714"]} />
      <fog attach="fog" args={["#050714", 10, 26]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
      <pointLight position={[-4, 2, 4]} intensity={0.6} color="#B7B7B7" />
      <MilkyWay />
      <Stars radius={40} depth={30} count={2000} factor={3} saturation={0} fade speed={0.5} />
      {FEATURED.map((p, i) => {
        const positions = [
          [2.5, 2.5, -1],
          [-2.5, 0.5, -2],
          [2.2, -1.5, -3],
          [-2, -3, -2],
        ];
        return (
          <ProjectPlanet key={p.id} project={p} position={positions[i]} index={i} reduced={reduced} />
        );
      })}
      <ShipController progressRef={progressRef} reduced={reduced} />
     <LandingMoon reduced={reduced} />
      <Sparkles count={100} scale={[20, 10, 10]} size={2} speed={0.2} color="#EDDFE0" opacity={0.5} />
    </Canvas>
  );
}

export default Scene;
