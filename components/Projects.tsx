import { ArrowRight } from "lucide-react";
import { profile, projects } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-hairline/70 py-24 md:py-32"
    >
      <div className="mx-auto max-w-layout px-5 sm:px-8">
        <SectionHeading
          index="02"
          title="Production Projects"
          description="Real builds framed as case studies — the problem each one solves, what I built, the tech behind it, and where to see it."
        />

        <div className="flex flex-col gap-4">
          {projects.map((project, i) => (
            <Reveal as="article" key={project.id} delay={i * 0.05}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>

        {/* Client-oriented CTA */}
        <Reveal className="mt-6">
          <div className="flex flex-col items-start justify-between gap-5 rounded-xl border border-hairline bg-panel/20 p-6 md:flex-row md:items-center md:p-8">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-content">
                Have a project in mind?
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
                I build modern websites and web applications for individuals,
                organizations, and small businesses.
              </p>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-hairline bg-panel/40 px-5 py-2.5 font-mono text-sm text-content transition-colors hover:border-hairline-strong hover:bg-panel/70"
            >
              Let&apos;s Work Together
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
