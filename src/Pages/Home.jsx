import { memo, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import profile from "../data/profile";

// Hero inspired by 21st.dev "spotlight" heroes: content is visible immediately,
// a soft light follows the cursor, and a tech marquee runs underneath.

const STATS = [
  { value: "1 yr", label: "Industry experience" },
  { value: "400+", label: "DSA problems solved" },
  { value: "1,900", label: "Max contest rating" },
  { value: "5★", label: "HackerRank problem solving" },
];

const STACK = [
  "Python", "FastAPI", "Node.js", "Express", "React", "Next.js", "TypeScript",
  "MongoDB", "PostgreSQL", "Docker", "AWS S3", "GitHub Actions", "Flutter",
  "RAG", "LLM Evals", "MCP Agents", "LiteLLM", "Gemini", "OpenAI",
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" },
});

const Marquee = memo(() => (
  <div className="relative mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
    <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
      {[...STACK, ...STACK].map((tech, i) => (
        <span
          key={i}
          className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-gray-300"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
));

const Home = () => {
  const ref = useRef(null);
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mx}px ${my}px, rgba(129,140,248,0.12), transparent 70%)`;

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <section
      id="Home"
      ref={ref}
      onMouseMove={onMove}
      className="relative min-h-screen overflow-hidden bg-[#030014]"
    >
      <motion.div className="pointer-events-none absolute inset-0 z-0" style={{ background: spotlight }} />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 pb-12 pt-28 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left */}
          <div>
            <motion.a
              {...fadeUp(0)}
              href="#Contact"
              className="group inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 text-xs font-medium text-emerald-300 sm:text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to new roles
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </motion.a>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              I build <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">AI-powered backends</span> that ship to real users.
            </motion.h1>

            <motion.p {...fadeUp(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
              {profile.hero.subheadline}
            </motion.p>

            <motion.div {...fadeUp(0.2)} className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{profile.location}</span>
              <span>Software Developer · Lexicon Group</span>
            </motion.div>

            <motion.div {...fadeUp(0.26)} className="mt-8 flex flex-wrap gap-3">
              <a
                href="#Portofolio"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#030014] transition hover:bg-indigo-100"
              >
                View projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
              <div className="flex items-center gap-1 pl-1">
                {[
                  { href: profile.socials.github, Icon: Github, label: "GitHub" },
                  { href: profile.socials.linkedin, Icon: Linkedin, label: "LinkedIn" },
                  { href: `mailto:${profile.email}`, Icon: Mail, label: "Email" },
                ].map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="rounded-xl p-3 text-gray-400 transition hover:bg-white/[0.06] hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[340px] lg:max-w-[380px]"
          >
            <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/25 via-violet-500/15 to-cyan-400/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-2">
              <img
                src="/Portfolio-Website/profile.jpg"
                alt={profile.name}
                className="aspect-[4/5] w-full rounded-[1.6rem] object-cover"
              />
            </div>
            <div className="absolute -left-4 top-10 rounded-xl border border-white/10 bg-[#0b0820]/90 px-3 py-2 text-xs text-gray-200 shadow-xl backdrop-blur">
              ⚡ FastAPI · MongoDB
            </div>
            <div className="absolute -right-3 bottom-14 rounded-xl border border-white/10 bg-[#0b0820]/90 px-3 py-2 text-xs text-gray-200 shadow-xl backdrop-blur">
              🧠 RAG · LLM evals
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.dl
          {...fadeUp(0.34)}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-[#05021a] px-5 py-5">
              <dt className="text-xs text-gray-500">{s.label}</dt>
              <dd className="mt-1 text-2xl font-semibold text-white">{s.value}</dd>
            </div>
          ))}
        </motion.dl>

        <Marquee />
      </div>
    </section>
  );
};

export default memo(Home);
