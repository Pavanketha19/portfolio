"use client";

import React from "react";
import { CERTIFICATIONS_DATA } from "@/data/portfolio";
import { ArrowUpRight, Award } from "lucide-react";

export function Certifications() {
  return (
    <section id="certifications" className="py-20 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header */}
        <div className="space-y-1">
          <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            Verified Knowledge
          </h2>
          <p className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            Certifications
          </p>
        </div>

        {/* Minimal List */}
        <div className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80 border-t border-b border-neutral-200/80 dark:border-neutral-800/80">
          {CERTIFICATIONS_DATA.map((cert) => (
            <div
              key={cert.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-neutral-100/50 dark:hover:bg-neutral-900/30 px-3 -mx-3 rounded-md transition-colors"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight">
                    {cert.title}
                  </h3>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono pl-6">
                  {cert.issuer}
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 pl-6 sm:pl-0">
                <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                  {cert.year}
                </span>
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100 transition-colors"
                >
                  Verify
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
