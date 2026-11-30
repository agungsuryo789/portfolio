export interface Project {
  slug: string;
  title: string;
  year: string;
  role: string;
  stack: string;
  url: string;
  screenshot: string;
  summary: string[];
}

export const projects: Project[] = [
  {
    slug: "isma-psikolog",
    title: "Isma Psikolog Klinis Website",
    year: "2025",
    role: "Full-Stack Engineer",
    stack: "Next.js (Monolith), Supabase",
    url: "https://maula-psychologist.vercel.app/",
    screenshot: "/portfolio/screenshot/isma_psikolog_screenshoot.png",
    summary: [
      "Designed and developed a full-stack professional website for Isma Psikolog Klinis, a clinical psychology practice offering mental health services and consultations. Built using Next.js as a fullstack framework with Supabase as the backend database and authentication provider, creating a unified solution for both client-facing and administrative needs.",
      "Implemented a comprehensive admin dashboard enabling psychologists to manage client profiles, session records, and service offerings independently. Integrated a real-time live chat feature using Supabase's realtime capabilities, allowing clients to initiate consultations and communicate directly with practitioners, enhancing accessibility and engagement for mental health services.",
      "Architected a scalable solution that combines a professional profile presence with operational tools, supporting client onboarding, secure data handling for sensitive health information, and seamless communication channels. The platform balances user-friendly client interactions with practical administrative functionality, providing a complete digital presence for clinical psychology services.",
    ],
  },
  {
    slug: "simba-refinery",
    title: "Simba Refinery Website",
    year: "2025",
    role: "Full-Stack Engineer",
    stack: "Next.js, Payload CMS (Node.js), PostgreSQL",
    url: "https://simbarefinery.com/",
    screenshot: "/portfolio/screenshot/simbarefinery_screenshoot.png",
    summary: [
      "Designed and developed a full-stack corporate website for Simba Refinery, a company operating in the precious metals refining industry, serving both B2B and B2C audiences. Built the frontend using Next.js with a headless CMS architecture, integrating Payload CMS as the backend and PostgreSQL as the primary data store.",
      "Owned the content architecture and data modeling within Payload CMS, defining collections, relationships, and access rules to support structured content such as services, products, news, and company information. Implemented dynamic page rendering strategies to balance SEO, performance, and maintainability, enabling non-technical stakeholders to manage content independently via the CMS.",
      "Ensured a scalable and maintainable application by aligning frontend components with CMS-driven schemas, minimizing duplication and improving long-term extensibility. The solution supports internationalized content, responsive layouts, and production-ready performance suitable for a corporate brand with commercial and informational requirements.",
    ],
  },
  {
    slug: "tribun-community",
    title: "Tribun Community",
    year: "2025",
    role: "Frontend Engineer",
    stack: "Next.js, Zod (form validation), supporting frontend libraries",
    url: "https://komunitas.tribunnews.com/",
    screenshot: "/portfolio/screenshot/tribun_komunitas_screenshoot.png",
    summary: [
      "Worked on the frontend of Tribun Komunitas, a large-scale community publishing and user-generated content platform within the Tribun Network media ecosystem. Built and maintained SEO-optimized, content-heavy pages using Next.js, ensuring performance, consistency, and scalability for a high-traffic media audience.",
      "Contributed to frontend architecture and component design, implementing reusable UI patterns for article submission, listings, and content consumption flows. Applied schema-based form validation with Zod to improve data integrity, user feedback, and maintainability across complex form interactions. Focused on performance optimizations and frontend best practices suitable for a production media platform with frequent content updates.",
    ],
  },
  {
    slug: "tribun-academmy",
    title: "Tribun Academmy",
    year: "2025",
    role: "Frontend Engineer",
    stack: "Next.js, Zod, REST API integration (React Query)",
    url: "https://akademi.tribunnews.com/",
    screenshot: "/portfolio/screenshot/tribun_akademi_screenshoot.png",
    summary: [
      "Worked on the frontend of Tribun Akademi, a Learning Management System (LMS) within the Tribun Network ecosystem, delivering structured digital learning content such as courses and lessons. Built SEO-friendly and scalable interfaces using Next.js, focusing on performance and maintainability for content-heavy educational pages.",
      "Developed reusable UI components for course listings, lesson navigation, and user interaction flows. Integrated frontend logic with backend APIs to handle dynamic data such as enrollments and learning progress. Applied schema-based validation using Zod to ensure consistent form validation and improve reliability across user input flows.",
    ],
  },
];
