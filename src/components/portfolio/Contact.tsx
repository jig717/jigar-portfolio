import { Check, Copy, ExternalLink, Mail, Phone } from "lucide-react";
import { useState, type ReactNode } from "react";
import { FaLinkedinIn } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { personal } from "@/data/portfolio";

import { ContactForm } from "./ContactForm";
import { Reveal, Section } from "./shared";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </Button>
  );
}

function ContactCard({ icon, title, value, href, children }: { icon: ReactNode; title: string; value: string; href: string; children: ReactNode }) {
  return (
    <div className="card-surface p-5 hover:-translate-y-0.5">
      <div className="flex items-center gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">{icon}</span>
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{title}</p>
          <a href={href} className="block truncate font-medium hover:text-primary" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {value}
          </a>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's Build Something Together"
      subtitle="I'm open to full-time software development opportunities, exciting projects, and professional collaborations. Feel free to reach out if you'd like to discuss an opportunity or connect."
    >
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="space-y-4">
          <ContactCard icon={<Mail aria-hidden="true" className="size-5" />} title="Email" value={personal.email} href={`mailto:${personal.email}`}>
            <Button asChild size="sm">
              <a href={`mailto:${personal.email}`}>Email Me</a>
            </Button>
            <CopyButton value={personal.email} label="Copy Email" />
          </ContactCard>
          <ContactCard icon={<FaLinkedinIn aria-hidden="true" className="size-5" />} title="LinkedIn" value={personal.name} href={personal.linkedin}>
            <Button asChild size="sm">
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
                Connect on LinkedIn <ExternalLink aria-hidden="true" />
              </a>
            </Button>
          </ContactCard>
          <ContactCard icon={<Phone aria-hidden="true" className="size-5" />} title="Phone" value={personal.phoneDisplay} href={`tel:${personal.phoneE164}`}>
            <Button asChild size="sm">
              <a href={`tel:${personal.phoneE164}`}>Call Me</a>
            </Button>
            <CopyButton value={personal.phoneLocal} label="Copy Phone Number" />
          </ContactCard>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
