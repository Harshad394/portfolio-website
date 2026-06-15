import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            label="About"
            title="Focused on complete, reliable web products."
          />
        </Reveal>
        <Reveal delay={0.08} className="space-y-5 text-base leading-8 text-zinc-400">
          <p>
            I am a full-stack developer with a strong interest in backend
            engineering and in building polished user experiences from
            frontend to database.
          </p>
          <p>
            My current focus is learning to design scalable applications and
            well-structured APIs that are maintainable, secure, and practical
            for real product requirements.
          </p>
          <p>
            I work with React, Next.js, Node.js, MongoDB, and PostgreSQL, and
            continuously strengthen my approach to application architecture,
            state management, and API development.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
