export type SkillCategory =
  | "Frontend"
  | "Interactive"
  | "Backend"
  | "Databases"
  | "Tools"
  | "AI Tools"
  | "Professional";

export const skillCategories: { id: SkillCategory; label: string }[] = [
  { id: "Frontend", label: "Frontend Development" },
  { id: "Interactive", label: "Interactive Web Development" },
  { id: "Backend", label: "Backend Development" },
  { id: "Databases", label: "Databases" },
  { id: "Tools", label: "Development Tools and Integrations" },
  { id: "AI Tools", label: "AI-Powered Development Toolkit" },
  { id: "Professional", label: "Professional Skills" },
];

export const skills: { name: string; category: SkillCategory }[] = [
  { name: "React.js", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Vue.js", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Bootstrap", category: "Frontend" },
  { name: "Three.js", category: "Interactive" },
  { name: "Responsive Web Design", category: "Interactive" },
  { name: "Reusable UI Components", category: "Interactive" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "RESTful APIs", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "MongoDB", category: "Databases" },
  { name: "SQL", category: "Databases" },
  { name: "Redis", category: "Databases" },
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "Razorpay", category: "Tools" },
  { name: "Gemini API", category: "Tools" },
  { name: "ChatGPT", category: "AI Tools" },
  { name: "Claude", category: "AI Tools" },
  { name: "DeepSeek", category: "AI Tools" },
  { name: "GitHub Copilot", category: "AI Tools" },
  { name: "Google Gemini", category: "AI Tools" },
  { name: "Problem Solving", category: "Professional" },
  { name: "Communication", category: "Professional" },
  { name: "Teamwork and Collaboration", category: "Professional" },
  { name: "Quick Learning", category: "Professional" },
  { name: "Adaptability", category: "Professional" },
  { name: "Continuous Learning", category: "Professional" },
];

export const aiCapabilities = [
  "Prompt Engineering",
  "AI API Integration",
  "AI-Assisted Coding",
  "Code Generation and Refactoring",
  "Debugging and Troubleshooting",
  "Technical Research",
  "AI-Powered Application Development",
];
