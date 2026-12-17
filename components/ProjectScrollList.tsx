"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import type { Project } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export function ProjectScrollList({ projects }: { projects: Project[] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !listRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>(".project-scroll-item");
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 28, opacity: 0.72, scale: 0.985 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 62%",
                scrub: 0.5,
              },
            }
          );
        });
      }, listRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [reduceMotion]);

  return (
    <div ref={listRef} className="flex flex-col gap-4">
      {projects.map((project, i) => (
        <article key={project.id} className="project-scroll-item will-change-transform">
          <ProjectCard project={project} index={i} />
        </article>
      ))}
    </div>
  );
}
