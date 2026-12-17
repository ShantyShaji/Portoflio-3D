import { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html, Stars } from "@react-three/drei";
import * as THREE from "three";

import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
  FaGitAlt, FaBootstrap, FaFigma, FaDocker, FaNpm, FaPython,
} from "react-icons/fa";
import {
  SiTailwindcss, SiTypescript, SiVite, SiMongodb,
  SiNextdotjs, SiRedux, SiReactrouter, SiFramer,
  SiGreensock, SiExpo, SiAndroid,
  SiExpress, SiJsonwebtokens,
  SiPostgresql, SiPrisma, SiMysql, SiSupabase, SiNeon,
  SiGithub, SiRender, SiPostman, SiYarn,
} from "react-icons/si";

/* ────────────────────────────────────────────────────────────
   ALL SKILLS — distributed across 5 orbit shells
   category: "frontend" | "mobile" | "backend" | "database" | "devops"
   ──────────────────────────────────────────────────────────── */
const SKILLS = [
  /* ── Frontend ── */
  { name: "React.js",      category: "frontend", icon: FaReact,       color: "#61dafb", orbitRadius: 5.2, speed: 0.24, size: 0.46, yOffset: -0.3 },
  { name: "Next.js",       category: "frontend", icon: SiNextdotjs,   color: "#ffffff", orbitRadius: 6.4, speed: 0.19, size: 0.40, yOffset:  0.3 },
  { name: "TypeScript",    category: "frontend", icon: SiTypescript,  color: "#3178c6", orbitRadius: 5.9, speed: 0.20, size: 0.42, yOffset:  0.2 },
  { name: "JavaScript",    category: "frontend", icon: FaJs,          color: "#f7df1e", orbitRadius: 4.5, speed: 0.28, size: 0.44, yOffset:  0.4 },
  { name: "HTML5",         category: "frontend", icon: FaHtml5,       color: "#e34f26", orbitRadius: 3.2, speed: 0.35, size: 0.42, yOffset:  0.3 },
  { name: "CSS3",          category: "frontend", icon: FaCss3Alt,     color: "#1572b6", orbitRadius: 3.8, speed: 0.30, size: 0.40, yOffset: -0.2 },
  { name: "Tailwind CSS",  category: "frontend", icon: SiTailwindcss, color: "#38bdf8", orbitRadius: 6.6, speed: 0.17, size: 0.40, yOffset: -0.4 },
  { name: "DaisyUI",       category: "frontend", icon: FaBootstrap,   color: "#5a0ef8", orbitRadius: 7.2, speed: 0.14, size: 0.36, yOffset:  0.1 },
  { name: "Redux",         category: "frontend", icon: SiRedux,       color: "#764abc", orbitRadius: 6.0, speed: 0.19, size: 0.38, yOffset: -0.3 },
  { name: "Context API",   category: "frontend", icon: FaReact,       color: "#61dafb", orbitRadius: 5.5, speed: 0.22, size: 0.36, yOffset:  0.5 },
  { name: "React Router",  category: "frontend", icon: SiReactrouter, color: "#ca4245", orbitRadius: 6.8, speed: 0.16, size: 0.36, yOffset: -0.5 },
  { name: "Framer Motion", category: "frontend", icon: SiFramer,      color: "#ff4d6d", orbitRadius: 7.5, speed: 0.13, size: 0.38, yOffset:  0.2 },
  { name: "GSAP",          category: "frontend", icon: SiGreensock,   color: "#88ce02", orbitRadius: 8.0, speed: 0.11, size: 0.36, yOffset: -0.2 },

  /* ── Mobile ── */
  { name: "React Native",  category: "mobile",   icon: FaReact,       color: "#61dafb", orbitRadius: 5.0, speed: 0.25, size: 0.42, yOffset:  0.6 },
  { name: "Expo",          category: "mobile",   icon: SiExpo,        color: "#ffffff", orbitRadius: 6.2, speed: 0.18, size: 0.36, yOffset: -0.4 },
  { name: "SecureStore",   category: "mobile",   icon: SiExpo,        color: "#a4d4ff", orbitRadius: 7.0, speed: 0.15, size: 0.32, yOffset:  0.3 },

  /* ── Backend ── */
  { name: "Node.js",       category: "backend",  icon: FaNodeJs,      color: "#68a063", orbitRadius: 4.1, speed: 0.22, size: 0.42, yOffset:  0.6 },
  { name: "Express.js",    category: "backend",  icon: SiExpress,     color: "#f5f5f5", orbitRadius: 5.7, speed: 0.21, size: 0.36, yOffset: -0.6 },
  { name: "REST APIs",     category: "backend",  icon: FaNodeJs,      color: "#68a063", orbitRadius: 6.5, speed: 0.18, size: 0.34, yOffset:  0.2 },
  { name: "Python",        category: "backend",  icon: FaPython,      color: "#3776ab", orbitRadius: 6.9, speed: 0.16, size: 0.40, yOffset: -0.3 },
  { name: "JWT Auth",      category: "backend",  icon: SiJsonwebtokens, color: "#d63aff", orbitRadius: 7.8, speed: 0.12, size: 0.34, yOffset:  0.4 },

  /* ── Database ── */
  { name: "PostgreSQL",    category: "database", icon: SiPostgresql,  color: "#4169e1", orbitRadius: 6.1, speed: 0.19, size: 0.42, yOffset:  0.4 },
  { name: "Neon",          category: "database", icon: SiNeon,        color: "#00e599", orbitRadius: 7.3, speed: 0.14, size: 0.34, yOffset: -0.4 },
  { name: "Prisma ORM",    category: "database", icon: SiPrisma,      color: "#2d3748", orbitRadius: 6.7, speed: 0.17, size: 0.36, yOffset:  0.5 },
  { name: "MySQL",         category: "database", icon: SiMysql,       color: "#4479a1", orbitRadius: 7.1, speed: 0.15, size: 0.38, yOffset: -0.2 },
  { name: "Supabase",      category: "database", icon: SiSupabase,    color: "#3ecf8e", orbitRadius: 7.9, speed: 0.12, size: 0.36, yOffset:  0.3 },

  /* ── DevOps & Tools ── */
  { name: "Docker",        category: "devops",   icon: FaDocker,      color: "#2496ed", orbitRadius: 8.2, speed: 0.11, size: 0.40, yOffset: -0.3 },
  { name: "Git",           category: "devops",   icon: FaGitAlt,      color: "#f05032", orbitRadius: 6.3, speed: 0.16, size: 0.38, yOffset:  0.5 },
  { name: "GitHub",        category: "devops",   icon: SiGithub,      color: "#f5f5f5", orbitRadius: 8.5, speed: 0.10, size: 0.36, yOffset: -0.1 },
  { name: "Render",        category: "devops",   icon: SiRender,      color: "#46e3b7", orbitRadius: 8.8, speed: 0.09, size: 0.32, yOffset:  0.4 },
  { name: "Vite",          category: "devops",   icon: SiVite,        color: "#bd34fe", orbitRadius: 3.5, speed: 0.26, size: 0.38, yOffset: -0.6 },
  { name: "Postman",       category: "devops",   icon: SiPostman,     color: "#ff6c37", orbitRadius: 8.3, speed: 0.10, size: 0.34, yOffset:  0.2 },
  { name: "Figma",         category: "devops",   icon: FaFigma,       color: "#f24e1e", orbitRadius: 7.4, speed: 0.12, size: 0.38, yOffset: -0.2 },
  { name: "npm",           category: "devops",   icon: FaNpm,         color: "#cb3837", orbitRadius: 9.0, speed: 0.08, size: 0.34, yOffset:  0.3 },
  { name: "Yarn",          category: "devops",   icon: SiYarn,        color: "#2c8ebb", orbitRadius: 9.3, speed: 0.07, size: 0.32, yOffset: -0.4 },
];

