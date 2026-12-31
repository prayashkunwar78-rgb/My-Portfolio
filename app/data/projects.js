export const hotelBooking = {
  slug: "hotel-booking",
  name: "Hotel Booking System",
  category: "Full-Stack MERN Web Application",
  oneLine:
    "A role-based hotel booking platform for customers, hotel owners, and super admins, covering room discovery, booking, verified payment, and notifications.",
  context: "Built during my Web Development Internship at Shreeja Digital Agency",
  period: "6 June 2026 – 14 December 2026",
  access: "Private repository · no public demo URL",
  caseStudyHref: "/projects/hotel-booking",
  techStack: [
    "React.js",
    "JavaScript",
    "Redux Toolkit",
    "Context API",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "REST APIs",
    "MongoDB",
    "Mongoose",
    "JWT",
    "RBAC",
    "eSewa",
    "Cloudflare R2",
    "Resend",
    "Postman",
    "Swagger",
    "Scalar",
    "Vercel",
    "Render",
    "Railway",
  ],
  contributions: [
    "Frontend development for Customer, Hotel Owner, and Super Admin dashboards",
    "Backend REST API development with Node.js and Express.js",
    "MongoDB schema design with Mongoose",
    "JWT authentication and role-based access control",
    "Hotel and room management with search, filtering, sorting, and pagination",
    "Room availability validation and booking workflows",
    "eSewa payment verification, Cloudflare R2 image storage, and Resend email notifications",
    "API testing, debugging, documentation, and deployment",
  ],
  features: [
    {
      title: "JWT authentication & RBAC",
      description:
        "Authentication and role-based authorization separate access across Customer, Hotel Owner, and Super Admin workflows.",
    },
    {
      title: "Three role-specific dashboards",
      description:
        "Dedicated interfaces for Customer, Hotel Owner, and Super Admin workflows: booking rooms, managing properties, and overseeing the platform.",
    },
    {
      title: "Hotel & room management",
      description:
        "Hotel and room data modeled with Mongoose and managed through Express.js REST APIs, including availability control.",
    },
    {
      title: "Search & booking workflow",
      description:
        "Hotel discovery with search, filtering, sorting, and pagination, plus room availability validation during booking.",
    },
    {
      title: "eSewa payment verification",
      description:
        "Payment verification integrated into the booking flow using eSewa, a widely used Nepali digital wallet.",
    },
    {
      title: "Cloudflare R2 & Resend",
      description:
        "Cloudflare R2 for image storage and Resend for email notifications.",
    },
  ],
  architecture: {
    nodes: [
      {
        title: "React.js + Redux Toolkit",
        subtitle: "Customer, Hotel Owner & Super Admin dashboards · Context API",
      },
      {
        title: "Express.js REST API",
        subtitle: "Node.js · JWT authentication · RBAC · Mongoose schemas",
        accent: true,
      },
      {
        title: "MongoDB",
        subtitle: "Users, hotels, rooms & bookings · MongoDB Atlas",
      },
    ],
    integrations: ["eSewa", "Cloudflare R2", "Resend"],
  },
  caseStudy: {
    problem:
      "A hotel booking platform needs to serve three very different users: customers searching for and booking rooms, hotel owners managing rooms and availability, and administrators overseeing users, hotels, and bookings. Each role needs its own interface and access rules, while the booking flow must connect room availability, payment verification, image storage, and email notification in one coherent system.",
    overview:
      "I contributed to the Hotel Booking System as a Web Development Intern at Shreeja Digital Agency. The application uses a React.js Frontend with Redux Toolkit and Context API, an Express.js REST API backed by MongoDB and Mongoose, JWT authentication with role-based access control, and integrations for eSewa, Cloudflare R2, and Resend.",
    role: [
      "Built responsive React.js interfaces and dashboards for Super Admin, Hotel Owner, and Customer roles.",
      "Developed Node.js/Express.js REST APIs and designed MongoDB schemas with Mongoose.",
      "Implemented authentication and role-based authorization.",
      "Developed hotel, room, user, and booking management with search, filtering, sorting, and pagination.",
      "Worked on room availability validation and booking workflows.",
      "Integrated eSewa payment verification, Cloudflare R2 image storage, and Resend email notifications.",
      "Performed API testing and debugging with Postman, Swagger, and Scalar, and contributed to documentation and deployment.",
    ],
    decisions: [
      {
        title: "Three role-specific dashboards",
        text: "Separate React.js interfaces for Customer, Hotel Owner, and Super Admin keep each role's tasks focused, backed by role-based authorization in the API rather than hiding controls in the UI alone.",
      },
      {
        title: "Mongoose schemas + Express.js REST APIs",
        text: "MongoDB data models for users, hotels, rooms, and bookings are exposed through structured REST endpoints, with Redux Toolkit and Context API managing shared client state.",
      },
      {
        title: "External services behind the API",
        text: "eSewa verification, Cloudflare R2 uploads, and Resend notifications are wired into the Backend booking workflow so the Frontend interacts with the application's own endpoints.",
      },
      {
        title: "Documented and testable APIs",
        text: "Postman, Swagger, and Scalar supported API testing and documentation, while Vercel, Render, and Railway were used across deployment.",
      },
    ],
    challenges: [
      {
        title: "Keeping role access consistent across three dashboards",
        context: "Authentication & authorization",
        challenge:
          "Three user roles share parts of the same data while requiring different permissions for hotels, rooms, users, and bookings.",
        approach:
          "Implemented JWT authentication with role-based authorization in the Express.js API and aligned the Customer, Hotel Owner, and Super Admin dashboards with those role boundaries.",
      },
      {
        title: "Connecting availability, booking, and verified payment",
        context: "Booking workflow",
        challenge:
          "The booking flow spans hotel search, room availability, payment, and notification, so each step has to reflect the same booking state.",
        approach:
          "Built search, filtering, sorting, and pagination for discovery, added room availability validation to the booking workflow, integrated eSewa payment verification, and connected Resend email notifications.",
      },
      {
        title: "Handling hotel imagery and email delivery",
        context: "External services",
        challenge:
          "Hotel and room imagery, plus booking emails, are handled outside the core MERN Stack.",
        approach:
          "Used Cloudflare R2 for image storage and Resend for email notifications, integrated alongside the Express.js REST API.",
      },
    ],
    esewaNote:
      "For international visitors: eSewa is a widely used digital wallet and online payment service in Nepal. The project integrates eSewa payment verification so bookings can be confirmed through a locally familiar payment method.",
    futureImprovements: [
      "Publish a public case-study walkthrough and documented screenshots once available.",
      "Expand automated API and UI test coverage around the booking and payment flows.",
      "Add monitoring and error reporting for third-party integrations.",
    ],
    accessNote:
      "The project source repository is private, and no public live demo URL has been provided.",
  },
};

export const featuredProjects = [hotelBooking];
