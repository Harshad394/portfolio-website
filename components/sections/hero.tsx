import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { profile } from "@/lib/content";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-24"
    >
      <Image
        src="/hero-background.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center opacity-50"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_25%,transparent_0%,#080a0e_58%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#080a0e]/30 via-[#080a0e]/65 to-[#080a0e]" />
      <Container>
        <Reveal className="max-w-3xl">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-400">
            <span className="size-2 rounded-full bg-zinc-300" />
            Available for full-stack opportunities
          </div>
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">
            {profile.name}
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.13] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Full Stack Developer
            <span className="block text-zinc-400">MERN Stack Developer</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
            {profile.introduction}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="#projects" className={buttonStyles()}>
              View Projects
              <ArrowRight size={16} />
            </Link>
            <a href="/Harshad_Waghmare_Resume.pdf" download className={buttonStyles("secondary")}>
              <Download size={16} />
              Download CV
            </a>
            <div className="ml-0 flex items-center gap-3 sm:ml-3">
              <Link
                href={`https://github.com/${profile.githubUsername}`}
                target="_blank"
                aria-label="View GitHub profile"
                className={buttonStyles("icon")}
              >
                <GitHubIcon className="size-[18px]" />
              </Link>
              <Link
                href={profile.linkedin}
                target="_blank"
                aria-label="View LinkedIn profile"
                className={buttonStyles("icon")}
              >
                <LinkedInIcon className="size-[18px]" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
