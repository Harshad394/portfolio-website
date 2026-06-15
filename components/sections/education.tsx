import { GraduationCap } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-24 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
        <Reveal>
          <SectionHeading label="Education" title="Academic background" />
        </Reveal>
        <Reveal delay={0.08}>
          <article className="relative rounded-2xl border border-white/[0.07] bg-white/[0.02] p-7">
            <div className="absolute bottom-7 left-[2.96rem] top-20 w-px bg-white/[0.08]" />
            <div className="flex gap-5">
              <div className="z-10 grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-[#0d1015] text-zinc-300">
                <GraduationCap size={21} />
              </div>
              <div className="pb-6">
                <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                  Degree
                </p>
                <h3 className="mt-3 text-lg font-medium text-white">
                  Bachelor of Engineering (BE)
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  SMT. Indira Gandhi College of Engineering
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}
