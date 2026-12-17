import { motion } from "framer-motion";
import { Github, Linkedin, ArrowUpRight, Download } from "lucide-react";
import Scene from "../three/Scene";
import GalaxyBackground from "../components/GalaxyBackground";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden
      flex items-center bg-[#050714] text-[#F5F5F7]"
    >
      {/* 🌌 NEW: Galaxy background */}
      <GalaxyBackground />

      {/* Content grid — above galaxy */}
      <div className="relative z-10 w-full max-w-7xl
        mx-auto px-6 md:px-10 lg:px-12
        pt-32 pb-20 grid grid-cols-1
        md:grid-cols-2 items-center gap-8 lg:gap-12">

        {/* Left content */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-[#EDDFE0] tracking-[4px]
            uppercase text-sm mb-6"
          >
            Welcome to my portfolio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight"
          >
            <span className="text-[#85858F]">Hello, I'm</span>

            <span
              className="block text-transparent bg-clip-text bg-gradient-to-r
    from-[#FFFFFF] via-[#E8E8EF] to-[#B7B7C5]
    drop-shadow-[0_0_15px_rgba(255,255,255,0.18)]"
            >
              Shantimol S.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-7 text-[#F5F5F7]/70 text-base
            md:text-lg leading-relaxed max-w-lg"
          >
            Passionate about crafting digital experiences that make a difference. I combine thoughtful design, clean code, and modern technologies to build intuitive, high-performing web applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center gap-5 mt-9"
          >
            <a
              href="#projects"
              className="flex items-center gap-2
              rounded-full bg-[#EDDFE0] text-[#050714]
              px-7 py-3 font-medium
              hover:bg-[#F5F5F7] transition
              shadow-[0_0_24px_rgba(237,223,224,0.25)]
              hover:shadow-[0_0_32px_rgba(237,223,224,0.45)]"
            >
              View Projects
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/Shantimol_S_-_Full_Stack_Developer_Resume.pdf"
              download
              className="flex items-center gap-2
              rounded-full border border-[#F5F5F7]/30
              text-[#F5F5F7]
              px-7 py-3
              hover:bg-[#F5F5F7]/10 hover:border-[#F5F5F7]/60
              transition"
            >
              Resume
              <Download size={18} />
            </a>
          </motion.div>

          <div className="flex items-center gap-6 mt-10">
            <a
              href="https://github.com/ShantyShaji"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-[#F5F5F7]/50 hover:text-[#F5F5F7] transition"
            >
              <Github size={23} />
            </a>

            <a
              href="https://linkedin.com/in/shantimol-s"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-[#F5F5F7]/50 hover:text-[#F5F5F7] transition"
            >
              <Linkedin size={23} />
            </a>
          </div>
        </div>

        {/* Right 3D object */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative h-[450px] md:h-[600px] w-full"
        >
          <Scene />
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2
        -translate-x-1/2 text-[#F5F5F7]/50
        text-xs tracking-[3px] animate-bounce z-10">
        SCROLL TO EXPLORE
      </div>
    </section>
  );
}

export default Hero;