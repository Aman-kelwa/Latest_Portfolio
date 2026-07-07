import {
  FiCode,
  FiLayout,
  FiServer,
  FiDatabase,
  FiTool,
} from "react-icons/fi";

export const skillCategories = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: FiCode,
    skills: ["C", "C++", "Java", "JavaScript"],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: FiLayout,
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: FiServer,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "JWT Authentication",
    ],
  },
  {
    id: "database",
    title: "Database",
    icon: FiDatabase,
    skills: ["MongoDB", "MySQL"],
  },
  {
    id: "tools",
    title: "Tools",
    icon: FiTool,
    skills: ["Git", "GitHub", "VS Code", "Postman", "Render", "Vercel"],
  },
];
