import { describe, expect, it } from "vitest";

import { runCommand, terminalCommands } from "@/components/portfolio/DeveloperTerminal";
import { experience } from "@/data/experience";
import { personal } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { contactSchema } from "@/lib/contact.schema";

describe("featured projects", () => {
  it("shows exactly four projects in the agreed order", () => {
    expect(projects.map((p) => p.title)).toEqual(["PlotPerfect", "DevHire AI", "Savora Feast", "NovyFlex"]);
  });

  it("uses supplied project links and keeps the undeployed demo hidden", () => {
    const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
    expect(bySlug["devhire-ai"]?.live).toBeUndefined();
    expect(bySlug["savora-feast"]?.repo).toBe("https://github.com/jig717/savorafeast");
    expect(bySlug["novyflex"]?.repo).toBe("https://github.com/jig717/novyflex");
    expect(bySlug["plotperfect"]?.live).toBe("https://plotperfect-frontend.vercel.app/");
  });
});

describe("experience", () => {
  it("groups both Grownited roles under one company entry", () => {
    const grownited = experience.filter((e) => e.company === "Grownited Private Limited");
    expect(grownited).toHaveLength(1);
    expect(grownited[0]?.roles).toHaveLength(2);
    expect(experience).toHaveLength(6);
  });
});

describe("contact details", () => {
  it("ships placeholder contact details in the public copy", () => {
    expect(personal.email).toBe("your-email@example.com");
    expect(personal.phoneE164).toBe("+000000000000");
  });
});

describe("contact form rules", () => {
  const valid = { name: "A Recruiter", email: "a@b.co", subject: "Role", message: "We would like to talk." };
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects a missing field and a badly formed email", () => {
    expect(contactSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
});

describe("terminal", () => {
  it("answers every listed command except clear, and rejects unknown ones", () => {
    for (const c of terminalCommands) {
      if (c !== "clear") expect(runCommand(c)).toBeTruthy();
    }
    expect(runCommand("sudo")).toBeNull();
  });
  it("does not offer the removed spoken-language command", () => {
    expect(terminalCommands).not.toContain("languages");
    expect(runCommand("languages")).toBeNull();
  });
});
