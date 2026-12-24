export const education = [
  {
    degree: "Bachelor of Engineering in Computer Engineering",
    institution: "Government Engineering College, Modasa",
    duration: "August 2023 – May 2026",
    gpa: "7.04",
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Parul University",
    duration: "August 2020 – January 2023",
    gpa: "8.57",
  },
] as const;

export type Certification = {
  title: string;
  issuer: string;
  platform?: string;
  date: string;
  /** Add a file or verification link to show a View Certificate button. */
  url?: string;
};

export const certifications: Certification[] = [
  { title: "AI for Entrepreneurship", issuer: "Intel", date: "March 2025" },
  { title: "Full-Stack Web Developer", issuer: "Dr. Angela Yu", platform: "Udemy", date: "February 2023" },
  {
    title: "ReactJS – The Complete ReactJS Course for Beginners",
    issuer: "Sara Academy",
    platform: "Udemy",
    date: "December 2024",
  },
];

export const achievements = [
  {
    title: "Hackathon Participant",
    organization: "Parul University",
    date: "May 2022",
    description:
      "Participated in a 48-hour hackathon involving more than 50 teams, focused on developing innovative technological solutions to real-world problems.",
    icon: "trophy",
  },
  {
    title: "Student Coordinator",
    organization: "Parul University",
    date: "March 2022",
    description:
      "Coordinated the National Level Idea Pitching Competition, \"AI for AI – Building AI for Atmanirbhar Bharat,\" involving more than 100 participants from multiple colleges.",
    icon: "users",
  },
] as const;
