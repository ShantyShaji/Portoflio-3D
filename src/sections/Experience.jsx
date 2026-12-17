import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Check,
  Layers3,
  Smartphone,
  Briefcase,
  Sparkles,
  MapPin,
  GraduationCap,
  Calendar,
} from "lucide-react";

/* ────────────────────────────────────────────────────────────
   WORK EXPERIENCE
   ──────────────────────────────────────────────────────────── */
const roles = [
  {
    id: "crimson",
    company: "Crimson Hack Pvt Ltd",
    role: "Frontend Developer",
    period: "Oct 2025 – Oct 2026",
    duration: "1 year",
    location: "Kerala, India",
    summary:
      "Build reusable, responsive React components and deliver pixel-accurate interfaces and reliable API integrations alongside designers and backend engineers.",
    highlights: [
      "Build reusable, responsive React components for production interfaces",
      "Deliver pixel-accurate interfaces from design specs",
      "Integrate REST APIs reliably with backend teams",
      "Collaborate with designers and backend engineers on feature delivery",
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs", "Git"],
    dot: "bg-[#EDDFE0]",
    badge: "text-[#EDDFE0] border-[#EDDFE0]/30 bg-[#EDDFE0]/5",
  },
  {
    id: "neurocode",
    company: "Neurocode International Pvt Ltd",
    role: "Junior Frontend Developer",
    period: "May 2024 – May 2025",
    duration: "1 year",
    location: "Kerala, India",
    summary:
      "Built responsive React.js, Next.js, and Redux applications from UI/UX designs; integrated REST APIs with backend teams and used Git for version control.",
    highlights: [
      "Built responsive React.js, Next.js, and Redux applications from UI/UX designs",
      "Integrated REST APIs with backend teams",
      "Used Git for version control across team workflows",
      "Delivered pixel-accurate interfaces for client-facing applications",
    ],
    technologies: ["React.js", "Next.js", "Redux", "JavaScript", "REST APIs", "Git"],
    dot: "bg-[#B7B7B7]",
    badge: "text-[#B7B7B7] border-[#B7B7B7]/30 bg-[#B7B7B7]/5",
  },
];

/* ────────────────────────────────────────────────────────────
   EDUCATION
   ──────────────────────────────────────────────────────────── */
const education = [
  {
    id: "btech",
    degree: "B.Tech, Computer Science and Engineering",
    institution: "College of Engineering and Management, Punnapra",
    period: "Nov 2020 – Jul 2023",
    grade: "CGPA: 7.08",
    dot: "bg-[#EDDFE0]",
  },
  {
    id: "diploma",
    degree: "Diploma, Computer Engineering",
    institution: "Govt. Polytechnic College, Cherthala",
    period: "Aug 2017 – Apr 2019",
    grade: "CGPA: 8.3",
    dot: "bg-[#B7B7B7]",
  },
];

/* ────────────────────────────────────────────────────────────
   PERSONAL PROJECTS
   ──────────────────────────────────────────────────────────── */
const personalProjects = [
  {
    name: "AI Boutique",
    note: "Full-stack ecommerce platform with an AI fashion design assistant",
    icon: Layers3,
  },
  {
    name: "ScrapGo",
    note: "Mobile app for booking scrap pickups from recyclers",
    icon: Smartphone,
  },
];

/* ────────────────────────────────────────────────────────────
   SECTION
   ──────────────────────────────────────────────────────────── */
function Experience() {
  const reduce = useReducedMotion();
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 40%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#050714] px-6 py-28 text-[#F5F5F7]"
    >
      {/* Galaxy glows */}
      <div className="absolute top-32 left-1/4 w-[500px] h-[500px]
        bg-[#EDDFE0]/5 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[500px] h-[500px]
        bg-[#3B3B5E]/25 blur-[160px] rounded-full pointer-events-none" />

      {/* Starfield */}
      <div
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(245,245,247,0.4) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative mx-auto max-w-5xl">

        {/* ── Heading ── */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 max-w-2xl"
        >
          <p className="text-[#EDDFE0]/70 tracking-[5px] text-sm uppercase mb-4">
            My journey
          </p>
          <h2 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Where I&apos;ve{" "}
            <span className="bg-gradient-to-r from-[#EDDFE0] to-[#B7B7B7] bg-clip-text text-transparent">
              worked
            </span>
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-[#F5F5F7]/60">
            Two roles, one craft. Scroll through the timeline to see what I
            built, and where I studied.
          </p>
        </motion.div>

        {/* ── Vertical timeline ── */}
        <div ref={timelineRef} className="relative">
          {/* Static track line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px
            bg-[#F5F5F7]/10 md:-translate-x-1/2" />

          {/* Animated fill line */}
          <motion.div
            style={{ height: reduce ? "100%" : lineHeight }}
            className="absolute left-6 md:left-1/2 top-0 w-px
            bg-gradient-to-b from-[#EDDFE0] via-[#B7B7B7] to-[#3B3B5E]
            md:-translate-x-1/2 z-10"
          />

          {/* Timeline entries */}
          <div className="space-y-20">
            {roles.map((role, i) => (
              <TimelineEntry
                key={role.id}
                role={role}
                index={i}
                reduce={reduce}
              />
            ))}
          </div>
        </div>

        {/* ── Education ── */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold text-[#F5F5F7]/90">
            <GraduationCap size={20} className="text-[#EDDFE0]" />
            Education
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl
                border border-[#F5F5F7]/10
                bg-gradient-to-b from-[#0d1126]/70 to-[#050714]/70
                backdrop-blur-xl p-6
                hover:border-[#EDDFE0]/30
                hover:shadow-[0_0_30px_rgba(237,223,224,0.06)]
                transition-all"
              >
                {/* corner glow */}
                <div className="absolute -top-16 -right-16 w-40 h-40
                  bg-[#EDDFE0]/5 blur-[50px] rounded-full
                  group-hover:bg-[#EDDFE0]/10 transition-colors" />

                {/* corner star */}
                <div className="absolute top-4 right-4 w-1 h-1 rounded-full
                  bg-[#F5F5F7] shadow-[0_0_8px_#F5F5F7] animate-pulse" />

                <div className="relative">
                  <div className="flex items-center gap-2 text-sm text-[#F5F5F7]/50">
                    <span className={`h-2 w-2 rounded-full ${edu.dot}`} />
                    {edu.institution}
                  </div>

                  <h4 className="mt-3 text-lg font-semibold tracking-tight text-[#F5F5F7] md:text-xl">
                    {edu.degree}
                  </h4>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#F5F5F7]/50">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#EDDFE0]/20 bg-[#EDDFE0]/[0.04] px-2 py-0.5 text-[#EDDFE0]/90">
                      {edu.grade}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Personal projects ── */}
        {/* <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <h3 className="mb-5 flex items-center gap-2 text-xl font-semibold text-[#F5F5F7]/90">
            <Briefcase size={20} className="text-[#EDDFE0]" />
            Outside of work
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {personalProjects.map(({ name, note, icon: Icon }, i) => (
              <motion.div
                key={name}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group flex items-center gap-4 rounded-2xl
                border border-[#F5F5F7]/10
                bg-gradient-to-b from-[#0d1126]/60 to-[#050714]/60
                backdrop-blur-xl p-5
                hover:border-[#EDDFE0]/30
                hover:shadow-[0_0_30px_rgba(237,223,224,0.06)]
                transition-all"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center
                  rounded-xl bg-[#EDDFE0]/10 border border-[#EDDFE0]/15
                  text-[#EDDFE0]
                  group-hover:bg-[#EDDFE0]/20 transition-colors">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="font-semibold text-[#F5F5F7]">{name}</p>
                  <p className="text-sm text-[#F5F5F7]/50">{note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div> */}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   TIMELINE ENTRY — one role card, alternating side
   ──────────────────────────────────────────────────────────── */
function TimelineEntry({ role, index, reduce }) {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative grid md:grid-cols-2 gap-8 md:gap-0">

      {/* Timeline dot */}
      <div className="absolute left-6 md:left-1/2 top-8 md:top-12
        -translate-x-1/2 z-20">
        <motion.div
          initial={reduce ? false : { scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, type: "spring", stiffness: 260 }}
          className="relative flex h-4 w-4 items-center justify-center"
        >
          <motion.span
            animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className={`absolute inset-0 rounded-full ${role.dot} opacity-30`}
          />
          <span className={`relative h-3 w-3 rounded-full ${role.dot}
            shadow-[0_0_12px_rgba(237,223,224,0.5)]`} />
        </motion.div>
      </div>

      {/* Period label (opposite side on desktop) */}
      <div className={`hidden md:flex ${isLeft ? "order-2 justify-start pl-12" : "order-1 justify-end pr-12"}
        items-start pt-12`}>
        <motion.div
          initial={reduce ? false : { opacity: 0, x: isLeft ? 30 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-right max-w-xs"
        >
          <p className="text-3xl md:text-4xl font-bold text-[#F5F5F7]/90
            bg-gradient-to-r from-[#EDDFE0] to-[#B7B7B7] bg-clip-text text-transparent">
            {role.period}
          </p>
          <p className="mt-1 text-sm text-[#F5F5F7]/40">{role.duration}</p>
        </motion.div>
      </div>

      {/* Main card */}
      <div className={`${isLeft ? "order-1 md:pr-12" : "order-2 md:pl-12"} pl-16 md:pl-0`}>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative rounded-[2rem] border border-[#F5F5F7]/10
          bg-gradient-to-b from-[#0d1126]/80 to-[#050714]/80
          backdrop-blur-xl p-6 md:p-8
          hover:border-[#EDDFE0]/20 transition-colors
          overflow-hidden group"
        >
          {/* Corner glow */}
          <div className="absolute -top-20 -right-20 w-48 h-48
            bg-[#EDDFE0]/5 blur-[60px] rounded-full
            group-hover:bg-[#EDDFE0]/10 transition-colors" />

          {/* Corner star */}
          <div className="absolute top-4 right-4 w-1 h-1 rounded-full
            bg-[#F5F5F7] shadow-[0_0_8px_#F5F5F7] animate-pulse" />

          {/* Mobile period badge */}
          <div className="md:hidden mb-4 flex items-center gap-2">
            <span className={`inline-flex items-center gap-2 rounded-full
              border px-3 py-1 text-xs font-semibold ${role.badge}`}>
              {role.period}
            </span>
          </div>

          {/* Company + role */}
          <div className="flex items-center gap-2 text-sm text-[#F5F5F7]/50">
            <span className={`h-2 w-2 rounded-full ${role.dot}`} />
            {role.company}
          </div>

          <h3 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight">
            {role.role}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#F5F5F7]/40">
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} />
              {role.location}
            </span>
            <span className="hidden md:inline">·</span>
            <span className="hidden md:inline">{role.duration}</span>
          </div>

          <p className="mt-5 leading-7 text-[#F5F5F7]/60 text-sm">
            {role.summary}
          </p>

          {/* Highlights */}
          <div className="mt-6">
            <h4 className="flex items-center gap-2 text-xs font-medium
              text-[#F5F5F7]/70 uppercase tracking-wider">
              <Sparkles size={12} className="text-[#EDDFE0]" />
              What I did
            </h4>
            <ul className="mt-3 space-y-2.5">
              {role.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={reduce ? false : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.3 }}
                  className="flex gap-3 text-sm text-[#F5F5F7]/70"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center
                    rounded-full bg-[#EDDFE0]/10 text-[#EDDFE0]">
                    <Check size={10} />
                  </span>
                  <span className="leading-6">{h}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {role.technologies.map((t) => (
              <li
                key={t}
                className="rounded-md border border-[#F5F5F7]/10 bg-[#F5F5F7]/[0.05]
                px-2 py-0.5 text-[11px] text-[#F5F5F7]/60
                hover:border-[#EDDFE0]/30 hover:text-[#F5F5F7] transition-colors"
              >
                {t}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

export default Experience;