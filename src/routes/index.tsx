import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";

import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { DeveloperTerminal } from "@/components/portfolio/DeveloperTerminal";
import { Achievements, Certifications, Education } from "@/components/portfolio/Education";
import { Experience } from "@/components/portfolio/Experience";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Navbar } from "@/components/portfolio/Navbar";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Statistics } from "@/components/portfolio/Statistics";
import { personal } from "@/data/portfolio";

const TITLE = "Jigar Mandal | Full Stack MERN Developer";
const DESCRIPTION =
  "Jigar Mandal is a Full Stack MERN Developer specializing in React.js, Node.js, MongoDB, Next.js, TypeScript, and AI-powered web applications. Explore his projects, technical expertise, AI tools, and professional experience.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: personal.title,
  email: `mailto:${personal.email}`,
  sameAs: [personal.github, personal.linkedin],
  knowsAbout: ["React.js", "Node.js", "Express.js", "MongoDB", "Next.js", "TypeScript", "JavaScript"],
};

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Jigar Mandal, Full Stack Developer, MERN Stack Developer, React Developer, Next.js Developer, JavaScript Developer, TypeScript Developer, Software Developer, Frontend Developer, Web Developer, AI Application Developer, Developer Portfolio, DevHire AI, Savora Feast, NovyFlex, PlotPerfect",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Statistics />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <DeveloperTerminal />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
