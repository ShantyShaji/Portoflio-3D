const allProjects = [
  {
    id: 1,
    title: "Kerala Mining Department",
    category: "Full Stack",
    description:
      "An ongoing government project digitizing mining-related management workflows, including quarry management, crusher registration, document handling, and permit processes.",
    technologies: ["React.js", "Vite", "JavaScript", "Tailwind CSS", "DaisyUI", "Axios", "PostgreSQL", "Docker", "custom hooks", "context API"],
    github: "",
    demo: "",
  },
  {
    id: 2,
    title: "ScrapGo",
    category: "Full Stack",
    description:
      "A mobile application designed to simplify scrap collection and management, connecting users with a convenient platform to manage scrap-related services.",
    technologies: ["React Native", "Expo", "JavaScript", "Node.js", "Express.js", "Prisma ORM"],
    github: "",
    demo: "",
  },
  {
    id: 3,
    title: "Boutique",
    category: "Full Stack",
    description:
      "A full-stack web application focused on delivering a smooth and intuitive shopping experience, with frontend interfaces, API integration, and data handling.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "Node.js", "Express.js", "Prisma ORM", "Google Gemini API", "Cloudflare Workers AI"],
    github: "",
    demo: "",
  },
  {
    id: 4,
    title: "Aveta Rukma",
    category: "Full Stack",
    description:
      "A consultation platform connecting doctors and patients through real-time communication, video consultations, and live chat functionality.",
    technologies: ["React.js", "JavaScript", "WebSocket", "VideoSDK", "REST APIs", "Context API", "redux Toolkit"],
    github: "",
    demo: "",
  },
  {
    id: 5,
    title: "Psychologist Booking",
    category: "Full Stack",
    description:
      "An online appointment booking platform with role-based dashboards for psychologists and clients, supporting appointment management and user interactions.",
    technologies: ["React.js", "JavaScript", "Supabase", "Tailwind CSS", "REST APIs", "Context API"],
    github: "",
    demo: "",
  },
  {
    id: 6,
    title: "MyPCDS",
    category: "Full Stack",
    description:
      "A digital platform for a care home supporting elderly people, patients, and differently-abled individuals, featuring service information and directory-based navigation.",
    technologies: ["JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    github: "",
    demo: "",
  },
  {
    id: 7,
    title: "Sukhino Healthcare",
    category: "Websites",
    description:
      "A modern wellness and nutrition application showcase featuring scroll-driven storytelling, layered visual effects, and engaging animations.",
    technologies: ["Next.js", "JavaScript", "GSAP", "Framer Motion", "CSS"],
    github: "",
    demo: "",
  },
  {
    id: 8,
    title: "CureandSave",
    category: "Websites",
    description:
      "A modern website showcasing a wellness and nutrition application, with engaging layouts, animated sections, and responsive design.",
    technologies: ["Next.js", "JavaScript", "GSAP", "Framer Motion"],
    github: "",
    demo: "",
  },
  {
    id: 9,
    title: "Nursing Matrimony",
    category: "Mobile Apps",
    description:
      "A matchmaking platform designed for nursing professionals, featuring profile management, matching requests, real-time chat, and audio communication.",
    technologies: ["React.js", "JavaScript", "Firebase", "WebSocket", "Tailwind CSS", "Context API"],
    github: "",
    demo: "",
  },
  {
    id: 10,
    title: "Global Conclaves",
    category: "Websites",
    description:
      "A conference-focused website developed collaboratively, presenting event information, brand identity, and essential conference details through a responsive interface.",
    technologies: ["HTML", "JavaScript", "CSS", "GSAP"],
    github: "",
    demo: "",
  },
  {
    id: 11,
    title: "Aanad Studio",
    category: "Websites",
    description:
      "A minimalist three-page editorial website for an architect, featuring a clean visual identity, project showcase, and contact section.",
    technologies: ["HTML", "JavaScript", "CSS"],
    github: "",
    demo: "",
  },
  {
    id: 12,
    title: "Event Management System",
    category: "Websites",
    description:
      "An internal event management application designed to organize events, assign responsibilities, and track activities through a centralized workflow.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs", "Yup Validation", "Redux Toolkit"],
    github: "",
    demo: "",
  },
  {
    id: 13,
    title: "Sunrise",
    category: "Websites",
    description:
      "An internal construction quotation management system supporting itemized quotations, revision management, and PDF generation.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs", "Yup Validation", "Redux Toolkit", "context API"],
    github: "",
    demo: "",
  },
  {
    id: 14,
    title: "Aytech",
    category: "Websites",
    description:
      "A multi-page educational website featuring course discovery, institutional information, and enquiry functionality.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "Framer Motion"],
    github: "",
    demo: "",
  },
  {
    id: 15,
    title: "Naarc",
    category: "Websites",
    description:
      "A clean, performance-focused institutional website designed to present educational information and improve online visibility through SEO-friendly pages.",
    technologies: ["Next.js", "JavaScript", "CSS", "Framer Motion", "GSAP"],
    github: "",
    demo: "",
  },
  {
    id: 16,
    title: "Arifa General Trading",
    category: "Websites",
    description:
      "A professional corporate website presenting company information, business services, and brand identity through a responsive single-page experience.",
    technologies: ["Next.js", "JavaScript", "CSS", "Framer Motion", "GSAP"],
    github: "",
    demo: "",
  },
  {
    id: 17,
    title: "Wedding Sites",
    category: "Websites",
    description:
      "A collection of custom-designed wedding websites featuring elegant invitations, event schedules, wedding timelines, and RSVP functionality.",
    technologies: ["Next.js", "JavaScript", "Tailwind CSS", "Responsive Design", "Framer Motion", "GSAP"],
    github: "",
    demo: "",
  },
];

const FEATURED = allProjects.slice(0, 4);

export { allProjects, FEATURED };
