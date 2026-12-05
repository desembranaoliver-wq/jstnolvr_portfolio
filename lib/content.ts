
/**
 * Content architecture.
 *
 * Only structure lives here: categories, subcategories, section groupings and
 * the empty collections that owner-supplied work will populate. No project,
 * biography, skill, employer, award or date is invented.
 */

export type FilterId =
  | "all"
  | "development"
  | "graphic"
  | "art"
  | "game"
  | "coming-soon";

export type WorkStatus = "active" | "coming-soon";

export type WorkCategory = {
  id: string;
  title: string;
  status: WorkStatus;
  /** Which archive filters surface this category. */
  filters: FilterId[];
  subcategories: string[];
};

export const workFilters: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "development", label: "Development" },
  { id: "graphic", label: "Graphic Design" },
  { id: "art", label: "Digital Art" },
  { id: "game", label: "Game Development" },
  { id: "coming-soon", label: "Coming Soon" },
];

export const workCategories: WorkCategory[] = [
  {
    id: "software",
    title: "Software Development",
    status: "active",
    filters: ["development"],
    subcategories: [
      "Software Applications",
      "Systems and Platforms",
      "Programming Projects",
      "Database-Driven Applications",
      "Other Technical Projects",
    ],
  },
  {
    id: "web",
    title: "Web Development",
    status: "active",
    filters: ["development"],
    subcategories: [
      "Websites",
      "Web Applications",
      "Front-End Development",
      "Back-End Development",
      "Full-Stack Projects",
    ],
  },
  {
    id: "uiux",
    title: "UI/UX and Product Design",
    status: "active",
    filters: ["development"],
    subcategories: [
      "User Interface Design",
      "User Experience Design",
      "Wireframes",
      "Prototypes",
      "Design Systems",
      "Application and Website Interfaces",
    ],
  },
  {
    id: "graphic",
    title: "Graphic Design and Branding",
    status: "active",
    filters: ["graphic"],
    subcategories: [
      "Posters and Promotional Materials",
      "Branding and Visual Identity",
      "Logo Design",
      "Editorial and Publication Layouts",
      "Social Media Graphics",
      "Other Graphic Design Work",
    ],
  },
  {
    id: "art",
    title: "Digital Art and Illustration",
    status: "active",
    filters: ["art"],
    subcategories: [
      "Character Design",
      "Character Illustration",
      "Portraits",
      "Digital Painting",
      "Concept Art",
      "Other Illustrations",
    ],
  },
  {
    id: "game",
    title: "Game Development and Game Design",
    status: "active",
    filters: ["game"],
    subcategories: [
      "Game Prototypes",
      "Game Systems and Mechanics",
      "Game UI",
      "Game Art and Assets",
      "Other Game Development Work",
    ],
  },
  {
    id: "audio",
    title: "Audio and Music Production",
    status: "coming-soon",
    filters: ["coming-soon"],
    subcategories: [],
  },
  {
    id: "voice",
    title: "Voice Acting and Voice Work",
    status: "coming-soon",
    filters: ["coming-soon"],
    subcategories: [],
  },
  {
    id: "video",
    title: "Video Production",
    status: "coming-soon",
    filters: ["coming-soon"],
    subcategories: [],
  },
  {
    id: "writing",
    title: "Writing and Publication",
    status: "coming-soon",
    filters: ["coming-soon"],
    subcategories: [],
  },
];

export type ProjectMedia = {
  src: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square" | "wide";
};

export type ProjectDeclaration = {
  property: string;
  value: string;
};

export type ProjectSection = {
  id: string;
  title: string;
  declarations: ProjectDeclaration[];
};

/**
 * A project record. Every field beyond slug/title/category is optional so that
 * incomplete records simply omit what is not yet verified (§6.4).
 */
