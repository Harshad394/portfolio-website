import { ArrowUpRight, FolderGit2 } from "lucide-react";
import Link from "next/link";

import { getProjects } from "@/lib/github";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export async function Projects() {
  const projects = await getProjects();

  return (
    <section id="projects" className="scroll-mt-24 py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            label="Projects"
            title="Selected development work"
            description="Repositories are loaded dynamically from GitHub, with featured placeholders displayed when the API is unavailable."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.045}>
              <article className="group flex h-full min-h-72 flex-col rounded-2xl border border-white/[0.07] bg-[#0c0f14] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/[0.17]">
                <div className="mb-7 flex items-start justify-between">
                  <FolderGit2 className="text-zinc-500" size={21} />
                  <div className="flex items-center gap-3 text-zinc-500">
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      aria-label={`GitHub repository for ${project.name}`}
                      className="transition hover:text-white"
                    >
                      <GitHubIcon className="size-[17px]" />
                    </Link>
                    {project.demoUrl ? (
                      <Link
                        href={project.demoUrl}
                        target="_blank"
                        aria-label={`Live demo for ${project.name}`}
                        className="transition hover:text-white"
                      >
                        <ArrowUpRight size={18} />
                      </Link>
                    ) : null}
                  </div>
                </div>
                <h3 className="text-lg font-medium text-zinc-100">
                  {project.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-zinc-400">
                  {project.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.length > 0
                    ? project.technologies.map((technology) => (
                        <li key={technology} className="text-xs text-zinc-500">
                          {technology}
                        </li>
                      ))
                    : <li className="text-xs text-zinc-500">Repository</li>}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ProjectsSkeleton() {
  return (
    <section id="projects" className="py-24 sm:py-28">
      <Container>
        <div className="h-28 max-w-xl animate-pulse rounded-xl bg-white/[0.04]" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-72 animate-pulse rounded-2xl border border-white/[0.05] bg-white/[0.025]"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
