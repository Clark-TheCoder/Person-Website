const projects = [
  {
    id: 1,
    title: "WellWave Health",
    subtitle: "Real-time doctor–patient consultation application",
    highlights: [
      "WebRTC peer-to-peer video + audio",
      "JWT auth + protected routes",
      "Email invites via Resend API",
      "Patient alias system (no PII stored)",
    ],
    stack: [
      "JavaScript",
      "HTML/CSS",
      "Node",
      "Express",
      "WebRTC",
      "Socket.io",
      "SQL",
    ],
    image: "/src/assets/images/wellwavehealth.png",
    github: "https://github.com/Clark-TheCoder/Virtual_Appointment_Application",
  },
  {
    id: 2,
    title: "ReadQuest",
    subtitle: "Full-stack book tracking, rating, and review platform",
    highlights: [
      "JWT + cookie authentication",
      "Personal bookshelf with full CRUD (create, edit, rate, delete)",
      "New York Times Bestsellers API integration",
      "Random quote + weather-based reading suggestions",
      "Secure user-specific data storage",
    ],
    stack: [
      "JavaScript",
      "HTML/CSS",
      "Node.js",
      "Express",
      "MySQL",
      "REST APIs",
      "JWT",
    ],
    image: "/src/assets/images/readquest.png",
    github: "https://github.com/Clark-TheCoder/Library",
  },
  {
    id: 3,
    title: "FindMyDoctor",
    subtitle: "Doctor search and favourites application by province",
    highlights: [
      "Filter doctors by province",
      "Dynamic routing to individual doctor profile pages",
      "Save and manage favourites",
      "Client-side state management with React hooks",
      "Responsive UI with Bootstrap",
    ],
    stack: ["React", "JavaScript", "Bootstrap", "React Router", "JSON"],
    image: "/src/assets/images/findmydoctor.png",
    github: "https://github.com/Clark-TheCoder/FindMyDoctor",
  },
];

export default projects;