export type Project = {
  slug: string;
  title: string;
  categoryId: string;
  subcategory?: string;
  summary?: string;
  role?: string;
  team?: string;
  year?: string;
  duration?: string;
  status?: string;
  tools?: string[];
  media?: ProjectMedia[];
  sections?: ProjectSection[];
  links?: { label: string; href: string }[];
  related?: string[];
  featured?: boolean;
};

/** Owner-supplied identity and contact details. */
export const profile = {
  alias: "JSTN",
  fullName: "JUSTIN OLIVER DESEMBRANA",
  headline: "JSTN",
  role: "Junior Front-End Developer | UI/UX & Web Designer",
  email: "desembranaoliver@gmail.com",
  location: "Candelaria, Quezon, Philippines",
  github: "https://github.com/desembranaoliver-wq",
  linkedin:
    "https://www.linkedin.com/in/justin-oliver-desembrana-b26a90451",
  instagram: "https://www.instagram.com/mioniarchive",
  services: "https://oldbussinesspage.vercel.app/services.html",
} as const;

/** Shared short introduction used by the Home and About pages. */
export const professionalSummary =
  "Computer Science student focused on front-end development, UI/UX, and web design. Builds responsive interfaces with HTML, CSS, and JavaScript, with collaborative full-stack development experience through EUSPACE. Creative work also includes graphic design, digital illustration, portrait commissions, and character art.";

const artBase =
  "https://raw.githubusercontent.com/desembranaoliver-wq/art-portfolio/refs/heads/main/";

export function artworkUrl(file: string): string {
  return `${artBase}${file}`;
}

