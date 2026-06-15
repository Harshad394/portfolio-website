import { ArrowRight, FileText } from "lucide-react";

import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function Resume() {
  return (
    <section className="pb-24 sm:pb-28">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 rounded-2xl border border-white/[0.08] bg-gradient-to-r from-white/[0.045] to-transparent p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex gap-5">
              <div className="grid size-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300">
                <FileText size={22} />
              </div>
              <div>
                <h2 className="text-xl font-medium text-white">Resume / CV</h2>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  A concise overview of my skills, experience, and education.
                </p>
              </div>
            </div>
            <a
              href="/Harshad_Waghmare_Resume.pdf"
              download
              className={buttonStyles("secondary")}
            >
              Download Resume
              <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
