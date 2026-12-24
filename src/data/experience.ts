export type Role = {
  title: string;
  duration: string;
  responsibilities: string[];
  description?: string;
};

export type Experience = {
  company: string;
  current?: boolean;
  secondary?: boolean;
  roles: Role[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    company: "Lucusk Technologies",
    current: true,
    roles: [
      {
        title: "Full Stack Developer Intern",
        duration: "October 2026 – Present",
        responsibilities: [
          "Contributed to the development of a Gym Management Website.",
          "Developed Home, Login, Registration, Membership Plans, and Admin Dashboard modules.",
          "Worked on coupon management and refund functionality.",
          "Contributed to Razorpay payment integration for online membership purchases.",
          "Implemented user profile management features.",
          "Developed address book management functionality.",
          "Worked on membership handling functionality.",
          "Contributed to GST and cookie policy pages.",
          "Developed reusable navigation and UI components.",
          "Worked on supplement purchasing functionality.",
          "Integrated frontend components with backend APIs.",
          "Built responsive and user-friendly interfaces.",
        ],
      },
    ],
    tech: ["React.js", "Node.js", "Razorpay", "REST APIs", "JavaScript"],
  },
  {
    company: "Grownited Private Limited",
    roles: [
      {
        title: "MERN Stack Intern",
        duration: "January 2026 – May 2026",
        responsibilities: [
          "Developed full-stack features using MongoDB, Express.js, React.js, and Node.js.",
          "Designed RESTful APIs and dynamic React interfaces.",
          "Implemented user management functionality.",
          "Improved application performance.",
          "Integrated frontend and backend services.",
          "Collaborated with team members using Git and modern development practices.",
        ],
      },
      {
        title: "Real Estate Specialist",
        duration: "February 2026 – April 2026",
        responsibilities: [
          "Developed PlotPerfect, a full-stack MERN-based real estate platform.",
          "Implemented role-based access for buyers, owners, and agents.",
          "Developed property listing management.",
          "Implemented advanced property search filters.",
          "Developed property inquiry management.",
          "Built structured CRUD operations.",
          "Designed responsive React interfaces.",
          "Ensured reliable frontend-backend integration using modular architecture and Git.",
        ],
      },
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "REST APIs", "Git"],
  },
  {
    company: "CreArt Solutions Pvt. Ltd.",
    roles: [
      {
        title: "MERN Stack Developer",
        duration: "July 2025 – July 2025",
        description:
          "Gained practical exposure to MERN stack development and modern full-stack web development technologies.",
        responsibilities: [],
      },
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
  },
  {
    company: "InfoLabz",
    secondary: true,
    roles: [
      {
        title: "Data Analyst",
        duration: "July 2025 – July 2025",
        description: "Worked as a Data Analyst at InfoLabz in July 2025.",
        responsibilities: [],
      },
    ],
    tech: [],
  },
  {
    company: "Codveda Technologies",
    roles: [
      {
        title: "Web Development Intern",
        duration: "April 2025 – April 2025",
        responsibilities: [
          "Developed responsive user interfaces using React and Bootstrap.",
          "Improved cross-device engagement by 25%.",
          "Integrated RESTful APIs, improving data efficiency by 15%.",
          "Refactored components and improved code reusability, reducing development time by 20%.",
        ],
      },
    ],
    tech: ["React.js", "Bootstrap", "JavaScript", "REST APIs", "HTML5", "CSS3"],
  },
  {
    company: "Jeenweb Technologists Pvt. Ltd.",
    secondary: true,
    roles: [
      {
        title: "Digital Marketing Intern",
        duration: "May 2022 – May 2022",
        description: "Completed a Digital Marketing internship at Jeenweb Technologists Pvt. Ltd. in May 2022.",
        responsibilities: [],
      },
    ],
    tech: [],
  },
];
