import { ArrowUp, Mail, Phone } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";

import { Button } from "@/components/ui/button";
import { navItems, personal } from "@/data/portfolio";

import { Monogram, ResumeButton } from "./shared";

export function Footer() {
  const socials = [
    { href: personal.github, label: "GitHub", icon: <SiGithub aria-hidden="true" className="size-4" />, ext: true },
    { href: personal.linkedin, label: "LinkedIn", icon: <FaLinkedinIn aria-hidden="true" className="size-4" />, ext: true },
    { href: `mailto:${personal.email}`, label: `Email ${personal.email}`, icon: <Mail aria-hidden="true" className="size-4" />, ext: false },
    { href: `tel:${personal.phoneE164}`, label: `Call ${personal.phoneDisplay}`, icon: <Phone aria-hidden="true" className="size-4" />, ext: false },
  ];
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Monogram />
              <div>
                <p className="font-display font-semibold">{personal.name}</p>
                <p className="text-sm text-muted-foreground">{personal.title}</p>
              </div>
            </div>
            <ul className="mt-5 flex gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    {...(s.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-4 md:grid-cols-2">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-muted-foreground hover:text-foreground">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap gap-2 md:flex-col md:items-end">
            <ResumeButton />
            <Button asChild variant="outline">
              <a href="#home">
                <ArrowUp aria-hidden="true" /> Back to Top
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs">Designed with purpose. Built with passion.</p>
        </div>
      </div>
    </footer>
  );
}
