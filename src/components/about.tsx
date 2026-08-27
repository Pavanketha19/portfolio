"use client";

import React from "react";
import { ABOUT_DATA } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="py-20 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header */}
        <div className="space-y-1">
          <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            Background & Philosophy
          </h2>
          <p className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            {ABOUT_DATA.title}
          </p>
        </div>

        {/* 2x2 Grid of Short Confident Statements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ABOUT_DATA.paragraphs.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white/40 dark:bg-neutral-900/30 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors space-y-2"
            >
              <h3 className="text-sm font-semibold tracking-wide text-neutral-900 dark:text-neutral-100 font-mono uppercase">
                {item.label}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
