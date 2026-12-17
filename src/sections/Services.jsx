
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Palette,
  Layers3,
  Database,
  Gauge,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building modern and interactive frontend applications using React and modern JavaScript technologies.",
    icon: Code2,
    tags: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Responsive Websites",
    description:
      "Creating responsive websites that provide seamless experiences across desktops, tablets and mobile devices.",
    icon: Smartphone,
    tags: ["Responsive UI", "CSS", "Mobile First"],
  },
  {
    number: "03",
    title: "UI Development",
    description:
      "Transforming creative designs into attractive, accessible and user-friendly web interfaces.",
    icon: Palette,
    tags: ["UI Design", "Animations", "Figma"],
  },
  {
    number: "04",
    title: "React Applications",
    description:
      "Developing dynamic single-page applications with reusable components and efficient state management.",
    icon: Layers3,
    tags: ["React", "Vite", "Components"],
  },
  {
    number: "05",
    title: "API Integration",
    description:
      "Integrating REST APIs and connecting frontend applications with backend services and databases.",
    icon: Database,
    tags: ["REST APIs", "Axios", "JSON"],
  },
  {
    number: "06",
    title: "Website Optimization",
    description:
      "Improving website performance, loading experience, responsiveness and overall usability.",
    icon: Gauge,
    tags: ["Performance", "SEO Basics", "UX"],
  },
];

function Services() {
  return (
    <section
      id="services"
      className="relative bg-[#07070c] py-28 px-6 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 right-0
        w-96 h-96 bg-purple-700/10
        blur-[140px] rounded-full" />

      <div className="absolute bottom-10 left-0
        w-80 h-80 bg-blue-700/10
        blur-[130px] rounded-full" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-purple-400 tracking-[5px]
            uppercase text-sm mb-4">
            What I can do
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            My{" "}
            <span className="text-transparent
              bg-clip-text bg-gradient-to-r
              from-purple-400 to-blue-400">
              Services.
            </span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl
            leading-relaxed">
            I build digital experiences by combining
            modern technologies, creative thinking
            and practical development skills.
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group relative rounded-3xl
                  border border-white/10
                  bg-white/[0.03] p-8
                  overflow-hidden
                  hover:border-purple-500/50
                  transition-colors duration-300"
              >

                {/* Hover glow */}
                <div className="absolute -top-20
                  -right-20 w-48 h-48
                  bg-purple-600/10
                  blur-[80px] rounded-full
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-500" />

                <div className="relative z-10">

                  {/* Card top */}
                  <div className="flex items-center
                    justify-between mb-9">

                    <div className="w-14 h-14 rounded-2xl
                      bg-purple-500/10
                      border border-purple-500/20
                      flex items-center justify-center
                      text-purple-400
                      group-hover:bg-purple-600
                      group-hover:text-white
                      transition-all duration-300">

                      <Icon size={27} />
                    </div>

                    <span className="text-gray-600
                      tracking-widest text-sm">
                      {service.number}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl md:text-2xl
                    font-bold mb-4
                    group-hover:text-purple-300
                    transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-400
                    text-sm leading-7 min-h-[105px]">
                    {service.description}
                  </p>

                  {/* Technology tags */}
                  <div className="flex flex-wrap gap-2 mt-7">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-gray-400
                          bg-white/[0.05]
                          border border-white/10
                          rounded-full px-3 py-1.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom decoration */}
                  <div className="flex justify-end mt-8
                    pt-5 border-t border-white/10">

                    <div className="w-10 h-10 rounded-full
                      border border-white/10
                      flex items-center justify-center
                      text-gray-400
                      group-hover:bg-purple-600
                      group-hover:text-white
                      group-hover:border-purple-600
                      transition-all">
                      <ArrowUpRight size={19} />
                    </div>

                  </div>
                </div>
              </motion.div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl
            border border-purple-500/20
            bg-gradient-to-r
            from-purple-900/20 to-blue-900/10
            p-8 md:p-12 text-center"
        >
          <Sparkles
            size={35}
            className="mx-auto text-purple-400 mb-5"
          />

          <h3 className="text-2xl md:text-3xl
            font-bold mb-4">
            Have an idea? Let's build it.
          </h3>

          <p className="text-gray-400 mb-8">
            Let's turn your ideas into meaningful
            digital experiences.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center
              gap-2 rounded-full
              bg-purple-600 px-8 py-3
              font-medium hover:bg-purple-500
              transition"
          >
            Start a Conversation
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Services;