/* ────────────────────────────────────────────────────────────
   PLANET — unchanged
   ──────────────────────────────────────────────────────────── */
function Planet({ skill, index, paused, onHover }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const Icon = skill.icon;

  const startAngle = useMemo(() => (index / SKILLS.length) * Math.PI * 2, [index]);

  useFrame((state) => {
    if (!groupRef.current) return;
    if (!paused) {
      groupRef.current.rotation.y =
        state.clock.elapsedTime * skill.speed * 0.45 + startAngle;
    }
    if (meshRef.current) {
      meshRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.75 + index) * 0.15 +
        skill.yOffset;
    }
  });

  return (
    <group ref={groupRef} rotation={[0, startAngle, 0]}>
      <group position={[skill.orbitRadius, 0, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[skill.orbitRadius - 0.025, skill.orbitRadius + 0.025, 128]} />
          <meshBasicMaterial
            color={hovered ? skill.color : "#EDDFE0"}
            transparent
            opacity={hovered ? 0.55 : 0.15}
            side={THREE.DoubleSide}
          />
        </mesh>

        <mesh
          ref={meshRef}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            onHover?.(skill);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            onHover?.(null);
            document.body.style.cursor = "none";
          }}
          scale={hovered ? 1.3 : 1}
        >
          <sphereGeometry args={[skill.size, 32, 32]} />
          <meshStandardMaterial
            color="#080a18"
            emissive={skill.color}
            emissiveIntensity={hovered ? 0.22 : 0.06}
            roughness={0.65}
            metalness={0.5}
          />
          <mesh scale={1.45}>
            <sphereGeometry args={[skill.size, 16, 16]} />
            <meshBasicMaterial
              color={skill.color}
              transparent
              opacity={hovered ? 0.18 : 0.05}
            />
          </mesh>

          <Html
            center
            distanceFactor={10}
            style={{ pointerEvents: "none", userSelect: "none" }}
          >
            <div
              style={{
                fontSize: hovered ? "40px" : "32px",
                color: skill.color,
                filter: `drop-shadow(0 0 10px ${skill.color}cc) drop-shadow(0 0 4px ${skill.color})`,
                transition: "font-size 0.2s ease, filter 0.2s ease",
                lineHeight: 1,
                fontWeight: 700,
              }}
            >
              <Icon />
            </div>
          </Html>

          {hovered && (
            <Html
              center
              distanceFactor={8}
              position={[0, skill.size * 2.4, 0]}
              style={{ pointerEvents: "none", userSelect: "none" }}
            >
              <div
                className="px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap border backdrop-blur-md"
                style={{
                  background: "rgba(5,7,20,0.9)",
                  borderColor: skill.color + "80",
                  color: skill.color,
                  boxShadow: `0 0 16px ${skill.color}80`,
                }}
              >
                {skill.name}
              </div>
            </Html>
          )}
        </mesh>
      </group>
    </group>
  );
}

