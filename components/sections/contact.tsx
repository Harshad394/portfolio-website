import { Mail, Send } from "lucide-react";
import Link from "next/link";

import { profile } from "@/lib/content";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const contactLinks = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "GitHub",
    value: `github.com/${profile.githubUsername}`,
    href: `https://github.com/${profile.githubUsername}`,
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: profile.linkedin,
    icon: LinkedInIcon,
  },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            label="Contact"
            title="Let&apos;s discuss an opportunity."
            description="I am interested in full-stack roles where I can contribute to thoughtful product development and continue building robust systems."
          />
          <div className="mt-9 space-y-3">
            {contactLinks.map(({ label, value, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noreferrer"}
                className="flex items-center gap-4 rounded-xl border border-transparent p-3 text-zinc-400 transition hover:border-white/[0.07] hover:bg-white/[0.025] hover:text-zinc-200"
              >
                <Icon size={18} />
                <span>
                  <span className="block text-xs text-zinc-500">{label}</span>
                  <span className="text-sm">{value}</span>
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <form className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm text-zinc-400">
                Name
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className="mt-2.5 w-full rounded-lg border border-white/[0.09] bg-white/[0.025] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/25"
                />
              </label>
              <label className="text-sm text-zinc-400">
                Email
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  className="mt-2.5 w-full rounded-lg border border-white/[0.09] bg-white/[0.025] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/25"
                />
              </label>
            </div>
            <label className="mt-5 block text-sm text-zinc-400">
              Message
              <textarea
                name="message"
                rows={5}
                placeholder="Tell me about your project or role..."
                className="mt-2.5 w-full resize-none rounded-lg border border-white/[0.09] bg-white/[0.025] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/25"
              />
            </label>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="button" className={buttonStyles()}>
                Send Message
                <Send size={15} />
              </button>
              <p className="text-xs text-zinc-500">
                Contact form UI - connect an email service before launch.
              </p>
            </div>
          </form>
        </Reveal>
      </Container>
    </section>
  );
}
