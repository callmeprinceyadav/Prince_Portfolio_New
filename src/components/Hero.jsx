import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaDownload } from "react-icons/fa";
import { PROFILE, SOCIAL, HERO_STATS } from "../data";
const Scene = lazy(() => import("../three/Scene"));

const ICONS = { GitHub: FaGithub, LinkedIn: FaLinkedin, Instagram: FaInstagram };

function useTyper(words) {
  const [text, setText] = useState("");
  useEffect(() => {
    let w = 0, c = 0, del = false, t;
    const tick = () => {
      const word = words[w];
      c += del ? -1 : 1;
      setText(word.slice(0, c));
      let ms = del ? 35 : 75;
      if (!del && c === word.length) { del = true; ms = 1600; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; ms = 350; }
      t = setTimeout(tick, ms);
    };
    t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

export default function Hero() {
  const role = useTyper(PROFILE.roles);
  const box = useRef(null);
  const [visible, setVisible] = useState(true);

  // pause the WebGL loop when the hero is scrolled out of view
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="home" ref={box} className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_45%,rgba(34,211,238,0.10),transparent)]" />

      <div className="absolute inset-0 opacity-30 lg:opacity-100" aria-hidden>
        <Suspense fallback={null}><Scene active={visible} /></Suspense>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/5 px-3 py-1 font-mono text-xs text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Software Engineer @ {PROFILE.company}
          </p>
          <p className="mt-5 font-mono text-lg text-cyan-400 md:text-xl">&gt; Hi, I&apos;m</p>
          <h1 className="mt-1 font-mono text-5xl font-extrabold leading-[1.05] text-slate-50 md:text-7xl">
            Prince<br />
            <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              Kumar
            </span>
          </h1>

          <p className="mt-6 font-mono text-lg md:text-xl">
            <span className="text-violet-400">const</span> <span className="text-sky-300">role</span>{" "}
            <span className="text-slate-500">=</span> <span className="text-emerald-300">&quot;{role}</span>
            <span className="cursor" />
            <span className="text-emerald-300">&quot;</span>
            <span className="text-slate-500">;</span>
          </p>

          <p className="mt-5 max-w-md leading-relaxed text-slate-400">{PROFILE.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">view_projects()</a>
            <a href={PROFILE.resume} download="Prince_Kumar_Resume.pdf" className="btn-ghost">
              <FaDownload /> resume.pdf
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {HERO_STATS.map((x) => (
              <div key={x.label}>
                <dt className="font-mono text-2xl font-bold text-cyan-300">{x.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-slate-500">{x.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex items-center gap-4 text-xl text-slate-500">
            {SOCIAL.map((s) => {
              const Icon = ICONS[s.label];
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                   className="transition hover:-translate-y-0.5 hover:text-cyan-300">
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 font-mono text-xs text-slate-600 md:block">
        scroll ↓
      </a>
    </section>
  );
}