/* ────────────────────────────────────────────────────────────
   SUN — unchanged
   ──────────────────────────────────────────────────────────── */
function Sun() {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) meshRef.current.rotation.y = state.clock.elapsedTime * 0.09;
  });
  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.0, 64]} />
        <meshStandardMaterial
          color="#EDDFE0" emissive="#EDDFE0" emissiveIntensity={1.5}
          roughness={0.2} metalness={0.3}
        />
      </mesh>
      <mesh scale={1.3}>
        <sphereGeometry args={[1.0, 32, 32]} />
        <meshBasicMaterial color="#EDDFE0" transparent opacity={0.25} />
      </mesh>
      <mesh scale={1.8}>
        <sphereGeometry args={[1.0, 16, 16]} />
        <meshBasicMaterial color="#F5F5F7" transparent opacity={0.1} />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={2.5} color="#EDDFE0" distance={30} />
    </group>
  );
}

/* ────────────────────────────────────────────────────────────
   ZOOM TRACKER — same logic, adds "atStart" flag
   ──────────────────────────────────────────────────────────── */
function ZoomTracker({ onZoomStateChange, zoomState }) {
  const { camera } = useThree();
  const initialDistance = useRef(null);

  useEffect(() => {
    if (initialDistance.current === null) {
      initialDistance.current = camera.position.length();
    }
  }, [camera]);

  useFrame(() => {
    if (initialDistance.current === null) return;
    const currentDist = camera.position.length();
    const startDist = initialDistance.current;
    const ratio = currentDist / startDist;

    // Expanded = zoomed in (camera closer than start)
    if (ratio < 0.85) {
      if (zoomState.current !== "expanded") {
        zoomState.current = "expanded";
        onZoomStateChange?.("expanded");
      }
    }
    // Returned to near start
    else if (ratio > 0.98 && ratio < 1.02) {
      if (zoomState.current === "expanded") {
        // User was expanded, now back at start → "returned"
        zoomState.current = "returned";
        onZoomStateChange?.("returned");
      } else if (zoomState.current !== "start") {
        zoomState.current = "start";
        onZoomStateChange?.("start");
      }
    }
    // Transitioning
    else if (ratio >= 0.85 && ratio <= 0.98) {
      if (zoomState.current === "start") {
        zoomState.current = "transitioning";
        onZoomStateChange?.("transitioning");
      }
    }
  });

  return null;
}

/* ────────────────────────────────────────────────────────────
   SCENE CONTENT
   ──────────────────────────────────────────────────────────── */
function SceneContent({ onHover, paused, setPaused, onZoomStateChange, zoomState }) {
  return (
    <>
      <ambientLight intensity={0.35} color="#F5F5F7" />
      <pointLight position={[8, 8, 8]} intensity={1.0} color="#F5F5F7" />
      <pointLight position={[-8, -4, 5]} intensity={0.6} color="#3B3B5E" />

      <Stars radius={120} depth={70} count={1400} factor={3} saturation={0} fade speed={0.4} />

      <Sun />

      {SKILLS.map((skill, i) => (
        <Planet
          key={skill.name}
          skill={skill}
          index={i}
          paused={paused}
          onHover={onHover}
        />
      ))}

      <ZoomTracker onZoomStateChange={onZoomStateChange} zoomState={zoomState} />

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        autoRotate={false}
        minDistance={4}
        maxDistance={18}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={(3 * Math.PI) / 4}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.6}
        zoomSpeed={1.2}
        onStart={() => setPaused(true)}
        onEnd={() => setPaused(false)}
      />
    </>
  );
}

/* ────────────────────────────────────────────────────────────
   MAIN EXPORT
   ──────────────────────────────────────────────────────────── */
function SkillsSolarSystem({ onHover, onZoomStateChange }) {
  const [paused, setPaused] = useState(false);
  const zoomState = useRef("start");

  return (
    <Canvas
      camera={{ position: [0, 7, 15], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ cursor: "none" }}
    >
      <SceneContent
        onHover={onHover}
        paused={paused}
        setPaused={setPaused}
        onZoomStateChange={onZoomStateChange}
        zoomState={zoomState}
      />
    </Canvas>
  );
}

export default SkillsSolarSystem;