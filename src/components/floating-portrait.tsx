"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export function FloatingPortrait() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger subtle background mode after scrolling past Hero
      setScrolled(window.scrollY > 280);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside
      aria-hidden="true"
      className="fixed right-0 bottom-0 z-[3] hidden lg:block pointer-events-none transition-all duration-700 ease-in-out"
      style={{
        width: "min(680px, 46vw)",
        height: "auto",
        maxHeight: "96vh",
      }}
    >
      <div
        className={`relative w-full aspect-[3/4] transition-all duration-700 ${
          scrolled
            ? "opacity-20 contrast-125 dark:opacity-15 grayscale scale-[0.98]"
            : "opacity-100 dark:opacity-90 scale-100"
        }`}
      >
        <Image
          src="/images/profile.png"
          alt="Purna Pavan Cutout Portrait"
          fill
          priority
          sizes="(max-width: 1200px) 46vw, 680px"
          className="object-contain object-bottom drop-shadow-xl select-none"
        />
      </div>
    </aside>
  );
}
