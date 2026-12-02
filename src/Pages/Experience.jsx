import { memo } from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

// Vertical timeline in the style of 21st.dev timeline components.
const EXPERIENCE = [
  {
    company: "Lexicon Group — Multifit Wellness",
    location: "Pune",
    role: "Software Developer",
    period: "Jun 2026 — Present",
    note: "Intern Jun–Sep 2026, full-time from Oct 2026",
    current: true,
    groups: [
      {
        title: "Wellis — Backend & Analytics",
        points: [
          "Build FastAPI services and REST APIs for the Wellis enterprise wellness dashboard.",
          "Write MongoDB aggregation pipelines that power the analytics views.",
        ],
      },
      {
        title: "Wellis — AI Posture Check",
        points: [
          "Built an AI posture check that tells employees how their standing and desk posture is, and what to fix first, from a single phone photo.",
          "Shipped on-device pose models (RTMPose-M, ML Kit) in Flutter with a rate-limited FastAPI scoring service — photos never leave the phone.",
          "Building a RAG advice layer that retrieves ergonomics guidelines and generates cited fixes, gated by LLM evals and token/latency observability.",
        ],
      },
    ],
    tags: ["Python", "FastAPI", "MongoDB", "Flutter", "RTMPose", "RAG", "LLM evals"],
  },
  {
    company: "Envisage Infotech — EduGlow",
    location: "Ahmedabad",
    role: "Full Stack Developer Intern (MERN)",
    period: "Dec 2025 — May 2026",
    groups: [
      {
        points: [
          "Shipped the Node.js/Express backend for a school-management platform serving 500+ active users, with 15% faster data retrieval.",
          "Built PostgreSQL data models and React dashboards that lifted engagement by 20%.",
          "Added role-based access control and workflow automation, cutting admin effort by 10%; owned Vercel deployments.",
        ],
      },
    ],
    tags: ["Node.js", "Express", "React", "PostgreSQL", "RBAC", "Vercel"],
  },
];

const Experience = () => (
  <section id="Experience" className="relative mx-auto max-w-5xl scroll-mt-24 px-5 py-24 sm:px-8">
    <div className="mb-14 text-center">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-300/80">Experience</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Where I&apos;ve worked</h2>
    </div>

    <ol className="relative space-y-10 border-l border-white/10 pl-8 sm:pl-10">
      {EXPERIENCE.map((job, i) => (
        <motion.li
          key={job.company}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          className="relative"
        >
          <span className="absolute -left-[45px] top-1 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#0b0820] sm:-left-[53px]">
            {job.current ? (
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
            ) : (
              <Briefcase className="h-3.5 w-3.5 text-gray-400" />
            )}
          </span>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/20 hover:bg-white/[0.04]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-white sm:text-xl">{job.role}</h3>
              <span className="text-sm text-gray-500">{job.period}</span>
            </div>
            <p className="mt-1 text-sm text-indigo-300">
              {job.company} · {job.location}
            </p>
            {job.note && <p className="mt-1 text-xs text-gray-500">{job.note}</p>}

            <div className="mt-5 space-y-5">
              {job.groups.map((g, gi) => (
                <div key={gi}>
                  {g.title && <h4 className="mb-2 text-sm font-semibold text-gray-200">{g.title}</h4>}
                  <ul className="space-y-2">
                    {g.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-gray-400">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {job.tags.map((t) => (
                <span key={t} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-xs text-gray-300">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.li>
      ))}
    </ol>
  </section>
);

export default memo(Experience);
