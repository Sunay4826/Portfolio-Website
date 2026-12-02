import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Github, ArrowRight } from "lucide-react";

// Spotlight card (21st.dev style): a soft glow follows the cursor over the card.
const CardProject = ({ Img, Title, Description, Link: liveLink, Github: repo, TechStack = [], id }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0, on: false });
  const isRepo = liveLink && liveLink.includes("github.com");

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, on: true });
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, on: false }))}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-white/20"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.on ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(129,140,248,0.14), transparent 70%)`,
        }}
      />

      <Link to={`/project/${id}`} className="relative block overflow-hidden border-b border-white/10">
        <img
          src={Img}
          alt={Title}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="relative flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-white">{Title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-400">{Description}</p>

        {TechStack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {TechStack.slice(0, 5).map((t) => (
              <span key={t} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-xs text-gray-300">
                {t}
              </span>
            ))}
            {TechStack.length > 5 && (
              <span className="px-1 py-0.5 text-xs text-gray-500">+{TechStack.length - 5}</span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-5">
          {liveLink && !isRepo && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-[#030014] transition hover:bg-indigo-100"
            >
              Live <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {(repo || isRepo) && (
            <a
              href={repo || liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-sm text-gray-200 transition hover:border-white/30 hover:bg-white/[0.06]"
            >
              <Github className="h-4 w-4" /> Code
            </a>
          )}
          <Link
            to={`/project/${id}`}
            className="ml-auto inline-flex items-center gap-1 text-sm text-gray-400 transition hover:text-white"
          >
            Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CardProject;