const euspaceProject: Project = {
  slug: "euspace",
  title: "EUSPACE",
  categoryId: "web",
  subcategory: "Full-Stack Projects",
  summary:
    "Forum web-based academic hub with content and search optimization for MSEUF-CI college students and alumni.",
  role: "Co-researcher & full-stack developer",
  team: "Justin Oliver E. Desembrana · Janrey A. Tanjutco",
  year: "2026",
  status: "Capstone — completed 2026",
  tools: [
    "Flutter",
    "Dart",
    "Node.js",
    "Express.js",
    "MySQL",
    "Socket.IO",
    "Cloudinary",
    "Git",
  ],
  media: [
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/euspace_images/refs/heads/main/1.png",
      alt: "EUSPACE — interface preview 01",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/euspace_images/refs/heads/main/2.png",
      alt: "EUSPACE — interface preview 02",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/euspace_images/refs/heads/main/3.png",
      alt: "EUSPACE — interface preview 03",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/euspace_images/refs/heads/main/4.png",
      alt: "EUSPACE — interface preview 04",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/euspace_images/refs/heads/main/5.png",
      alt: "EUSPACE — interface preview 05",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/euspace_images/refs/heads/main/6.png",
      alt: "EUSPACE — interface preview 06",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/euspace_images/refs/heads/main/7.png",
      alt: "EUSPACE — interface preview 07",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/euspace_images/refs/heads/main/8.png",
      alt: "EUSPACE — interface preview 08",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/euspace_images/refs/heads/main/9.png",
      alt: "EUSPACE — interface preview 09",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/euspace_images/refs/heads/main/10.png",
      alt: "EUSPACE — interface preview 10",
      aspect: "landscape",
    },
  ],
  links: [{ label: "euspace.vercel.app", href: "https://euspace.vercel.app" }],
  featured: true,
  sections: [
    {
      id: "overview",
      title: "Overview",
      declarations: [
        {
          property: "description",
          value: "A web-based academic and community platform for MSEUF-CI students and alumni that centralizes announcements, discussions, academic resources, alumni networking, and career opportunities.",
        },
        {
          property: "target-users",
          value: "MSEUF-CI college students, alumni, student organizations, and authorized school personnel.",
        },
      ],
    },
    {
      id: "purpose",
      title: "Purpose",
      declarations: [
        {
          property: "primary-goal",
          value: "Provide a single platform for institutional communication, information sharing, and student–alumni community interaction.",
        },
        {
          property: "problem-addressed",
          value: "Fragmented school information, missed announcements and opportunities, and limited engagement across students, alumni, and departments.",
        },
      ],
    },
    {
      id: "contributions",
      title: "Personal contributions",
      declarations: [
        {
          property: "project-role",
          value: "Co-researcher and full-stack developer.",
        },
        {
          property: "overall-contribution",
          value: "Approximately 50% of the overall project, shared with one project partner across every major phase.",
        },
        {
          property: "planning-and-system-design",
          value: "Project conceptualization, planning, and system design.",
        },
        {
          property: "research-and-analysis",
          value: "Theoretical framework development, literature research, data gathering, and requirements analysis.",
        },
        {
          property: "development-and-integration",
          value: "Frontend and backend development, API integration, and feature implementation.",
        },
        {
          property: "testing-and-documentation",
          value: "Testing, debugging, research paper writing, and technical documentation.",
        },
      ],
    },
    {
      id: "features",
      title: "Key features",
      declarations: [
        {
          property: "main-feed-and-explore",
          value: "Community posts, content discovery, category filtering, and hashtags.",
        },
        {
          property: "community-interactions",
          value: "Posts, comments, replies, reactions, reposts, and anonymous posting.",
        },
        {
          property: "departments-and-groups",
          value: "Department feeds, year-level groups, private group access, and announcements.",
        },
        {
          property: "alumni-network-and-mentorship",
          value: "Alumni channels, professional discussions, mentorship, and profile-based Q&A.",
        },
        {
          property: "career-corner",
          value: "Structured alumni job recommendations and referral opportunities.",
        },
        {
          property: "calendar-and-announcements",
          value: "Centralized school announcements, department updates, events, and reminders.",
        },
        {
          property: "profiles-and-cv-builder",
          value: "Professional profiles, CV creation, PDF export, and privacy controls.",
        },
        {
          property: "content-moderation",
          value: "Content reporting, profanity filtering, anonymous feedback, and moderation tools.",
        },
        {
          property: "search-notifications-and-administration",
          value: "Global search, real-time notifications, account management, role permissions, and system administration.",
        },
      ],
    },
    {
      id: "team",
      title: "Team",
      declarations: [
        {
          property: "members",
          value: "Justin Oliver E. Desembrana and Janrey A. Tanjutco — shared research, planning, system design, development, and documentation.",
        },
      ],
    },
  ],
};

