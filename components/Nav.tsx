"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Search, Terminal } from "lucide-react";
import { profile, sections } from "@/lib/data";
import { ThemeToggle } from "./ThemeToggle";
import { OPEN_EVENT } from "./CommandPalette";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>(sections[0].id);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad|iPod/.test(navigator.platform));
  }, []);

  const openPalette = () => window.dispatchEvent(new Event(OPEN_EVENT));
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 8);
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-hairline/80 bg-surface/70 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#overview"
          className="group flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-sm text-content"
        >
          <Terminal className="h-4 w-4 text-muted transition-colors group-hover:text-content" />
          <span className="text-faint">~/</span>
          <span className="font-medium">{profile.handle}</span>
        </a>

        <ul className="hidden items-center gap-4 lg:flex lg:gap-6">
          {sections.map(({ id, index, label }) => (
            <li key={id} className="relative">
              <a
                href={`#${id}`}
                className={`relative flex items-center gap-1.5 whitespace-nowrap py-1 font-mono text-xs tracking-wide transition-colors ${
                  active === id
                    ? "text-content"
                    : "text-faint hover:text-muted"
                }`}
              >
                <span className="text-[10px] text-faint">{index}</span>
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-emerald-400"
                  />
                )}
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/about"
              className="flex items-center gap-1.5 whitespace-nowrap py-1 font-mono text-xs tracking-wide text-faint transition-colors hover:text-muted"
            >
              <span className="text-[10px] text-faint">00</span>
              About
            </Link>
          </li>
        </ul>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <Link
            href="/about"
            className="whitespace-nowrap font-mono text-xs text-muted transition-colors hover:text-content lg:hidden"
          >
            About
          </Link>
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette"
            className="group hidden items-center gap-2 whitespace-nowrap rounded-md border border-hairline px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-hairline-strong hover:text-content active:scale-[0.98] sm:flex"
          >
            <Search className="h-3.5 w-3.5" />
            <kbd className="text-[10px] text-faint group-hover:text-muted">
              {isMac ? "⌘K" : "Ctrl K"}
            </kbd>
          </button>
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-hairline text-muted transition-colors hover:border-hairline-strong hover:text-content active:scale-[0.98] sm:hidden"
          >
            <Search className="h-4 w-4" />
          </button>
          <ThemeToggle />
          <a
            href="https://github.com/chaoticfame"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-md border border-hairline px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-hairline-strong hover:text-content active:scale-[0.98]"
          >
            GitHub ↗
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
