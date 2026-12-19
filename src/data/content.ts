// All site copy lives here. Edit text freely; components only read from this file.
export const profile = {
  name: "Yogeshwaran K",
  title:
    "Full Stack Software Developer | React Native | React JS | Java Spring Boot",
  roles: [
    "React Native",
    "React JS",
    "Java Spring Boot",
    "SQL",
    "MongoDB",
    "Razorpay",
    "JWT Auth",
    "REST APIs",
  ],
  location: "Karaikudi, India",
  email: "yogeshgimmy07@gmail.com",
  phone: "6383111439",
  linkedin: "https://linkedin.com/in/yogeswaran-kannan",
  github: "https://github.com/YogeshwaranKannan",
  summary:
    "2+ years building and deploying cross-platform mobile and web apps with React Native, React JS, Java and Spring Boot. Skilled in REST APIs, JWT auth, Razorpay payments, MongoDB, CI/CD with GitHub Actions. Works in Agile/Scrum teams.",
  photo: "/placeholder-profile.jpg", // PLACEHOLDER: add your photo to /public
  resume: "/resume.pdf", // PLACEHOLDER: add your resume PDF to /public
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID", // PLACEHOLDER: Formspree endpoint (or swap for EmailJS)
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const metrics = [
  { value: 35, suffix: "%", label: "application performance improvement" },
  { value: 48, suffix: "%", label: "REST API latency reduction" },
  { value: 285, suffix: "+", label: "automated tests (TurfInstant)" },
  { value: 10000, suffix: "+", label: "movie records surfaced (TRIO)" },
  {
    value: 3,
    suffix: "",
    label: "languages localized (FarmeRich: English, Tamil)",
  },
];

export const experience = [
  {
    role: "Software Developer",
    company: "IntelleSyde Technology, Trichy",
    period: "12/2024 – Present",
    bullets: [
      "Cross-platform mobile apps with React Native + Spring Boot (+35% performance)",
      "Cut REST API latency 48% via caching and query optimization",
      "Scalable backend with JWT auth and GitHub Actions CI/CD",
      "Agile sprints, code reviews, planning, retros",
    ],
  },
];

export const projects = [
  {
    id: "turfinstant",
    name: "TurfInstant",
    subtitle: "Turf Booking Platform",
    link: "https://turfinstant.netlify.app",
    stack: [
      "React JS",
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MongoDB Atlas",
      "Razorpay",
      "Cloudinary",
      "Docker",
      "Swagger",
    ],
    highlights: [
      "3 roles (Player, Guest, Owner)",
      "Live hourly availability calendar",
      "Webhook-verified idempotent Razorpay payments",
      "10-minute slot holds to prevent double booking",
      "Tiered cancellation refunds",
      "Reward points",
      "Automated waitlist with 15-minute pay window and email alerts",
      "Owner dashboard for bookings, earnings and payouts",
      "JWT refresh cookies, login lockout, rate limiting, CSP headers",
      "285+ tests",
    ],
    diagram: [
      ["Client", "Spring Boot API", "MongoDB"],
      ["Razorpay webhook", "Spring Boot API", "Booking confirmed"],
    ],
    media: "/placeholder-turfinstant.jpg", // PLACEHOLDER: screenshot or video
  },
  {
    id: "farmerich",
    name: "FarmeRich",
    subtitle: "E-Commerce & Seller Management App",
    stack: ["React Native CLI", "Spring Boot", "MongoDB", "Razorpay"],
    highlights: [
      "Android + iOS",
      "8 core modules (inventory, products/services, orders, invoices, payments, cart, search, buyer management)",
      "Seller dashboards, sales analytics, reports",
      "Razorpay / UPI / COD",
      "OTP login",
      "English / Tamil / Hindi",
      "Portrait and landscape UI",
    ],
    diagram: [
      ["React Native app", "Spring Boot API", "MongoDB"],
      ["Razorpay / UPI / COD"],
    ],
    media: "/placeholder-farmerich.jpg",
  },
  {
    id: "fittrack",
    name: "FitTrack",
    subtitle: "Fitness app + API",
    stack: [
      "React Native",
      "Spring Boot 3.4",
      "Java 21",
      "MongoDB",
      "Ollama (llama3.1 + llava)",
      "JWT + email OTP",
    ],
    highlights: [
      "Passwordless OTP login",
      "Rotating refresh tokens",
      "12-month workout program",
      "AI assistant and food-photo analysis",
      "Community Q&A",
      "Progress tracking",
      "Rate limiting",
    ],
    diagram: [
      ["React Native app", "Spring Boot API", "MongoDB"],
      ["Spring Boot API", "Ollama (llama3.1 + llava)"],
    ],
    media: "/placeholder-fittrack.jpg",
  },
  {
    id: "trio",
    name: "TRIO Movie+GPT",
    subtitle: "Movie discovery with a GPT assistant",
    stack: ["React JS", "Redux Toolkit", "TMDB API", "OpenAI API"],
    highlights: [
      "10,000+ records",
      "GPT conversational assistant",
      "Caching for 25% faster page loads",
    ],
    diagram: [
      ["React JS + Redux", "TMDB API"],
      ["React JS + Redux", "OpenAI API"],
    ],
    media: "/placeholder-trio.jpg",
  },
];

export const skills = {
  Languages: ["Java", "JavaScript", "SQL"],
  Backend: [
    "Spring Boot",
    "Spring MVC",
    "Spring Security",
    "Spring Data JPA",
    "Spring AI",
    "Hibernate",
    "REST",
    "JWT",
    "Webhooks",
    "Maven",
  ],
  "Frontend/Mobile": [
    "React JS",
    "React Native",
    "Redux Toolkit",
    "NativeWind",
    "Tailwind",
  ],
  Data: ["MongoDB", "MongoDB Atlas", "SQL", "Caching"],
  Integrations: [
    "Razorpay",
    "UPI",
    "Firebase Auth",
    "OpenAI",
    "TMDB",
    "Cloudinary",
    "SMTP",
  ],
  Tools: [
    "Git",
    "GitHub Actions",
    "Docker",
    "Postman",
    "Swagger",
    "IntelliJ",
    "VS Code",
  ],
};

export const education = [
  {
    title: "B.E. Mechatronics",
    place: "Sona College of Technology",
    period: "2020 – 2024",
  },
  {
    title: "HSC Computer Science",
    place: "Sahayamatha Matric. Hr. Sec. School",
    period: "2019 – 2020",
  },
];

export const certifications = [
  "Spring Framework 6 & Spring Boot 3 (Udemy, 2025)",
  "Top performer, Coding Ninjas Java Certification",
  "LeetCode contest rank 5,488 / 28,000+",
];
