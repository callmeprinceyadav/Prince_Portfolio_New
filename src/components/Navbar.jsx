import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { PROFILE } from "../data";

const LINKS = [
  ["home", "home"],
  ["about", "about"],
  ["experience", "experience"],
  ["skills", "skills"],
  ["projects", "projects"],
  ["github", "github"],
  ["contact", "contact"],
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      el && io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#070b12]/75 backdrop-blur-md">
      <div className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-cyan-400 to-emerald-400" style={{ width: `${progress}%` }} />
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 font-mono text-sm">
        <a href="#home" className="text-slate-100">
          <span className="text-emerald-400">~/</span>prince<span className="text-cyan-400">.dev</span>
          <span className="cursor ml-0.5" />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map(([id, label], i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  active === id ? "bg-cyan-400/10 text-cyan-300" : "text-slate-400 hover:text-slate-100"
                }`}
              >
                <span className="text-slate-600">0{i + 1}.</span> {label}
              </a>
            </li>
          ))}
          <li>
            <a href={PROFILE.resume} download="Prince_Kumar_Resume.pdf" className="btn-ghost ml-2 !py-1.5">
              resume.pdf
            </a>
          </li>
        </ul>

        <button className="text-2xl text-slate-200 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      {open && (
        <ul className="border-t border-white/5 bg-[#070b12] px-5 py-3 font-mono text-sm md:hidden">
          {LINKS.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2.5 text-slate-300">
                <span className="text-slate-600">0{i + 1}.</span> {label}
              </a>
            </li>
          ))}
          <li>
            <a href={PROFILE.resume} download="Prince_Kumar_Resume.pdf" className="block py-2.5 text-emerald-400">
              ↓ resume.pdf
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