const jstnolvrProject: Project = {
  slug: "jstnolvr",
  title: "JSTNOLVR",
  categoryId: "web",
  subcategory: "Websites",
  summary:
    "A responsive, multi-page digital art portfolio developed using HTML, CSS, and JavaScript. It features an interactive artwork gallery, commission information, custom page transitions, and scroll-triggered animations using GSAP and ScrollTrigger. The project combines frontend development with an editorial-inspired design to create a cohesive and engaging browsing experience.",
  status: "Developing",
  tools: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "GSAP",
    "ScrollTrigger",
    "Node.js",
    "Express",
    "Vercel",
  ],
  media: [
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/oldbussinesspage/refs/heads/main/1.png",
      alt: "JSTNOLVR — portfolio preview 01",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/oldbussinesspage/refs/heads/main/2.png",
      alt: "JSTNOLVR — portfolio preview 02",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/oldbussinesspage/refs/heads/main/3.png",
      alt: "JSTNOLVR — portfolio preview 03",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/oldbussinesspage/refs/heads/main/4.png",
      alt: "JSTNOLVR — portfolio preview 04",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/oldbussinesspage/refs/heads/main/5.png",
      alt: "JSTNOLVR — portfolio preview 05",
      aspect: "landscape",
    },
  ],
  links: [{ label: "Live Preview", href: "https://oldbussinesspage.vercel.app/about.html" }],
  featured: true,
  sections: [
    {
      id: "overview",
      title: "Overview",
      declarations: [
        {
          property: "description",
          value: "A responsive, multi-page digital art portfolio built with HTML, CSS, and JavaScript, bringing artwork presentation and commission information together in an editorial-inspired website.",
        },
        {
          property: "project-focus",
          value: "Frontend development, visual presentation, and interactive browsing for digital artwork.",
        },
      ],
    },
    {
      id: "purpose",
      title: "Purpose",
      declarations: [
        {
          property: "primary-goal",
          value: "Present digital artwork and creative work through a cohesive online portfolio.",
        },
        {
          property: "visitor-needs",
          value: "Make artwork, commission information, and portfolio sections easy to explore across screen sizes.",
        },
      ],
    },
    {
      id: "contributions",
      title: "Personal contributions",
      declarations: [
        {
          property: "frontend-development",
          value: "Developed the multi-page portfolio structure using HTML, CSS, and JavaScript.",
        },
        {
          property: "artwork-presentation",
          value: "Organized the interactive artwork gallery and commission information.",
        },
        {
          property: "motion-and-interaction",
          value: "Implemented custom page transitions and scroll-triggered animations with GSAP and ScrollTrigger.",
        },
        {
          property: "responsive-layout",
          value: "Built responsive page layouts for a consistent browsing experience across screen sizes.",
        },
      ],
    },
    {
      id: "features",
      title: "Key features",
      declarations: [
        {
          property: "artwork-gallery",
          value: "Interactive gallery for browsing and exploring visual work.",
        },
        {
          property: "commission-information",
          value: "Commission details presented as part of the portfolio experience.",
        },
        {
          property: "page-transitions",
          value: "Custom page transitions and scroll-triggered motion using GSAP and ScrollTrigger.",
        },
        {
          property: "responsive-design",
          value: "Layouts designed for a cohesive experience across desktop and mobile screens.",
        },
      ],
    },
  ],
};

const letsPlayProject: Project = {
  slug: "lets-play",
  title: "Let's Play!",
  categoryId: "game",
  subcategory: "Game Prototypes",
  summary:
    "An ongoing turn-based game development project featuring original characters and stories inspired by my artist friends. It features strategic combat mechanics, character selection, player customization, and interactive gameplay systems. The project combines frontend development with UI/UX design to create an engaging, character-driven battle experience.",
  status: "Developing",
  tools: [
    "HTML5",
    "CSS3",
    "Vanilla JavaScript",
    "Web Audio API",
    "Google Fonts",
    "GitHub-hosted Assets",
  ],
  media: [
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/artfriendgames/refs/heads/main/1.png",
      alt: "Let's Play! — game preview 01",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/artfriendgames/refs/heads/main/2.png",
      alt: "Let's Play! — game preview 02",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/artfriendgames/refs/heads/main/3.1.png",
      alt: "Let's Play! — game preview 03",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/artfriendgames/refs/heads/main/4.0.png",
      alt: "Let's Play! — game preview 04",
      aspect: "landscape",
    },
    {
      src: "https://raw.githubusercontent.com/desembranaoliver-wq/artfriendgames/refs/heads/main/4.1.png",
      alt: "Let's Play! — game preview 05",
      aspect: "landscape",
    },
  ],
  links: [{ label: "Play Demo", href: "https://artfriendgames.vercel.app/" }],
  featured: true,
  sections: [
    {
      id: "overview",
      title: "Overview",
      declarations: [
        {
          property: "description",
          value: "An ongoing, turn-based game development project featuring original characters and stories inspired by my artist friends.",
        },
        {
          property: "project-focus",
          value: "Frontend development and UI/UX design for a character-driven battle experience.",
        },
      ],
    },
    {
      id: "purpose",
      title: "Purpose",
      declarations: [
        {
          property: "primary-goal",
          value: "Develop an interactive, character-driven turn-based game prototype around original characters and stories.",
        },
        {
          property: "experience-goal",
          value: "Bring character selection, player customization, and strategic battles together in one playable experience.",
        },
      ],
    },
    {
      id: "contributions",
      title: "Personal contributions",
      declarations: [
        {
          property: "frontend-development",
          value: "Project implementation using HTML, CSS, and vanilla JavaScript.",
        },
        {
          property: "ui-and-ux-design",
          value: "Interface and interaction design for the character-driven gameplay experience.",
        },
        {
          property: "gameplay-implementation",
          value: "Development focus includes turn-based combat, character selection, and player customization systems.",
        },
        {
          property: "audio-and-assets",
          value: "Use of the Web Audio API and integrated game assets to support interactive gameplay.",
        },
      ],
    },
    {
      id: "gameplay",
      title: "Key features",
      declarations: [
        {
          property: "turn-based-combat",
          value: "Strategic, turn-based combat mechanics.",
        },
        {
          property: "character-selection",
          value: "Character selection built around original characters and stories.",
        },
        {
          property: "player-customization",
          value: "Player customization options within the game experience.",
        },
        {
          property: "interactive-systems",
          value: "Interactive gameplay systems supported by custom audio and game assets.",
        },
      ],
    },
  ],
};

