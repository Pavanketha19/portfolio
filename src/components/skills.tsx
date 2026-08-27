"use client";

import React from "react";
import { SKILLS_DATA } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="py-20 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header */}
        <div className="space-y-1">
          <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            Technical Stack
          </h2>
          <p className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            Skills & Capabilities
          </p>
        </div>

        {/* Categorized List */}
        <div className="space-y-6">
          {SKILLS_DATA.map((cat) => (
            <div
              key={cat.category}
              className="p-5 rounded-lg border border-neutral-200/80 dark:border-neutral-800/80 bg-white/40 dark:bg-neutral-900/30 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              {/* Category Title */}
              <div className="md:w-48 shrink-0">
                <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-mono">
                  {cat.category}
                </span>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2 flex-1">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-100/70 dark:bg-neutral-900/80 text-neutral-800 dark:text-neutral-200 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
