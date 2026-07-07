import { FiGithub, FiLinkedin, FiInstagram, FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";

export const socials = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Aman-kelwa",
    icon: FiGithub,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aman-kelwa-9355042ab?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: FiLinkedin,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/aman_kelwa_",
    icon: FiInstagram,
  },
  {
    id: "leetcode",
    label: "LeetCode",
    href: "https://leetcode.com/u/aman_kelwa_/",
    icon: SiLeetcode,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:akelwa23@gmail.com",
    icon: FiMail,
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];
