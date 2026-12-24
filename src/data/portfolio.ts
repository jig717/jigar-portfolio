// Central place for personal details. Edit here; components read from this file.
// Public copy: email, phone and resume are placeholders. Add public/resume.pdf to enable the resume button.
export const personal = {
  name: "Jigar Mandal",
  initials: "JM",
  title: "Full Stack MERN Developer",
  email: "your-email@example.com",
  phoneDisplay: "+00 00000 00000",
  phoneLocal: "0000000000",
  phoneE164: "+000000000000",
  github: "https://github.com/jig717",
  githubUser: "jig717",
  linkedin: "https://www.linkedin.com/in/jigar-mandal",
  resume: "/resume.pdf",
  resumeFileName: "resume.pdf",
  /** Set to an image URL to show a portrait instead of the JM monogram. */
  photo: null as string | null,
  tagline:
    "Building useful web applications with the MERN stack.",
  intro: [
    "React interfaces, Node.js APIs and AI-powered tools — developed through internships and personal projects.",
  ],
  rotatingTitles: [
    "Full Stack MERN Developer",
    "Software Developer",
    "React.js Developer",
    "JavaScript Developer",
    "Frontend Developer",
    "AI Application Developer",
  ],
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: 3, suffix: "+", label: "Software Development Internships" },
  { value: 4, suffix: "", label: "Featured Projects" },
  { value: 18, suffix: "", label: "Integrated AI Career Modules" },
  { value: 15, suffix: "+", label: "Technical Skills" },
] as const;

export const aboutBio = [
  "I'm Jigar, a Computer Engineering graduate and full-stack developer working with React, Node.js, MongoDB, Next.js and TypeScript.",
  "My internships and projects cover responsive interfaces, REST APIs, payment integration and AI-powered applications.",
] as const;

export const aboutCards = [
  { icon: "layers", title: "Full Stack Development", text: "End-to-end features across the MERN stack." },
  { icon: "layout", title: "Frontend Engineering", text: "Responsive, reusable React interfaces." },
  { icon: "server", title: "Backend Development", text: "Node.js and Express.js services." },
  { icon: "sparkles", title: "Artificial Intelligence", text: "AI-powered applications with the Gemini API." },
] as const;
