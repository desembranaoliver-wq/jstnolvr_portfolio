import {
  educationEntries,
  experienceEntries,
  profile,
  projects,
  skillGroups,
} from "@/lib/content";

const summary =
  "Computer Science student with experience in front-end development, web design, UI/UX design, and collaborative full-stack academic projects. Builds web interfaces and interactive components using HTML, CSS, and JavaScript, with independent study in React, React Native, and Tailwind CSS. Contributed to the research, planning, development, and integration of EUSPACE, a web-based academic community platform. Interested in front-end and web application development, interface design, and user-centered digital experiences.";

const euspace = projects.find((project) => project.slug === "euspace");
const degree = educationEntries[0];

const skillLines = skillGroups.flatMap((group) =>
  group.categories
    .filter((category) => category.items.length > 0)
    .map((category) => `${category.title}: ${category.items.join(", ")}`),
);

const experienceLines = [
  "NSTP Project Leader & Instructor — A.Y. 2023–2024: led and coordinated a team delivering a five-week community education program, with one instructional session per week; taught fundamental computer literacy and Microsoft applications; helped prepare lesson materials.",
  "Publication Writer — School Sportsfest Newsletter, A.Y. 2024–2025 to 2025–2026: contributed written content to the school's newsletter for a Sportsfest event.",
  "Department Representative — 4th Year, Computer Science Department, A.Y. 2026–2027.",
  "Freelance Digital Artist: created commissioned digital portraits for multiple clients.",
  ...experienceEntries
    .filter((entry) => entry.organization.toLowerCase().includes("euspace"))
    .map((entry) => `${entry.role}: ${entry.responsibilities?.join(" ") ?? "Contributed to the capstone project."}`),
];

export const guideQuestionGroups = [
  {
    title: "ABOUT",
    questions: [
      "Who is JSTN?",
      "What is JSTN's professional background?",
    ],
  },
  {
    title: "SKILLS & EDUCATION",
    questions: [
      "What are JSTN's technical skills?",
      "What technologies has JSTN worked with?",
      "Where did JSTN study?",
    ],
  },
  {
    title: "PROJECTS & EXPERIENCE",
    questions: [
      "Tell me about EUSPACE.",
      "What was JSTN's role in EUSPACE?",
      "What other experience does JSTN have?",
      "What are JSTN's creative works?",
    ],
  },
  {
    title: "CONTACT",
    questions: ["How can I contact JSTN?"],
  },
] as const;

const normalise = (value: string) =>
  value
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9@.+\s/&-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const questionAnswers: Record<string, string[]> = {
  [normalise("Who is JSTN?")]: [
    profile.fullName,
    "JSTN — Junior Front-End Developer | UI/UX & Web Designer",
    `Based in ${profile.location}.`,
    `Currently pursuing ${degree?.program ?? "Bachelor of Science in Computer Science"} at ${degree?.institution ?? "Manuel S. Enverga University Foundation"} (${degree?.period ?? "2023–2027"}, expected).`,
  ],
  [normalise("What is JSTN's professional background?")]: [
    "JUNIOR FRONT-END DEVELOPER | UI/UX & WEB DESIGNER",
    summary,
  ],
  [normalise("What are JSTN's technical skills?")]: [
    "JSTN's technical and creative skills include:",
    ...skillLines,
    "React, React Native, and Tailwind CSS are independent study; Bootstrap was covered in academic coursework.",
  ],
  [normalise("What technologies has JSTN worked with?")]: [
    "Programming and web: HTML, CSS, JavaScript, Dart, and SQL.",
    "Front-end: Flutter, React, React Native, Tailwind CSS (independent study), and Bootstrap (academic coursework).",
    "Back-end and database: Node.js, Express.js, Socket.IO, and MySQL.",
    "Design and deployment tools: Figma, Canva, ibis Paint, Vercel, Render, and Aiven. Also uses Cloudinary and Git in project work.",
  ],
  [normalise("Where did JSTN study?")]: [
    `${degree?.institution ?? "Manuel S. Enverga University Foundation – Candelaria, Quezon"}.`,
    `${degree?.program ?? "Bachelor of Science in Computer Science"} · ${degree?.period ?? "2023–2027"} (expected).`,
  ],
  [normalise("Tell me about EUSPACE.")]: [
    `${euspace?.title ?? "EUSPACE"} is a web-based academic community platform for MSEUF-CI college students and alumni. It centralizes announcements, discussions, academic resources, alumni networking, mentorship, and career opportunities.`,
    `Technologies: ${euspace?.tools?.join(", ") ?? "Flutter, Dart, Node.js, Express.js, MySQL, Socket.IO, Cloudinary, and Git"}.`,
    "Live project: https://euspace.vercel.app",
  ],
  [normalise("What was JSTN's role in EUSPACE?")]: [
    "JSTN was a Co-Researcher & Full-Stack Developer for the EUSPACE capstone project (2026).",
    "Contributions included conceptualization, planning, system design, theoretical framework development, research, requirements analysis, frontend and backend development, feature implementation, system integration, testing, debugging, and technical documentation.",
    "The work represented approximately half of the overall project, shared with one project partner across the major project phases.",
  ],
  [normalise("What other experience does JSTN have?")]: [
    "NSTP Project Leader & Instructor — A.Y. 2023–2024: led a team delivering a five-week community computer-literacy program and taught fundamental computer skills and Microsoft applications.",
    "Publication Writer — School Sportsfest Newsletter, A.Y. 2024–2025 to 2025–2026: contributed written content for the school's Sportsfest newsletter.",
    "Department Representative — 4th Year, Computer Science Department, A.Y. 2026–2027.",
    "Freelance Digital Artist: created commissioned digital portraits for multiple clients.",
  ],
  [normalise("What are JSTN's creative works?")]: [
    "JSTN has created commissioned digital portraits for multiple clients, character illustrations, departmental event logos and posters, organization shirts, and a department uniform.",
    "Also participated in multiple department and college traditional and digital poster-making competitions.",
    `Instagram: ${profile.instagram}`,
  ],
  [normalise("How can I contact JSTN?")]: [
    `Email: ${profile.email}`,
    "Phone: 0994 649 6226",
    `LinkedIn: ${profile.linkedin}`,
    `GitHub: ${profile.github}`,
    `Instagram: ${profile.instagram}`,
  ],
};

export function isGuideQuestion(question: string): boolean {
  return Object.prototype.hasOwnProperty.call(questionAnswers, normalise(question));
}

export function isGuideHelpRequest(question: string): boolean {
  return ["help", "guide", "guide questions", "show guide", "show guide questions"].includes(
    normalise(question),
  );
}

export function getPortfolioAnswer(question: string): string[] {
  const answer = questionAnswers[normalise(question)];
  if (answer) return answer;

  return [
    "I can only answer the guide questions shown in this terminal.",
    'Type "help" to display the guide questions again, or select one of the questions above.',
  ];
}
