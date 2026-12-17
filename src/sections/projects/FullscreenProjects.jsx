import { motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { allProjects } from './projectsData';

function FullscreenProjects({ onBack, reduced }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#02030a] text-[#F5F5F7]"
    >
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.9) 1px, transparent 1px), radial-gradient(circle at 70% 60%, rgba(237,223,224,0.7) 1px, transparent 1px), radial-gradient(circle at 40% 80%, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "220px 220px, 300px 300px, 400px 400px",
          backgroundPosition: "0 0, 40px 60px, 130px 270px",
        }}
      />
      <div className="pointer-events-none fixed -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#3B3B5E]/30 blur-[160px]" />
      <div className="pointer-events-none fixed -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#EDDFE0]/10 blur-[160px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#EDDFE0]/70">
              All projects
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-6xl">
              The full{" "}
              <span className="bg-gradient-to-r from-[#EDDFE0] to-[#B7B7B7] bg-clip-text text-transparent">
                constellation
              </span>
            </h2>
          </div>
          <button
            onClick={onBack}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F5F7]/20 text-[#F5F5F7]/70 transition-colors hover:border-[#EDDFE0]/50 hover:text-[#EDDFE0]"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allProjects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={reduced ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-[#F5F5F7]/10 bg-gradient-to-b from-[#0d1126]/80 to-[#050714]/80 p-6 backdrop-blur-xl transition-all hover:border-[#EDDFE0]/30 hover:shadow-[0_0_40px_rgba(237,223,224,0.1)]"
            >
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#EDDFE0]/5 blur-[50px] transition-colors group-hover:bg-[#EDDFE0]/10" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-[#F5F5F7]/10 bg-[#F5F5F7]/[0.05] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#F5F5F7]/60">
                    {p.category}
                  </span>
                  <span className="text-xs tabular-nums text-[#F5F5F7]/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#F5F5F7]/60">
                  {p.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.technologies.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-[#F5F5F7]/10 bg-[#F5F5F7]/[0.05] px-2 py-0.5 text-[10px] text-[#F5F5F7]/70"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center gap-4 border-t border-[#F5F5F7]/10 pt-4">
                  {p.github ? (
                    <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs text-[#F5F5F7]/80 transition-colors hover:text-[#EDDFE0]">
                      <Github size={14} /> Source
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#F5F5F7]/40">
                      <Github size={14} /> Source soon
                    </span>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs text-[#F5F5F7]/80 transition-colors hover:text-[#EDDFE0]">
                      Demo <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.button
        onClick={onBack}
        initial={reduced ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 200, damping: 18 }}
        whileHover={reduced ? {} : { scale: 1.08 }}
        whileTap={reduced ? {} : { scale: 0.95 }}
        className="fixed bottom-8 left-8 z-10 flex items-center gap-3 rounded-full border border-[#EDDFE0]/30 bg-[#0d1126]/70 px-4 py-3 backdrop-blur-xl transition-colors hover:border-[#EDDFE0]/60 hover:bg-[#0d1126]"
        aria-label="Back to landing page"
      >
        <span className="relative flex h-8 w-8 items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[#EDDFE0] via-[#B7B7B7] to-[#3B3B5E] shadow-[0_0_20px_rgba(237,223,224,0.5)]" />
          <span className="absolute inset-1 rounded-full border border-[#F5F5F7]/30" />
        </span>
        <span className="text-xs uppercase tracking-wider text-[#F5F5F7]/80">
          Back to ship
        </span>
      </motion.button>
    </motion.div>
  );
}

export default FullscreenProjects;
