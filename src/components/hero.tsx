"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { HERO_DATA } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative z-10 pt-16 pb-16 md:pt-24 md:pb-24 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl space-y-6">
          {/* Role Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-mono tracking-wide rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/60 text-neutral-600 dark:text-neutral-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {HERO_DATA.role}
          </div>

          {/* Headline Name */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            {HERO_DATA.name}
          </h1>

          {/* Statement */}
          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 font-normal leading-relaxed">
            {HERO_DATA.bio}
          </p>

          {/* Action Buttons & Social Links */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              href={HERO_DATA.primaryCTA.href}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white rounded-md transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-neutral-100"
            >
              {HERO_DATA.primaryCTA.label}
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href={HERO_DATA.secondaryCTA.href}
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/50 hover:border-neutral-400 dark:hover:border-neutral-600 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-neutral-100"
            >
              {HERO_DATA.secondaryCTA.label}
            </Link>

            <div className="flex items-center space-x-2 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href={HERO_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-neutral-100 rounded-md"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={HERO_DATA.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-neutral-100 rounded-md"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${HERO_DATA.socials.email}`}
                className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-neutral-100 rounded-md"
                aria-label="Send Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
