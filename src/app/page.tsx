import React from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Timeline } from "@/components/timeline";
import { Certifications } from "@/components/certs";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { FloatingPortrait } from "@/components/floating-portrait";
import { HERO_DATA } from "@/data/portfolio";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: HERO_DATA.name,
    jobTitle: "Software Developer & Full Stack Engineer",
    url: "https://purnapavanketa.vercel.app",
    sameAs: [HERO_DATA.socials.github, HERO_DATA.socials.linkedin],
    knowsAbout: [
      "Full Stack Web Development",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Generative AI",
      "Prompt Engineering",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="relative flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Timeline />
          <Certifications />
          <Contact />
        </main>
        <Footer />
        {/* Floating Right Portrait Cutout overlay matching example photos */}
        <FloatingPortrait />
      </div>
    </>
  );
}