type ArtworkSource = {
  file: string;
  slug: string;
  title: string;
  subcategory: string;
};

const artworkSources: ArtworkSource[] = [
  { file: "tzuyu.png", slug: "tzuyu", title: "Tzuyu (TWICE)", subcategory: "Portraits" },
  { file: "sans.png", slug: "sans", title: "San (ATEEZ)", subcategory: "Portraits" },
  { file: "mina.png", slug: "mina", title: "Mina (TWICE)", subcategory: "Portraits" },
  { file: "jisoo.png", slug: "jisoo", title: "Jisoo (BLACKPINK)", subcategory: "Portraits" },
  { file: "dila.png", slug: "haroltiswardo", title: "Haroltiswardo", subcategory: "Portraits" },
  { file: "onioc1.png", slug: "onioc1", title: "Onioc 01", subcategory: "Character Design" },
  { file: "onioc2.png", slug: "onioc2", title: "Onioc 02", subcategory: "Character Design" },
  { file: "onioc3.png", slug: "onioc3", title: "Onioc 03", subcategory: "Character Design" },
  { file: "abram.png", slug: "abram", title: "Abram", subcategory: "Commissions" },
  { file: "kurt.png", slug: "kurt", title: "Kurt", subcategory: "Commissions" },
  { file: "oliber.png", slug: "oliber", title: "Oliber", subcategory: "Commissions" },
  { file: "janri.png", slug: "janri", title: "Janri", subcategory: "Commissions" },
  { file: "dave.png", slug: "dave", title: "Dave", subcategory: "Commissions" },
  { file: "cunanan.png", slug: "cunanan", title: "Cunanan", subcategory: "Commissions" },
  { file: "honeygaile.png", slug: "honeygaile", title: "Honeygaile", subcategory: "Commissions" },
  { file: "kevs.png", slug: "kevs", title: "Kevs", subcategory: "Commissions" },
  { file: "vidal.png", slug: "vidal", title: "Vidal", subcategory: "Commissions" },
  { file: "kim.png", slug: "kim", title: "Kim", subcategory: "Commissions" },
  { file: "bituin.png", slug: "bituin", title: "Bituin", subcategory: "Commissions" },
  { file: "bennet.png", slug: "bennet", title: "Bennet", subcategory: "Commissions" },
];

const artworkProjects: Project[] = artworkSources.map((item, index) => ({
  slug: item.slug,
  title: item.title,
  categoryId: "art",
  subcategory: item.subcategory,
  summary:
    item.subcategory === "Commissions"
      ? "Commissioned digital illustration."
      : item.subcategory === "Portraits"
        ? "Digital portrait illustration."
        : "Original character illustration.",
  media: [
    {
      src: artworkUrl(item.file),
      alt: `${item.title} — digital illustration by jstn olvr`,
      aspect: "square",
    },
  ],
  featured: index < 3,
}));

