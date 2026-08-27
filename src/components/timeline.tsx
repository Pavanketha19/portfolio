"use client";

import React from "react";
import { TIMELINE_DATA } from "@/data/portfolio";
import { GraduationCap, Briefcase, Trophy, Presentation, Award } from "lucide-react";

export function Timeline() {
  const getIcon = (type: string) => {
    switch (type) {
      case "education":
        return <GraduationCap className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />;
      case "experience":
        return <Briefcase className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />;
      case "hackathon":
        return <Trophy className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />;
      case "expo":
        return <Presentation className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />;
      default:
        return <Award className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />;
    }
  };

  return (
    <section id="experience" className="py-20 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Header */}
        <div className="space-y-1">
          <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            Journey & Achievements
          </h2>
          <p className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            Experience & Education
          </p>
        </div>

        {/* Minimal Timeline */}
        <div className="relative border-l border-neutral-200 dark:border-neutral-800 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-10">
          {TIMELINE_DATA.map((item) => (
            <div key={item.id} className="relative group">
              {/* Timeline Marker Icon */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-0 flex items-center justify-center w-8 h-8 rounded-full border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 group-hover:border-neutral-900 dark:group-hover:border-neutral-100 transition-colors">
                {getIcon(item.type)}
              </div>

              {/* Card Container */}
              <div className="p-5 rounded-lg border border-neutral-200/80 dark:border-neutral-800/80 bg-white/40 dark:bg-neutral-900/30 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight">
                    {item.title}
                  </h3>
                  <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400 shrink-0">
                    {item.period}
                  </span>
                </div>

                <div className="text-xs font-medium font-mono text-neutral-600 dark:text-neutral-400">
                  {item.organization}
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed pt-1">
                  {item.description}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="pt-2 space-y-1">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-neutral-400 dark:bg-neutral-600" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
