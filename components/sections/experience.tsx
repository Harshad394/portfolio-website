import { BriefcaseBusiness, Check } from "lucide-react";

import { backendExperience, frontendExperience } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

function ResponsibilityGroup({
  title,
  responsibilities,
}: {
  title: string;
  responsibilities: string[];
}) {
  return (
    <div>
      <h4 className="mb-4 text-sm font-medium text-zinc-200">{title}</h4>
      <ul className="space-y-3">
        {responsibilities.map((responsibility) => (
          <li key={responsibility} className="flex gap-3 text-sm leading-6 text-zinc-400">
            <Check className="mt-1 shrink-0 text-zinc-500" size={14} />
            {responsibility}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-y border-white/[0.06] py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading label="Experience" title="Practical product development" />
        </Reveal>
        <Reveal delay={0.08}>
          <article className="mt-12 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 sm:p-8">
            <div className="flex flex-col gap-6 border-b border-white/[0.07] pb-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300">
                  <BriefcaseBusiness size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">
                    React & Node.js Developer
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Early-stage startup collaboration
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-white/[0.08] px-3 py-1.5 text-xs text-zinc-500">
                Professional Experience
              </span>
            </div>
            <p className="mt-8 max-w-3xl text-sm leading-7 text-zinc-400">
              Contributed to a friend&apos;s startup as a React and Node.js
              developer, supporting application development across responsive
              frontend features and maintainable backend services.
            </p>
            <div className="mt-9 grid gap-9 md:grid-cols-2">
              <ResponsibilityGroup
                title="Frontend Development"
                responsibilities={frontendExperience}
              />
              <ResponsibilityGroup
                title="Backend Development"
                responsibilities={backendExperience}
              />
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}
