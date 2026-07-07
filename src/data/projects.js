// Replace this placeholder image with actual project screenshot.
// Just swap the imported file below with your real screenshot in
// src/assets/images/ once it's ready — the rest of the app needs no changes.
import organicFarmImg from "../assets/images/organicfarm.png";
import oxyTrackImg from "../assets/images/oxytrack.png";

export const projects = [
  {
    id: "organicfarm",
    name: "OrganicFarm",
    description:
      "An AI-powered agriculture marketplace where farmers can sell products, rent agricultural machinery, offer contract services, and receive AI-powered farming assistance.",
    features: [
      "Authentication",
      "AI Chat Assistant",
      "Marketplace",
      "Machinery Rental",
      "Responsive Design",
      "Secure Backend",
    ],
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Gemini API",
    ],
    image: organicFarmImg,
    github: "https://github.com/Aman-kelwa/OrganicFarm",
    demo: "https://organic-farm-beta.vercel.app/",
  },
  {
    id: "oxytrack",
    name: "OxyTrack",
    description:
      "Hospital Bed Booking System that allows users to check hospital bed availability, request bookings, and enables hospitals to approve requests with real-time updates.",
    features: [
      "Authentication",
      "Hospital Dashboard",
      "Booking Approval",
      "Real-time Updates",
      "Responsive Design",
    ],
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    image: oxyTrackImg,
    github: "https://github.com/Aman-kelwa/OxyTrack",
    demo: "https://oxy-track.vercel.app/",
  },
];
