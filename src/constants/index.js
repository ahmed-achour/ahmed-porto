// index.js
export const servicesData = [
  {
    title: "FullStack Development",
    description:
      "Your business deserves a fast, secure, and future-proof digital foundation. I develop custom web apps with clean architecture, optimized databases, and seamless integrations—ensuring reliability at every layer.",
    items: [
      {
        title: "Backend Engineering",
        description: "(REST/GraphQL APIs, Microservices, Auth Systems)",
      },
      {
        title: "Frontend Excellence",
        description: "(React, Vue, TypeScript, Interactive UI/UX)",
      },
      {
        title: "Database Design",
        description: "(SQL/NoSQL Optimization, Scalable Structures)",
      },
    ],
  },
  {
    title: "DevOps & Cloud Solutions",
    description:
      "Deploying software shouldn't be a gamble. I automate infrastructure, enforce security, and leverage cloud platforms (AWS/Azure) to keep your app running smoothly—24/7, at any scale.",
    items: [
      {
        title: "CI/CD Pipelines",
        description: "(GitHub Actions, Docker, Kubernetes)",
      },
      {
        title: "Server Management ",
        description: "(Linux, Nginx, Load Balancing)",
      },
      {
        title: "Performance Tuning",
        description: "(Caching, Compression, Lighthouse 90+ Scores)",
      },
    ],
  },
  {
    title: "Security & Optimization",
    description:
      "Slow or hacked apps destroy trust. I harden security (XSS/SQLI protection, OAuth) and optimize bottlenecks so your app stays fast, safe, and scalable as you grow.",
    items: [
      {
        title: "Code Audits",
        description: "(Refactoring, Tech Debt Cleanup)",
      },
      {
        title: "Pen Testing",
        description: "(Vulnerability Assessments)",
      },
      {
        title: "SEO Tech Stack",
        description: "(SSR, Metadata, Structured Data)",
      },
    ],
  },
  {
    title: "Web & Mobile Apps",
    description:
      "A clunky interface can sink even the best ideas. I craft responsive, pixel perfect web and mobile apps (React Native/Flutter) that users love—bridging design and functionality seamlessly.",
    items: [
      {
        title: "Cross-Platform Apps",
        description: "(Single codebase for iOS/Android/Web)",
      },
      {
        title: "PWAs",
        description: "(Offline mode, Push Notifications)",
      },
      {
        title: "E-Commerce",
        description: "(Checkout flows, Payment Gateways, Inventory APIs)",
      },
    ],
  },
];
export const projects = [
  {
    id: 1,
    name: "Manga Reader App",
    description:
      "A modern manga reading platform with bookmarking, offline reading, and personalized recommendations.",
    href: "",
    image: `${import.meta.env.BASE_URL}/assets/projects/manga-app.jpg`,
    bgImage: `${import.meta.env.BASE_URL}/assets/backgrounds/blanket.jpg`,
    frameworks: [
      { id: 1, name: "Flutter" },
      { id: 2, name: "Firebase" },
      { id: 3, name: "REST API" },
      { id: 4, name: "GetX" },
    ],
  },
  {
    id: 2,
    name: "Vesta Real Estate Platform",
    description:
      "A real estate platform for listing, searching, and managing properties with AI-based recommendations and price estimation.",
    href: "",
    image: `${import.meta.env.BASE_URL}/assets/projects/real-estate.jpg`,
    bgImage:`${import.meta.env.BASE_URL}/assets/backgrounds/curtains.jpg`,
    frameworks: [
      { id: 1, name: "Angular" },
      { id: 2, name: "Java" },
      { id: 3, name: "MySQL" },
      { id: 4, name: "JWT Auth" },
    ],
  },
  {
    id: 3,
    name: "Cowzy – Smart Cattle Breeding App",
    description:
      "An agricultural app to monitor cattle health, breeding cycles, and farm productivity using smart data tracking.",
    href: "",
    image: `${import.meta.env.BASE_URL}/assets/projects/cowzy.jpg`,
    bgImage: `${import.meta.env.BASE_URL}/assets/backgrounds/map.jpg`,
    frameworks: [
      { id: 1, name: "Flutter" },
      { id: 2, name: "Node.js" },
      { id: 3, name: "MongoDB" },
      { id: 4, name: "IoT Integration" },
    ],
  },
  {
    id: 4,
    name: "Idwey – Events & Hotel Reservation",
    description:
      "A platform for booking hotels and reserving events with real-time availability, reviews, and secure payments.",
    href: "",
    image: `${import.meta.env.BASE_URL}/assets/projects/events-hotels.jpg`,
    bgImage: `${import.meta.env.BASE_URL}/assets/backgrounds/poster.jpg`,
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Next.js" },
      { id: 3, name: "Stripe API" },
      { id: 4, name: "Tailwind CSS" },
    ],
  },
  {
    id: 5,
    name: "Tenaseb – Women's Health Platform",
    description:
      "A secure platform connecting women with certified doctors for consultation, guidance, and health education.",
    href: "",
    image: `${import.meta.env.BASE_URL}/assets/projects/women-health.jpg`,
    bgImage: `${import.meta.env.BASE_URL}/assets/backgrounds/table.jpg`,
    frameworks: [
      { id: 1, name: "Vue.js" },
      { id: 2, name: "Laravel" },
      { id: 3, name: "MySQL" },
      { id: 4, name: "WebRTC" },
    ],
  },
  {
    id: 6,
    name: "Ujana – Wellness E-commerce",
    description:
      "An e-commerce platform offering wellness and personal care products with a focus on privacy, education, and secure delivery.",
    href: "",
    image: `${import.meta.env.BASE_URL}/assets/projects/ujana.jpg`,
    bgImage: `${import.meta.env.BASE_URL}/assets/backgrounds/curtains.jpg`,
    frameworks: [
      { id: 1, name: "Svelte" },
      { id: 2, name: "Node.js" },
      { id: 3, name: "MongoDB" },
      { id: 4, name: "Chakra UI" },
    ],
  },
];
export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/" },
  {
    name: "Youtube",
    href: "https://www.youtube.com/",
  },
  { name: "LinkedIn", href: "https://www.linkedin.com/" },
  { name: "GitHub", href: "https://github.com/" },
];
