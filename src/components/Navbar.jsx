import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import profile from "../data/profile";

// Floating pill navbar with a sliding active indicator (21st.dev "tubelight" style).
const navItems = [
  { id: "Home", label: "Home" },
  { id: "About", label: "About" },
  { id: "Experience", label: "Experience" },
  { id: "Portofolio", label: "Projects" },
  { id: "Contact", label: "Contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = "Home";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 ${
          scrolled || open
            ? "border-white/10 bg-[#07041a]/80 shadow-lg shadow-black/30 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#Home" onClick={(e) => go(e, "Home")} className="text-base font-semibold tracking-tight text-white">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
          {navItems.map((item) => (
            <li key={item.id} className="relative">
              <a
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                className={`relative z-10 block rounded-full px-4 py-1.5 text-sm transition-colors ${
                  active === item.id ? "text-white" : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {item.label}
              </a>
              {active === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white/10"
                >
                  <span className="absolute -top-1 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-indigo-400 shadow-[0_0_12px_2px_rgba(129,140,248,0.7)]" />
                </motion.span>
              )}
            </li>
          ))}
        </ul>

        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-[#030014] transition hover:bg-indigo-100 md:inline-flex"
        >
          <Download className="h-4 w-4" /> Resume
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-lg p-2 text-gray-300 hover:bg-white/10 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-5xl rounded-2xl border border-white/10 bg-[#07041a]/95 p-2 backdrop-blur-xl md:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => go(e, item.id)}
              className={`block rounded-xl px-4 py-3 text-base ${
                active === item.id ? "bg-white/10 text-white" : "text-gray-300"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-base font-semibold text-[#030014]"
          >
            <Download className="h-4 w-4" /> Download resume
          </a>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
