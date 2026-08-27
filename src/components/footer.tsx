"use client";

import React from "react";
import Link from "next/link";
import { HERO_DATA } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="py-10 border-t border-neutral-200/60 dark:border-neutral-800/60 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          © 2026 {HERO_DATA.name}. All rights reserved.
        </div>

        <div className="flex items-center space-x-4">
          <a
            href={HERO_DATA.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            GitHub
          </a>
          <span>•</span>
          <a
            href={HERO_DATA.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            LinkedIn
          </a>
          <span>•</span>
          <a
            href={`mailto:${HERO_DATA.socials.email}`}
            className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
