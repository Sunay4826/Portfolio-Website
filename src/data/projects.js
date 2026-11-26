// Local projects data. Add or edit entries freely.
// Images should go to /public/projects and be referenced as "/projects/<file>".

const projectOrder = [
  "brochure",
  "calories-tracker",
  "ai-finance-platform",
  "skylynx-flight-booking",
  "movie-recommendation-system",
  "remote-blogging-platform",
  "advanced-pipify",
  "cwg-dbms",
  "todo-app",
];

export const projects = [
  {
    id: "brochure",
    Title: "Brochure",
    Description:
      "Modern web app that transforms public websites into clean, printable brochures with fast flyer and smart RAG modes.",
    Img: "/Portfolio-Website/projects/brochure.svg",
    Link: "https://brochure-pearl-xi.vercel.app",
    Github: "https://github.com/Sunay4826/brochure.git",
    TechStack: [
      "Next.js",
      "TypeScript",
      "Google Gemini",
      "Tailwind CSS",
      "Cheerio",
      "Zod",
      "RAG",
      "Vercel",
    ],
    Features: [
      "Built a RAG pipeline using Gemini and Cheerio that auto-selects relevant sub-pages.",
      "Assembles a large grounded context window and generates structured markdown brochures.",
      "Uses a two-pass LLM flow with system/user prompt separation for link selection and final copy.",
      "Validates smart brochure output with Zod schema handling and deterministic Cheerio fallback.",
      "Hardens user-supplied URLs by blocking private, loopback, and link-local IP ranges.",
      "Runs on Next.js 16 App Router with server-side API routes and print-ready output.",
    ],
  },
  {
    id: "calories-tracker",
    Title: "Calories Tracker",
    Description:
      "AI meal logging for Indian food: log a meal by photo, text or voice and get nutrients grounded in a real Indian food database.",
    Img: "/Portfolio-Website/projects/calories-tracker.jpg",
    Link: "https://github.com/Sunay4826/Calories_Tracker",
    Github: "https://github.com/Sunay4826/Calories_Tracker.git",
    TechStack: [
      "Python",
      "FastAPI",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Google Gemini",
      "MCP",
      "LiteLLM",
      "MongoDB",
      "pytest",
      "Docker",
      "GitHub Actions",
    ],
    Features: [
      "Identifies dishes and portions from a photo, text or voice with structured JSON output from Gemini.",
      "Grounds nutrients in the INDB Indian food database (1,014 dishes, 38 nutrients) and falls back to AI estimates for unreliable rows.",
      "Lets users review and fix a meal before saving, with per-user and consensus-based learning from corrections.",
      "Exposes meal logging, fixes and diary search as Model Context Protocol tools for AI agents.",
      "Adds an LLM evaluation script, per-call telemetry (latency, tokens, cost) and provider switching via LiteLLM.",
      "Ships with signed JWT auth, per-user rate limits, 49 automated tests, a Dockerfile and GitHub Actions CI.",
    ],
  },
  {
    id: "skylynx-flight-booking",
    Title: "SkyLynx - Flight Booking System",
    Description:
      "Responsive travel booking platform for searching flights, viewing featured routes, managing profiles, and exploring recommended flights.",
    Img: "/Portfolio-Website/projects/skylynx.svg",
    Link: "https://skylynx.vercel.app",
    Github: "https://github.com/Sunay4826/Flight_Booking.git",
    TechStack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "React Router",
      "React Hooks",
      "Jest",
      "React Testing Library",
      "Vercel",
    ],
    Features: [
      "Architected a MERN app supporting flight search, seat selection, and booking.",
      "Designed concurrent user roles for admin, agent, and passenger workflows.",
      "Exposed 15+ RESTful API endpoints for JWT authentication, flight search, and booking.",
      "Verified frontend-backend integration through Postman-tested API coverage.",
      "Produced system architecture documentation with UML class and sequence diagrams.",
      "Built a responsive React interface for route discovery, recommendations, FAQs, and profiles.",
    ],
  },
  {
    id: "todo-app",
    Title: "ToDo App (with AI integration)",
    Description:
      "Create, view, and mark todos as done. Integrated AI helper to enhance productivity.",
    Img: "/Portfolio-Website/projects/todo-app.png",
    Link: "https://github.com/Sunay4826/ToDoApp.git",
    TechStack: ["React", "Node", "Express", "CSS"],
  },
  {
    id: "ai-finance-platform",
    Title: "AI Finance Platform",
    Description:
      "AI-powered finance dashboard with insights, tracking, and analytics.",
    Img: "/Portfolio-Website/projects/ai-finance-platform.jpeg",
    Link: "https://ai-finance-platform-imp.vercel.app/",
    Github: "https://github.com/Sunay4826/AI-finance-platform.git",
    TechStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Clerk", "Tailwind CSS", "shadcn/ui", "Google Gemini", "AWS S3", "Vercel"],
    Features: [
      "Tracks transactions and budgets with AI-powered insights through Google Gemini.",
      "Uses intelligent receipt scanning and auto-categorization to reduce manual data entry.",
      "Models type-safe relational schemas with Prisma and PostgreSQL.",
      "Stores receipt images securely in AWS S3 with pre-signed URLs and bucket-level policies.",
      "Protects app flows with Clerk authentication and secured API routes.",
      "Crafts responsive dashboards with Tailwind CSS and shadcn/ui in a serverless architecture.",
    ],
  },
  {
    id: "remote-blogging-platform",
    Title: "Remote Blogging Platform",
    Description:
      "Full-stack blogging platform with posts, comments, likes, bookmarks, and tags.",
    Img: "/Portfolio-Website/projects/ChatGPT Image Feb 8, 2026 at 01_26_08 AM.png",
    Link: "https://blog-sbyr.vercel.app/blogs",
    Github: "https://github.com/Sunay4826/Blog",
    TechStack: [
      "React",
      "Tailwind CSS",
      "Hono",
      "Prisma",
      "PostgreSQL",
      "Cloudflare Workers",
      "Vercel",
    ],
    Features: [
      "Create and publish posts with tagging support.",
      "Engagement features: comments, likes, and bookmarks.",
      "Responsive UI with a modern, cross-device experience.",
      "Secure authentication and server-side validation with Hono.",
      "Prisma + PostgreSQL backend deployed on Cloudflare Workers.",
      "Frontend deployed on Vercel for fast global delivery.",
    ],
  },
  {
    id: "advanced-pipify",
    Title: "Advanced PiPify - Professional Picture-in-Picture Tool",
    Description:
      "Modern multi-window PiP with screen/window/tab/camera capture, themes, settings, and hotkeys.",
    Img: "/Portfolio-Website/projects/pipify.png",
    Link: "https://sunay4826.github.io/pipify_tool-main/",
    TechStack: ["Python", "Streamlit"],
  },
  {
    id: "movie-recommendation-system",
    Title: "Movie Recommendation System",
    Description:
      "Streamlit app offering content-based and collaborative filtering recommendations without external APIs.",
    Img: "/Portfolio-Website/projects/mrs.png",
    Link: "https://movie-recommendation-system86.streamlit.app/",
    TechStack: ["Python", "Streamlit"],
  },
  {
    id: "cwg-dbms",
    Title: "CWG_DBMS",
    Description:
      "A revolutionary approach to managing the Commonwealth Games through a comprehensive database system that streamlines operations, enhances user experience, and elevates the overall event experience.",
    Img: "/Portfolio-Website/projects/Gemini_Generated_Image_dxutl3dxutl3dxut.png",
    Link: "https://github.com/Sunay4826/CWS_DBMS",
    TechStack: ["Database Management", "System Design"],
  },
].sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id));

export default projects;
