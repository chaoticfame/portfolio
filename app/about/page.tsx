import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Terminal } from "lucide-react";
import { about, profile, socialLinks } from "@/lib/data";
import { HalftonePortrait } from "@/components/HalftonePortrait";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: `About — ${profile.name}`,
  description: about.paragraphs[0],
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-vignette" />

      {/* Top bar */}
      <header className="relative z-10 mx-auto flex h-16 max-w-layout items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-content"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          back
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-sm text-content"
          >
            <Terminal className="h-4 w-4 text-muted" />
            <span className="text-faint">~/</span>
            <span className="font-medium">{profile.handle}</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <section className="relative z-10 mx-auto flex max-w-layout flex-col px-5 pb-24 pt-16 sm:px-8 md:pt-24">
        <Reveal className="mb-12 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-faint">
          <span className="text-muted">00</span>
          <span className="h-px w-8 bg-hairline-strong" />
          <span>About</span>
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[auto_1fr] md:gap-16">
          {/* Portrait */}
          <Reveal className="flex justify-center md:justify-start">
            <HalftonePortrait
              src={about.portrait}
              alt={about.displayName}
              initials={about.initials}
            />
          </Reveal>

          {/* Bio */}
          <Reveal delay={0.1} className="flex flex-col">
            <h1 className="font-mono text-5xl font-bold tracking-tight text-content sm:text-6xl">
              {about.displayName}
            </h1>
            <p className="mt-3 font-mono text-sm uppercase tracking-[0.2em] text-faint">
              {profile.role}
            </p>

            <div className="mt-8 flex max-w-xl flex-col gap-5 text-lg leading-relaxed text-muted">
              {about.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Inline link row — github ↗  linkedin ↗  email */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-sm text-faint">
              {socialLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="group inline-flex items-center gap-1 lowercase transition-colors hover:text-content"
                >
                  {label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-muted" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Experience & Leadership */}
        <div className="mt-20 border-t border-hairline/70 pt-14">
          <Reveal className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-faint">
            <span className="text-muted">01</span>
            <span className="h-px w-8 bg-hairline-strong" />
            <span>Experience &amp; Leadership</span>
          </Reveal>

          <div className="flex flex-col gap-6">
            {about.experience.map((entry, idx) => (
              <Reveal key={entry.org} delay={idx * 0.06}>
                <div className="rounded-xl border border-hairline bg-panel/20 p-6 md:p-8">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <h2 className="text-lg font-semibold tracking-tight text-content">
                        {entry.role}
                      </h2>
                      <p className="mt-1 font-mono text-xs text-muted">
                        {entry.org} · {entry.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-faint">
                      {entry.period}
                    </span>
                  </div>
                  <ul className="mt-5 flex flex-col gap-2.5 text-sm leading-relaxed text-muted">
                    {entry.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-hairline-strong" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-14 border-t border-hairline/70 pt-14">
          <Reveal className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-faint">
            <span className="text-muted">02</span>
            <span className="h-px w-8 bg-hairline-strong" />
            <span>Education</span>
          </Reveal>

          <Reveal>
            <div className="flex flex-col justify-between gap-2 rounded-xl border border-hairline bg-panel/20 p-6 sm:flex-row sm:items-baseline md:p-8">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-content">
                  {about.education.degree}
                </h2>
                <p className="mt-1 font-mono text-xs text-muted">
                  {about.education.school} · {about.education.location}
                </p>
              </div>
              <span className="font-mono text-xs text-faint">
                {about.education.period}
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