/** EUSPACE plus every supplied artwork piece. */
export const projects: Project[] = [
  euspaceProject,
  jstnolvrProject,
  letsPlayProject,
  ...artworkProjects,
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getCategory(id: string): WorkCategory | undefined {
  return workCategories.find((category) => category.id === id);
}

export function projectsForFilter(filter: FilterId): Project[] {
  if (filter === "all") return projects;
  const categoryIds = workCategories
    .filter((category) => category.filters.includes(filter))
    .map((category) => category.id);
  return projects.filter((project) => categoryIds.includes(project.categoryId));
}

export function projectCountForCategory(categoryId: string): number {
  return projects.filter((project) => project.categoryId === categoryId).length;
}

/** §5.3 — areas of expertise, as approved in the structure document. */
export const expertiseAreas = [
  "Software Development",
  "Web Development",
  "UI/UX and Product Design",
  "Graphic Design",
  "Digital Art and Illustration",
];

/** §5.4 — upcoming disciplines. Labels only; no galleries. */
export const comingSoonDisciplines = [
  { title: "Audio and Music Production", note: "Upcoming discipline" },
  { title: "Voice Acting and Voice Work", note: "Upcoming discipline" },
  { title: "Video Production", note: "Upcoming discipline" },
  { title: "Writing and Publication", note: "Upcoming discipline" },
];

export type SkillGroupData = {
  id: string;
  letter: string;
  title: string;
  categories: { title: string; items: string[] }[];
};

/** Skill groupings based on confirmed academic, independent and practical experience. */
export const skillGroups: SkillGroupData[] = [
  {
    id: "development",
    letter: "A",
    title: "Development",
    categories: [
      {
        title: "Programming Languages & Web Fundamentals",
        items: ["JavaScript", "Dart", "HTML5", "CSS3", "SQL"],
      },
      {
        title: "Front-End Development",
        items: [
          "React (independent study)",
          "React Native (independent study)",
          "Flutter",
          "Tailwind CSS (independent study)",
          "Bootstrap (academic coursework)",
          "Responsive Interfaces",
        ],
      },
      {
        title: "Back-End Development",
        items: ["Node.js", "Express.js", "Socket.IO", "REST API Integration"],
      },
      {
        title: "Databases & Deployment",
        items: ["MySQL", "API Integration", "Git", "Vercel", "Render", "Aiven", "Cloudinary"],
      },
      {
        title: "Interaction & Web Technologies",
        items: ["GSAP", "ScrollTrigger", "Web Audio API"],
      },
    ],
  },
  {
    id: "design",
    letter: "B",
    title: "UI/UX & Graphic Design",
    categories: [
      {
        title: "Interface & Web Design",
        items: [
          "UI Design",
          "UI/UX Design",
          "Web Design",
          "Wireframing",
          "Prototyping",
          "Responsive Design",
          "Layout Design",
        ],
      },
      {
        title: "Graphic Design & Branding",
        items: [
          "Graphic Design",
          "Poster Design",
          "Logo Design",
          "Branding",
          "Visual Identity",
          "Branding and Visual Identity",
          "Event Graphics",
          "Organization Shirt and Uniform Design",
          "Visual Communication",
          "Visual Hierarchy",
          "Apparel Design",
        ],
      },
      {
        title: "Design Tools",
        items: ["Figma", "Canva"],
      },
    ],
  },
  {
    id: "art",
    letter: "C",
    title: "Art & Illustration",
    categories: [
      {
        title: "Digital Art",
        items: [
          "Digital Illustration",
          "Character Design",
          "Portraiture",
          "Commission Illustration",
          "Digital Painting",
          "Client Communication",
        ],
      },
      {
        title: "Art Tools",
        items: ["ibis Paint"],
      },
    ],
  },
  {
    id: "collaboration",
    letter: "D",
    title: "Research, Leadership & Communication",
    categories: [
      {
        title: "Project & Research Work",
        items: [
          "Collaborative Research",
          "Requirements Analysis",
          "Technical Documentation",
          "Testing and Debugging",
        ],
      },
      {
        title: "Leadership & Coordination",
        items: [
          "Leadership",
          "Coordination",
          "Team Leadership",
          "Student Leadership",
          "Department Representation",
          "Project Coordination",
          "Instruction",
          "Computer Literacy",
          "Microsoft Applications",
          "Communication",
          "Client Communication",
        ],
      },
      {
        title: "Writing & Publication",
        items: ["Writing", "Publication", "Sports Coverage"],
      },
    ],
  },
];

/** Skills reflect different learning and practical experience contexts. */
export const skillProficiency =
  "Skills reflect a combination of academic coursework, independent study, and practical project experience.";

export type ExperienceEntry = {
  role: string;
  organization: string;
  period: string;
  type: string;
  responsibilities?: string[];
  contributions?: string[];
  outcomes?: string[];
  skills?: string[];
  link?: string;
};

export const experienceEntries: ExperienceEntry[] = [
  {
    role: "NSTP Project Leader & Instructor",
    organization:
      "Empowering the Next Generation: Navigating Computer Literacy with Fundamental and Microsoft Applications",
    period: "A.Y. 2023–2024",
    type: "NSTP / Community education project",
    responsibilities: [
      "Led and coordinated a team delivering a five-week community education program, with one instructional session per week.",
      "Taught fundamental computer literacy and Microsoft applications.",
      "Collaborated with the team to prepare lesson materials.",
    ],
    outcomes: [
      "Recognized as Outstanding Project Leader by MSEUF-CI / NSTP Adviser (2024).",
    ],
    skills: ["Leadership", "Instruction", "Coordination", "Computer literacy", "Microsoft applications"],
  },
  {
    role: "Publication Writer",
    organization: "The Envergan",
    period: "A.Y. 2024–2025",
    type: "Student publication / Sportsfest coverage",
    responsibilities: [
      "Wrote coverage for the school's Sportsfest as a contributor to The Envergan.",
      "Covered the Mobile Legends Tournament as part of the Sportsfest coverage.",
    ],
    skills: ["Writing", "Publication", "Sports coverage"],
  },
  {
    role: "Department Representative — 4th Year",
    organization: "Computer Science Department",
    period: "A.Y. 2026–2027",
    type: "Student leadership",
    responsibilities: [
      "Served as a fourth-year representative for the Computer Science Department.",
    ],
    skills: ["Student leadership", "Communication"],
  },
  {
    role: "Co-Researcher & Full-Stack Developer",
    organization: "EUSPACE — MSEUF-CI capstone project",
    period: "2026",
    type: "Academic or school project",
    responsibilities: [
      "Project conceptualization, planning and system design.",
      "Theoretical framework development and research paper writing.",
      "Data gathering and requirements analysis.",
      "Frontend and backend development and integration.",
      "Feature implementation, testing and debugging.",
      "Technical documentation.",
    ],
    outcomes: [
      "Approximately 50% of the overall project, shared with one project partner across all major phases.",
    ],
    skills: [
      "Flutter",
      "Dart",
      "Node.js",
      "Express.js",
      "MySQL",
      "Socket.IO",
      "Git",
    ],
  },
  {
    role: "Graphic Designer & Competition Participant",
    organization: "MSEUF-CI / College of Computer Studies and Technology",
    period: "2023–2026",
    type: "Design competitions and school events",
    responsibilities: [
      "Participated in the National Book Week Poster Making Contest (2023).",
      "Entered the IT Day Logo Competition (2025 and 2026) and the Rufous Jaguar Logo Design competition for CCST Sportsfest (2025).",
      "Participated in traditional and digital poster-making competitions across department and college events.",
    ],
    outcomes: [
      "1st Runner-Up — Digital Poster Making, 20th IT Day: A Legacy Coded in Time (2026).",
    ],
    skills: ["Graphic design", "Poster design", "Logo design", "Branding", "Visual communication"],
  },
  {
    role: "Department Graphic Designer",
    organization: "Computer Science Department",
    period: "Various department events",
    type: "Department creative contributions",
    responsibilities: [
      "Designed logos and posters for department events and activities.",
      "Designed department organization shirts and the department uniform.",
    ],
    skills: ["Graphic design", "Visual identity", "Layout design", "Apparel design"],
  },
  {
    role: "Commission Illustrator",
    organization: "Independent — @mioniarchive",
    period: "Ongoing",
    type: "Freelance work",
    responsibilities: [
      "Created paid portrait and character illustration commissions for individual clients.",
    ],
    skills: [
      "Digital illustration",
      "ibis Paint",
      "Character design",
      "Portraiture",
      "Client communication",
    ],
    link: profile.instagram,
  },
];

export const experienceCategories = [
  "Professional Employment",
  "Freelance Work",
  "Commissions",
  "Internships",
  "Academic or School Projects",
  "Student Leadership",
  "Organizations and Memberships",
  "Volunteer Experience",
];

export type EducationEntry = {
  institution: string;
  program: string;
  specialization?: string;
  period?: string;
  graduation?: string;
  recognition?: string;
  coursework?: string[];
  projects?: string[];
};

export const educationEntries: EducationEntry[] = [
  {
    institution: "Manuel S. Enverga University Foundation – Candelaria, Quezon",
    program: "Bachelor of Science in Computer Science",
    period: "2023 – 2027",
    graduation: "Expected 2027",
    projects: [
      "EUSPACE — Forum Web-based Academic Hub with Content and Search Optimization",
    ],
  },
];

export type AchievementEntry = {
  title: string;
  issuer: string;
  date?: string;
  context?: string;
  discipline?: string;
  link?: string;
};

/** Owner-confirmed awards, recognitions and competition participation. */
export const achievementEntries: AchievementEntry[] = [
  {
    title: "Outstanding Project Leader",
    issuer: "MSEUF-CI / NSTP Adviser",
    date: "2024",
    context:
      "Recognized for leadership in the NSTP project, Empowering the Next Generation: Navigating Computer Literacy with Fundamental and Microsoft Applications.",
    discipline: "Leadership / Community Education",
  },
  {
    title: "1st Runner-Up — Digital Poster Making",
    issuer: "20th IT Day: A Legacy Coded in Time — MSEUF-CI",
    date: "2026",
    discipline: "Digital Art / Graphic Design",
  },
  {
    title: "National Book Week Poster Making Contest — Participant",
    issuer: "MSEUF-CI",
    date: "2023",
    discipline: "Graphic Design",
  },
  {
    title: "IT Day Logo Competition — Participant",
    issuer: "MSEUF-CI",
    date: "2025",
    discipline: "Logo Design",
  },
  {
    title: "IT Day Logo Competition — Participant",
    issuer: "MSEUF-CI",
    date: "2026",
    discipline: "Logo Design",
  },
  {
    title: "Rufous Jaguar Logo Design — CCST Sportsfest",
    issuer: "College of Computer Studies and Technology (CCST)",
    date: "2025",
    context: "Logo design competition entry for the CCST Sportsfest.",
    discipline: "Logo Design / Branding",
  },
];

export const achievementCategories = [
  "Awards and Recognition",
  "Academic Achievements",
  "Design and Art Competitions",
  "Programming and Technology Competitions",
  "Hackathons",
  "Certifications",
  "Courses and Training",
  "Seminars and Workshops",
];
