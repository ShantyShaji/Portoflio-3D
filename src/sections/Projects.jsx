import { useEffect, useRef, useState, Suspense } from 'react';
import { useReducedMotion, AnimatePresence } from 'framer-motion';
import Scene from './projects/ProjectsScene';
import ProjectsFlag from './projects/ProjectsFlag';
import FullscreenProjects from './projects/FullscreenProjects';

function Projects() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (!showAll) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [showAll]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      progressRef.current = total > 0 ? scrolled / total : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-[#050714] text-[#F5F5F7]"
    >
      {/* Inline keyframes for the flag wave — scoped to this section */}
      <style>{`
  @keyframes flagFabricWave {
    0%, 100% {
      transform: translateY(0) rotate(0deg) skewY(0deg);
    }
    25% {
      transform: translateY(-1.2px) rotate(-1.6deg) skewY(2.2deg);
    }
    50% {
      transform: translateY(0) rotate(0deg) skewY(0deg);
    }
    75% {
      transform: translateY(1.2px) rotate(1.6deg) skewY(-2.2deg);
    }
  }
  .flag-fabric {
    transform-origin: 30px 56px;
    transform-box: fill-box;
    animation: flagFabricWave 3.6s ease-in-out infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .flag-fabric { animation: none; }
  }
`}</style>

      <div className="pointer-events-none sticky top-0 z-0 h-screen w-full">
        <Suspense fallback={null}>
          <Scene
            progressRef={progressRef}
            reduced={reduce}
            onExplore={() => setShowAll(true)}
          />
        </Suspense>
      </div>

      <div className="relative z-10 -mt-[100vh] pointer-events-none">
        <div className="mx-auto max-w-4xl px-6">
          {/* Heading */}
          <div className="flex min-h-[60vh] flex-col justify-center">
            <p className="mb-4 text-sm uppercase tracking-[5px] text-[#EDDFE0]/70">
              My work
            </p>
            <h2 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Things I&apos;ve{" "}
              <span className="bg-gradient-to-r from-[#EDDFE0] to-[#B7B7B7] bg-clip-text text-transparent">
                built
              </span>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-[#F5F5F7]/60">
              Scroll to fly through the constellation. Plant the flag to open
              the full constellation of every project.
            </p>
          </div>

          {/* Spacers so scroll drives the ship */}
          <div className="h-[160vh]" />
          <div className="h-[160vh]" />
          <div className="h-[120vh]" />

          {/* Landing — flag CTA */}
          <div className="pointer-events-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[#EDDFE0]/60">
              Landing
            </p>
            <h3 className="mt-3 text-3xl font-light tracking-tight md:text-5xl">
              The flag is planted.
            </h3>
            <p className="mt-4 max-w-md text-sm text-[#F5F5F7]/50">
              Tap the flag to open every project in full screen.
            </p>

            {/* Flag CTA */}
            <div className="mt-8">
              <ProjectsFlag onClick={() => setShowAll(true)} />
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showAll && (
          <FullscreenProjects
            onBack={() => setShowAll(false)}
            reduced={reduce}
          />
        )}
      </AnimatePresence>
    </section>
  );
}


export default Projects;
