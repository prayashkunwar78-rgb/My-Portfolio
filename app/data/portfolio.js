export const personal = {
  name: "Prayash Kunwar",
  initials: "PK",
  title: "Full-Stack MERN Developer",
  headline: "Building Modern Web Experiences with the MERN Stack.",
  headlineLead: "Building Modern Web Experiences with the ",
  headlineAccent: "MERN Stack.",
  heroIntro:
    "Full-Stack MERN Developer with hands-on internship experience at Shreeja Digital Agency, building responsive React.js interfaces and Node.js, Express.js, and MongoDB-backend applications.",
  location: "Chandragiri, Kathmandu, Nepal",
  locationShort: "Kathmandu, Nepal",
  email: "prayashkunwar78@gmail.com",
  profileImage: "/profile.jpg",
  cv: {
    path: "/prayash-kunwar-cv.pdf",
    filename: "prayash-kunwar-cv.pdf",
  },
};

export const navigation = [
  { label: "Work", href: "#work", id: "work" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "About", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const socialLinks = [
  {
    name: "GitHub",
    label: "GitHub profile",
    href: "https://github.com/prayashkunwar78-rgb",
    icon: "github",
  },
  {
    name: "LinkedIn",
    label: "LinkedIn profile",
    href: "https://www.linkedin.com/in/prayash-kunwar-52a446403/",
    icon: "linkedin",
  },
  {
    name: "Email",
    label: "Email Prayash Kunwar",
    href: "mailto:prayashkunwar78@gmail.com",
    icon: "mail",
  },
];

export const quickMenuGroups = [
  {
    label: "Navigate",
    items: [
      { label: "About Me", href: "#about", icon: "arrow-right" },
      { label: "Experience", href: "#experience", icon: "arrow-right" },
      { label: "Technical Skills", href: "#skills", icon: "arrow-right" },
      { label: "Education", href: "#education", icon: "arrow-right" },
      { label: "Certifications", href: "#certifications", icon: "arrow-right" },
      { label: "Featured Projects", href: "#work", icon: "arrow-right" },
    ],
  },
  {
    label: "Résumé & Profiles",
    items: [
      {
        label: "Download Résumé",
        href: personal.cv.path,
        download: personal.cv.filename,
        icon: "download",
      },
      {
        label: "GitHub",
        href: socialLinks[0].href,
        icon: "github",
        external: true,
      },
      {
        label: "LinkedIn",
        href: socialLinks[1].href,
        icon: "linkedin",
        external: true,
      },
    ],
  },
  {
    label: "Get in Touch",
    items: [
      { label: "Contact Me", href: "#contact", icon: "arrow-right" },
      { label: "Back to Top", href: "#top", icon: "arrow-up" },
    ],
  },
];

export const experience = [
  {
    role: "Web Development Intern",
    organization: "Shreeja Digital Agency",
    period: "6 June 2026 – 14 December 2026",
    type: "Internship",
    bullets: [
      "Developed responsive React.js interfaces and dashboards for Super Admin, Hotel Owner, and Customer roles on the Hotel Booking System.",
      "Built REST APIs with Node.js and Express.js and designed MongoDB schemas with Mongoose.",
      "Implemented JWT authentication and role-based access control.",
      "Built hotel and room management with search, filtering, sorting, pagination, and room availability validation.",
      "Integrated eSewa payment verification, Cloudflare R2 image storage, and Resend email notifications.",
      "Tested and debugged APIs with Postman, Swagger, and Scalar, and contributed to documentation and deployment.",
    ],
  },
  {
    role: "MERN Stack Web Development Training",
    organization: "Shreeja Digital Agency",
    period: "5 December 2025 – 5 June 2026",
    type: "Training",
    bullets: [
      "Completed six months of structured training across the MERN Stack: HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, and MongoDB.",
      "Practiced REST API development and version control with Git and GitHub.",
    ],
  },
];

export const skillGroups = [
  {
    category: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "React Router DOM",
      "Redux Toolkit",
      "Context API",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT", "Refresh Tokens", "RBAC"],
  },
  {
    category: "Database",
    items: ["MongoDB", "Mongoose", "MongoDB Atlas"],
  },
  {
    category: "Tools and Services",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Swagger",
      "Scalar",
      "eSewa",
      "Cloudflare R2",
      "Resend",
      "Vercel",
      "Render",
      "Railway",
    ],
  },
];

export const about = {
  paragraphs: [
    "I am a Full-Stack MERN Developer with six months of structured MERN Stack training and six months of web development internship experience at Shreeja Digital Agency.",
    "My work covers responsive React.js interfaces and Node.js, Express.js, and MongoDB-backed APIs, including authentication, role-based access, booking workflows, eSewa payment verification, cloud image storage, and email notifications.",
  ],
  facts: [
    { label: "Location", value: personal.location },
    {
      label: "Training",
      value: "MERN Stack Web Development · Shreeja Digital Agency",
    },
    {
      label: "Internship",
      value: "Web Development Intern · Shreeja Digital Agency",
    },
  ],
};

export const education = [
  {
    title: "BSc CSIT",
    details: "Tribhuvan University",
    status: "Currently studying · 3rd Year, 5th Semester",
  },
  {
    title: "+2 Science",
    details: "Completed",
    status: null,
  },
];

export const certifications = [
  {
    title: "MERN Stack Web Development Training",
    issuer: "Shreeja Digital Agency",
    period: "5 December 2025 – 5 June 2026",
  },
  {
    title: "Web Development Internship",
    issuer: "Shreeja Digital Agency",
    period: "6 June 2026 – 14 December 2026",
  },
  {
    title: "AI-Powered Social Media Content Creation",
    issuer: "Skill Lab",
    period: "27 July 2026 – 29 July 2026",
  },
  {
    title: "Cybersecurity Boot Camp Completion",
    issuer: "Nepalaya College",
    period: "11 December 2026",
    note: "Completed under the guidance of Prajwal Sagar Bhandari, CEO & Founder of Lumica Labs.",
  },
];

export const contact = {
  heading: "Let's work together.",
  description:
    "Open to full-time roles and remote collaborations. Email is the most reliable way to reach me.",
  email: personal.email,
};

export const seo = {
  title: "Prayash Kunwar | Full-Stack MERN Developer",
  description:
    "Portfolio of Prayash Kunwar, a Full-Stack MERN Developer from Kathmandu, Nepal, featuring the Hotel Booking System built with React.js, Node.js, Express.js, and MongoDB.",
  keywords: [
    "Prayash Kunwar",
    "Full-Stack MERN Developer",
    "React.js Developer",
    "Node.js Developer",
    "Express.js",
    "MongoDB",
    "MERN Stack",
    "Hotel Booking System",
    "Web Developer Nepal",
    "Kathmandu Developer",
  ],
};
