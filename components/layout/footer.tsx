import Link from "next/link";

import { profile } from "@/lib/content";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-8">
      <Container className="flex flex-col gap-5 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Harshad Waghmare. All rights reserved.</p>
        <p className="order-first text-zinc-400 sm:order-none">
          Building dependable products for the web.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href={`https://github.com/${profile.githubUsername}`}
            target="_blank"
            aria-label="GitHub"
            className="transition hover:text-white"
          >
            <GitHubIcon className="size-[18px]" />
          </Link>
          <Link
            href={profile.linkedin}
            target="_blank"
            aria-label="LinkedIn"
            className="transition hover:text-white"
          >
            <LinkedInIcon className="size-[18px]" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
