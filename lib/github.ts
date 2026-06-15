import { profile } from "@/lib/content";

export type Project = {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
};

type GitHubRepository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
};

const fallbackProjects: Project[] = [
  {
    id: 1,
    name: "Full Stack Application",
    description:
      "A MERN application placeholder for a featured project. Connect your GitHub account to populate current repositories.",
    technologies: ["React", "Node.js", "MongoDB"],
    githubUrl: `https://github.com/${profile.githubUsername}`,
  },
  {
    id: 2,
    name: "REST API Service",
    description:
      "An API-focused project placeholder demonstrating authentication, validation, and structured CRUD endpoints.",
    technologies: ["Express.js", "REST API", "PostgreSQL"],
    githubUrl: `https://github.com/${profile.githubUsername}`,
  },
  {
    id: 3,
    name: "Next.js Product UI",
    description:
      "A frontend placeholder highlighting responsive UI architecture, typed components, and modern routing.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: `https://github.com/${profile.githubUsername}`,
  },
];

function formatName(name: string) {
  return name
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function getProjects(): Promise<Project[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=6`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      return fallbackProjects;
    }

    const repositories = (await response.json()) as GitHubRepository[];
    const projects = repositories
      .filter((repository) => !repository.fork && !repository.archived)
      .slice(0, 6)
      .map((repository) => ({
        id: repository.id,
        name: formatName(repository.name),
        description:
          repository.description ??
          "Explore the repository for implementation details and technology choices.",
        technologies: [
          ...(repository.language ? [repository.language] : []),
          ...(repository.topics ?? []).slice(0, 3),
        ],
        githubUrl: repository.html_url,
        demoUrl: repository.homepage || undefined,
      }));

    return projects.length > 0 ? projects : fallbackProjects;
  } catch {
    return fallbackProjects;
  }
}
