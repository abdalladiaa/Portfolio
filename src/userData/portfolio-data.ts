export const portfolioData = {
  meta: {
    version: "1.0.0",
    lastUpdated: "2025-04-30",
  },

  personal: {
    name: "Abdalla Diaa",
    title: "Full-Stack Developer",
    subtitle: "a computer science student at Benha University.",
    tagline: "I build web apps with React and Next.js, and REST APIs with Node.js, Express, and MongoDB.",
    email: "abdallazx009@gmail.com",
    phone: "+201018639402",
    location: "Egypt",
    availableForWork: true,
    avatar: "/abdalla_diaa_profile.JPG",
    resumeUrl: "", // Add a signed-out-tested Drive viewer link here.
  },

  social: {
    linkedin: "https://linkedin.com/in/abdalla-diaa",
    github: "https://github.com/abdalladiaa",
    twitter: "",
    email: "mailto:abdallazx009@gmail.com",
  },

  about: {
    bio: "Full-Stack Developer with one year of experience using JavaScript and TypeScript. I build backend applications with Node.js, Express.js, and MongoDB, and responsive web apps with React and Next.js. My work includes REST APIs, authentication, authorization, middleware, database management, and backend architecture.",
    highlights: [
      "One year of experience with JavaScript and TypeScript",
      "Building responsive applications with React and Next.js",
      "Developing REST APIs with Node.js, Express.js, and MongoDB",
      "Strong CS fundamentals: Algorithms, Data Structures, OOP",
      "Interested in backend and full-stack opportunities",
    ],
  },

  education: [
    {
      id: "edu-1",
      institution: "Benha University",
      degree:
        "Bachelor of Computer and Artificial Intelligence — Computer Science",
      period: "09/2024 – 09/2028",
      location: "Benha, Egypt",
      coursework: [
        "Data Structures",
        "Algorithms",
        "Object-Oriented Programming",
        "C++",
        "JAVA",
        "Artificial Intelligence Fundamentals",
        
      ],
    },
  ],

  courses: [
    {
      id: "course-1",
      name: "Front-End Web Development Track",
      provider: "Route Academy",
      period: "09/2025 – 04/2026",
      topics: [
        "HTML",
        "CSS",
        "Bootstrap",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "TypeScript",
        "Next.js",
      ],
      certificateUrl: "",
    },
    {
      id: "course-2",
      name: "Web Development Workshop",
      provider: "GDG Benha",
      period: "02/2025",
      topics: [],
      certificateUrl: "",
    },
  ],

  internships: [
    {
      id: "internship-petrojet",
      role: "Software & IT Intern",
      company: "Petrojet",
      period: "06/2026 – 07/2026",
      description:
        "Gained exposure to software development, enterprise systems, and IT operations. Explored frontend-backend integration, databases, and networking fundamentals.",
    },
    {
      id: "internship-petrobel",
      role: "Technical Support Intern",
      company: "Petrobel",
      period: "08/2025 – 09/2025",
      description:
        "Gained hands-on exposure to technical support, troubleshooting, and IT operations. Learned to diagnose technical issues and assist users with hardware and software problems.",
    },
  ],

  volunteering: [
    {
      id: "volunteer-science-in-code",
      role: "Technical Front-End Volunteer",
      organization: "Science in Code (SIC)",
      period: "05/2026 – 09/2026",
      location: "Faculty of Science, Benha University",
      description:
        "Enhanced front-end development skills through technical training, teamwork, and collaborative projects.",
    },
  ],

  skills: {
    backend: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "Mongoose" },
      { name: "Redis" },
      { name: "REST APIs" },
      { name: "Authentication & Authorization" },
      { name: "Middleware" },
      { name: "SQL" },
      { name: "PostgreSQL" },
    ],
    frontend: [
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 85 },
      { name: "JavaScript (ES6+)", level: 85 },
      { name: "React", level: 85 },
      { name: "Next.js", level: 80 },
      { name: "TypeScript", level: 75 },
      { name: "Responsive Design", level: 90 },
    ],
    styling: [
      { name: "Tailwind CSS", level: 85 },
      { name: "Bootstrap", level: 80 },
      { name: "Shadcn UI", level: 75 },
      { name: "HeroUI", level: 70 },
      { name: "Figma", level: 65 },
    ],
    stateManagement: [
      { name: "React Query (TanStack)", level: 80 },
      { name: "Redux Toolkit", level: 75 },
      { name: "Context API", level: 85 },
    ],
    toolsWorkflow: [
      { name: "Git & GitHub", level: 85 },
      { name: "AWS" },
      { name: "n8n" },
      { name: "VS Code" },
      { name: "Antigravity" },
      { name: "Axios", level: 85 },
      { name: "React Router", level: 85 },
      { name: "React Hook Form + Zod", level: 80 },
      { name: "NextAuth", level: 70 },
    ],
    softSkills: [
      "Communication",
      "Teamwork",
      "Problem Solving",
      "Time Management",
    ],
    csFundamentals: [
      "Data Structures",
      "Algorithms",
      "OOP",
      "C++",
      "Java",
      "Basic Networking Concepts",
      "Operating Systems",
    ],
  },

  projects: [
    {
      id: "ngl-backend",
      title: "NGL App Backend",
      shortDesc:
        "A REST API for anonymous messaging with user authentication, message management, and Zod API validation. The inbox omits sender IDs, and recipients can request an identity reveal from the sender.",
      tags: ["Node.js", "Express", "MongoDB", "Mongoose", "Redis", "Zod"],
      type: "Backend API",
      category: "Backend",
      liveUrl: null,
      githubUrl: "https://github.com/abdalladiaa/NGL-App-BackEnd-Assignment",
      image: "/assets/projects/ngl-backend.png",
      featured: true,
    },
    {
      id: "proj-1",
      title: "FreshCart — E-commerce Web App",
      shortDesc:
        "Full-featured e-commerce platform with cart, auth, and protected routes.",
      longDesc:
        "Developed a full-featured e-commerce web application with shopping cart, user authentication, and protected routes. Integrates REST APIs using React Query for efficient data fetching and caching. Built with Next.js and NextAuth for seamless SSR and session management.",
      tags: [
        "Next.js",
        "NextAuth",
        "React Query",
        "TypeScript",
        "Tailwind CSS",
      ],
      type: "E-commerce",
      liveUrl: "https://fresh-cart-ruddy-eight.vercel.app",
      githubUrl: "https://github.com/abdalladiaa/FreshCart",
      image: "/assets/projects/freshcart.png",
      featured: true,
      highlights: [
        "Advanced filtering sidebar with React Hook Form and URL params",
        "JWT-based auth with NextAuth v4 Credentials provider",
        "Middleware-based route protection",
        "Efficient caching strategy with React Query",
      ],
    },
    {
      id: "proj-2",
      title: "Social Media Web App",
      shortDesc:
        "Responsive social media app with dynamic content and user interactions.",
      longDesc:
        "Built a responsive social media web application using React and REST APIs. Features include posts feed, comments, optimistic UI updates, infinite scroll with useInfiniteQuery, and suggested friends sidebar.",
      tags: ["React", "REST API", "React Query", "Context API"],
      type: "Social Media",
      liveUrl: "https://social-media-app-eight-roan.vercel.app",
      githubUrl: "https://github.com/abdalladiaa/Social-Media-App",
      image: "/assets/projects/social-media.png",
      featured: true,
      highlights: [
        "Infinite scroll with useInfiniteQuery + IntersectionObserver",
        "Optimistic UI updates for posts and comments",
        "Custom useGenericMutation hook pattern",
        "Component architecture: AddPost, PostCard, AddComment, Posts, SuggestedFriends",
      ],
    },
    {
      id: "proj-3",
      title: "Adasa (عدسة) — Photography Hub",
      shortDesc:
        "A premium photography platform and blog for Arabic-speaking photography enthusiasts.",
      longDesc:
        "Developed a professional photography hub dedicated to educational content and professional techniques. The platform features a high-performance RTL (Right-to-Left) layout, a modern dark-mode UI with glassmorphism effects, and a dynamic categorization system for photography styles like Portrait, Landscape, and Lighting.",
      tags: ["React", "Tailwind CSS", "Framer Motion", "RTL", "Dark Mode"],
      type: "Photography Platform",
      liveUrl: "https://adasa-dun-two.vercel.app/",
      githubUrl: "https://github.com/abdalladiaa/adasa",
      image: "/assets/projects/adasa.png",
      featured: true,
      highlights: [
        "Specialized RTL professional design for Arabic content",
        "Modern Dark Mode UI with seamless Framer Motion animations",
        "Dynamic blog system with category-based filtering",
        "Interactive search and newsletter integration for user engagement",
      ],
    },
    {
      id: "proj-5",
      title: "ContactHub",
      shortDesc:
        "A modern contact management system for organizing and tracking professional connections.",
      longDesc:
        "ContactHub is a functional web application designed to handle CRUD operations for contact management. It features a clean interface for adding, searching, and organizing contacts, built with a focus on efficient DOM manipulation and persistent data handling without the need for complex frameworks.",
      tags: [
        "javascript",
        "Bootstrap",
        "HTML5",
        "CSS3",
        "DOM Manipulation",
      ],
      type: "Web Productivity Tool",
      liveUrl: "https://abdalladiaa.github.io/contacthub/",
      githubUrl: "https://github.com/abdalladiaa/contacthub",
      image: "/assets/projects/contacthub.png",
      featured: true,
      highlights: [
        "Full CRUD functionality for seamless contact organization",
        "Real-time search filtering for instant data retrieval",
        "Persistent data handling and dynamic DOM updates",
        "Clean, responsive UI built with Bootstrap for all device sizes",
      ],
    },
    {
      id: "proj-6",
      title: "EliteHomes",
      shortDesc:
        "A high-end real estate landing page built exclusively with semantic HTML5 and custom CSS3.",
      longDesc:
        "EliteHomes is a professional-grade landing page that demonstrates the power of native web technologies. Built without any external frameworks, libraries, or scripts, it showcases a deep mastery of CSS architecture, custom layouts, and responsive design principles, resulting in a lightweight and lightning-fast user experience.",
      tags: [
        "HTML5",
        "CSS3",
        "Flexbox",
        "CSS Grid",
        "Responsive Design",
      ],
      type: "Static Landing Page",
      liveUrl: "https://abdalladiaa.github.io/EliteHomes",
      githubUrl: "https://github.com/abdalladiaa/EliteHomes",
      image: "/assets/projects/elitehomes.png",
      featured: true,
      highlights: [
        "100% Native CSS implementation with zero external dependencies",
        "Expert use of CSS Grid and Flexbox for complex, multi-column layouts",
        "Fully responsive architecture crafted via custom media queries",
        "Optimized for performance with a focus on clean, semantic HTML structure",
      ],
    },
  ],

  experience: [
    {
      id: "exp-1",
      role: "Media Buyer",
      company: "القادة",
      type: "Part-time",
      period: "Present",
      location: "Egypt",
      description:
        "Managing paid advertising campaigns, comment handling, and post design using Meta Ads Manager and Canva.",
      skills: [
        "Meta Ads Manager",
        "Canva",
        "Copywriting",
        "KPI Analysis",
        "Content Creation",
      ],
    },
  ],

  services: [
    {
      id: "svc-1",
      title: "Frontend Development",
      description:
        "Building modern, responsive web applications using React and Next.js with clean, maintainable code.",
      icon: "code",
    },
    {
      id: "svc-2",
      title: "UI Implementation",
      description:
        "Converting Figma designs into pixel-perfect, responsive interfaces with Tailwind CSS.",
      icon: "layout",
    },
    {
      id: "svc-3",
      title: "Backend Development",
      description:
        "Building REST APIs with Node.js and Express, with MongoDB for data storage and Zod for input validation.",
      icon: "zap",
    },
  ],

  contact: {
    heading: "Let's Work Together",
    subheading:
      "Interested in backend and full-stack internships.",
    email: "abdallazx009@gmail.com",
    preferredContact: "email",
  },

  seo: {
    title: "Abdalla Diaa | Full-Stack Developer",
    description:
      "Computer science student at Benha University building web apps with React and Next.js and REST APIs with Node.js, Express, and MongoDB.",
    keywords: [
      "Full-Stack Developer",
      "Backend Development",
      "Node.js",
      "Express",
      "MongoDB",
      "React Developer",
      "Next.js",
      "TypeScript",
      "Web Developer Egypt",
    ],
    ogImage: "/assets/og-image.png",
  },
};
