export const profile = {
  name: "Harshad Waghmare",
  title: "Full Stack Developer | MERN Stack Developer",
  introduction:
    "I build responsive web applications and dependable backend services with React, Next.js, Node.js, and modern data platforms.",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "harshad.dev@example.com",
  githubUsername: (() => {
    const raw = process.env.GITHUB_USERNAME ?? "harshadwaghmare";
    const trimmed = raw.replace(/\/$/, "");
    const parts = trimmed.split("/");
    return parts[parts.length - 1] || "harshadwaghmare";
  })(),
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ??
    "https://www.linkedin.com/in/your-profile",
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Redux",
      "Zustand",
      "HTML",
      "CSS",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
      "API Integration",
    ],
  },
  { category: "Database", items: ["MongoDB", "PostgreSQL"] },
  { category: "Tools", items: ["Git", "GitHub", "Postman", "VS Code"] },
  { category: "Exploring", items: ["Docker", "Prisma"] },
];

export const frontendExperience = [
  "Built reusable React components for consistent product interfaces",
  "Implemented routing, API handling, and responsive UI workflows",
  "Managed application state with Zustand and Redux integrations",
];

export const backendExperience = [
  "Developed REST API endpoints with structured backend routes",
  "Implemented authentication, validation, and error handling",
  "Integrated MongoDB and delivered reliable CRUD operations",
];
