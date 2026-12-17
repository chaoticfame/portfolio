"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
import type { Project } from "@/lib/data";
import { Badge } from "./ui/Badge";

function CaseStudyBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
        {label}
      </h4>
      <div className="mt-2 text-sm leading-relaxed text-muted">{children}</div>
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const regionId = useId();

  return (
    <div className="group rounded-xl border border-hairline bg-panel/20 p-6 transition-colors duration-300 hover:border-hairline-strong hover:bg-panel/40 md:p-8">
      {/* Header: index + year */}
      <div className="flex items-center justify-between font-mono text-xs text-faint">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span>{project.year}</span>
      </div>

      {/* Identity */}
      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-content">
        {project.name}
      </h3>
      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-faint">
        {project.category}
      </p>

      {/* What it does (at a glance) */}
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
        {project.summary}
      </p>

      {/* My role */}
      <p className="mt-3 font-mono text-xs text-faint">
        <span className="text-muted">Role</span> — {project.role}
      </p>

      {/* Technologies */}
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>

      {/* Links + case-study toggle */}
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        {project.liveDemo ? (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-content"
          >
            Live Demo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : null}

        {project.repo ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-content"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : null}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={regionId}
          className="ml-auto inline-flex items-center gap-1.5 font-mono text-xs text-faint transition-colors hover:text-content"
        >
          {open ? "Hide case study" : "View case study"}
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Case study (progressive disclosure) */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={regionId}
            role="region"
            aria-label={`${project.name} case study`}
            initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => ScrollTrigger.refresh()}
            className="overflow-hidden"
          >
            <div className="mt-6 grid gap-6 border-t border-hairline pt-6 md:grid-cols-2 md:gap-8">
              <div className="flex flex-col gap-6">
                <CaseStudyBlock label="Problem">
                  <p>{project.problem}</p>
                </CaseStudyBlock>
                <CaseStudyBlock label="Solution">
                  <p>{project.solution}</p>
                </CaseStudyBlock>
              </div>

              <CaseStudyBlock label="What I built">
                <ul className="flex flex-col gap-2.5">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-hairline-strong" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudyBlock>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
