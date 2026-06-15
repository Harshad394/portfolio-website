import { skills } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-y border-white/[0.06] py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            label="Skills"
            title="Technologies and tools"
            description="A practical stack for building responsive interfaces, secure APIs, and data-driven web applications."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {skills.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.04}>
              <article className="h-full rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition duration-300 hover:border-white/[0.13] hover:bg-white/[0.04]">
                <h3 className="mb-5 text-sm font-medium text-zinc-200">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-xs text-zinc-400"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
