import { useEffect, memo, useMemo } from "react";
import {
  FileText,
  Code,
  Award,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import profile from "../data/profile";
import localProjects from "../data/projects";
import localCertificates from "../data/certificates";

const skillGroups = [
  {
    title: "Languages",
    skills: ["C", "C++", "JavaScript", "TypeScript", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Frontend & UI",
    skills: ["React.js", "Next.js", "Tailwind CSS", "shadcn/ui", "Material UI", "Responsive Design"],
  },
  {
    title: "Backend & APIs",
    skills: ["Node.js", "Express.js", "Hono", "FastAPI", "REST API Design", "JWT Authentication", "Role-Based Access Control"],
  },
  {
    title: "Databases & Cloud",
    skills: ["MongoDB", "PostgreSQL", "Prisma ORM", "Vercel", "Cloudflare Workers", "AWS S3", "Docker"],
  },
  {
    title: "AI & LLM Engineering",
    skills: ["RAG", "LangChain", "HuggingFace", "Gradio", "QLoRA Fine-Tuning", "LLM Agents", "Multi-Modal AI", "Google Gemini", "MCP (Model Context Protocol)", "LiteLLM", "LLM Evaluation"],
  },
  {
    title: "Tools & CS Fundamentals",
    skills: ["Git", "GitHub", "GitHub Actions", "CI/CD", "pytest", "Jest", "Postman", "VS Code", "Linux Shell", "DSA", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

// Memoized Components
const Header = memo(() => (
  <div className="text-center lg:mb-8 mb-2 px-[5%]">
    <div className="inline-block relative group">
      <h2
        className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]"
        data-aos="zoom-in-up"
        data-aos-duration="600"
      >
        About Me
      </h2>
    </div>
    <p
      className="mt-2 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-5 h-5 text-purple-400" />
      Transforming ideas into digital experiences
      <Sparkles className="w-5 h-5 text-purple-400" />
    </p>
  </div>
));

const StatCard = memo(
  ({ icon: Icon, color, value, label, description, animation }) => (
    <div
      data-aos={animation}
      data-aos-duration={1300}
      className="relative group"
    >
      <div className="relative z-10 bg-gray-900/50 backdrop-blur-lg rounded-2xl p-6 border border-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl h-full flex flex-col justify-between">
        <div
          className={`absolute -z-10 inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
        ></div>

        <div className="flex items-center justify-between mb-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white/10 transition-transform group-hover:rotate-6">
            <Icon className="w-8 h-8 text-white" />
          </div>
          <span
            className="text-4xl font-bold text-white"
            data-aos="fade-up-left"
            data-aos-duration="1500"
            data-aos-anchor-placement="top-bottom"
          >
            {value}
          </span>
        </div>

        <div>
          <p
            className="text-sm uppercase tracking-wider text-gray-300 mb-2"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-anchor-placement="top-bottom"
          >
            {label}
          </p>
          <div className="flex items-center justify-between">
            <p
              className="text-xs text-gray-400"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-anchor-placement="top-bottom"
            >
              {description}
            </p>
            <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
          </div>
        </div>
      </div>
    </div>
  )
);

const AboutPage = () => {
  // Memoized calculations
  const { totalProjects, totalCertificates } = useMemo(() => {
    const storedProjects = JSON.parse(localStorage.getItem("projects") || "[]");
    const storedCertificates = JSON.parse(
      localStorage.getItem("certificates") || "[]"
    );

    // Prefer local data files when present; fallback to values from localStorage
    const effectiveProjects = (localProjects && localProjects.length) ? localProjects : storedProjects;
    const effectiveCertificates = (localCertificates && localCertificates.length) ? localCertificates : storedCertificates;

    return {
      totalProjects: effectiveProjects.length,
      totalCertificates: effectiveCertificates.length,
    };
  }, []);

  // Optimized AOS initialization
  useEffect(() => {
    const initAOS = () => {
      AOS.init({
        once: false,
      });
    };

    initAOS();

    // Debounced resize handler
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initAOS, 250);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  // Memoized stats data
  const statsData = useMemo(
    () => [
      {
        icon: Code,
        color: "from-[#6366f1] to-[#a855f7]",
        value: totalProjects,
        label: "Total Projects",
        description: "Innovative web solutions crafted",
        animation: "fade-right",
      },
      {
        icon: Award,
        color: "from-[#a855f7] to-[#6366f1]",
        value: totalCertificates,
        label: "Certificates",
        description: "Professional skills validated",
        animation: "fade-up",
      },
    ],
    [totalProjects, totalCertificates]
  );

  return (
    <div
      className="h-auto pb-[10%] text-white overflow-hidden px-[5%] sm:px-[5%] lg:px-[8%] mt-10 sm:mt-0"
      id="About"
    >
      <Header />

      <div className="w-full max-w-7xl mx-auto pt-8 sm:pt-12 relative">
        <div className="mx-auto max-w-5xl">
          <div className="space-y-6 text-center lg:text-left">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
                Hello, I'm
              </span>
              <span
                className="block mt-2 text-gray-200"
                data-aos="fade-right"
                data-aos-duration="1300"
              >
                {profile.name || "Your Name"}
              </span>
            </h2>

            <p
              className="mx-auto max-w-4xl text-base sm:text-lg text-gray-300 leading-relaxed text-left lg:mx-0"
              data-aos="fade-right"
              data-aos-duration="1400"
            >
              {profile.bio ||
                "Short bio about who you are, your focus, and what you build."}
            </p>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              {statsData.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 w-full">
              <a href="#Portofolio" className="w-full sm:w-auto">
                <button
                  data-aos="fade-up"
                  data-aos-duration="800"
                  className="w-full sm:w-auto px-6 py-3 rounded-lg border border-[#a855f7]/50 text-[#a855f7] font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 hover:bg-[#a855f7]/10"
                >
                  <Code className="w-4 h-4 sm:w-5 sm:h-5" /> View Projects
                </button>
              </a>
              {profile.resumeUrl && (
                <a href={profile.resumeUrl} type="application/pdf" className="w-full sm:w-auto">
                  <button
                    data-aos="fade-up"
                    data-aos-duration="900"
                    className="w-full sm:w-auto px-6 py-3 rounded-lg border border-white/10 text-gray-200 font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 hover:bg-white/10"
                  >
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5" /> View Resume
                  </button>
                </a>
              )}
            </div>
          </div>
        </div>

        <div
          className="mt-16 space-y-6"
          data-aos="fade-up"
          data-aos-duration="1200"
        >
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-100">
              Technical Skills
            </h3>
            <p className="mt-2 text-sm sm:text-base text-gray-400">
              A focused stack for building AI-assisted, production-ready web applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-lg border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm"
              >
                <h4 className="mb-4 text-lg font-semibold text-[#a855f7]">
                  {group.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes spin-slower {
          to {
            transform: rotate(360deg);
          }
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
        .animate-pulse-slow {
          animation: pulse 3s infinite;
        }
        .animate-spin-slower {
          animation: spin-slower 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default memo(AboutPage);
