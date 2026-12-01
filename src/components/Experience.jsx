import { EXPERIENCE, EDUCATION } from "../data";
import Window from "./ui/Window";
import Reveal, { SectionHead } from "./ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHead index="02" id="experience" title="experience" sub="Where I've worked and what I've shipped." />

      <div className="grid gap-10 lg:grid-cols-3">
        <ol className="relative space-y-8 border-l border-cyan-400/20 pl-7 lg:col-span-2">
          {EXPERIENCE.map((e, i) => (
            <li key={e.org} className="relative">
              <span className={`absolute -left-[37px] top-6 grid h-4 w-4 place-items-center rounded-full border-2 border-cyan-400 bg-[#070b12] ${e.current ? "shadow-[0_0_14px_rgba(34,211,238,0.9)]" : ""}`}>
                {e.current && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />}
              </span>
              <Reveal delay={i * 0.08}>
                <Window title={`${e.org.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "")}.log`} bodyClass="p-5 md:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-mono text-lg font-bold text-slate-50">{e.role}</h3>
                      <p className="font-mono text-sm text-cyan-300">@ {e.org}</p>
                      {e.client && <p className="mt-0.5 text-xs text-slate-500">{e.client}</p>}
                    </div>
                    <div className="text-right font-mono text-xs">
                      <p className={`rounded-full px-2.5 py-1 ${e.current ? "bg-emerald-400/10 text-emerald-300" : "bg-white/5 text-slate-400"}`}>{e.when}</p>
                      <p className="mt-1 text-slate-500">{e.where}</p>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span className="mt-0.5 font-mono text-emerald-400">+</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {e.tags.map((t) => (
                      <li key={t} className="rounded-md border border-cyan-400/20 bg-cyan-400/5 px-2 py-0.5 font-mono text-xs text-cyan-300">{t}</li>
                    ))}
                  </ul>
                </Window>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <Window title="education.json" bodyClass="p-5 font-mono text-sm">
            <p className="text-slate-500">[</p>
            {EDUCATION.map((ed) => (
              <div key={ed.title} className="my-3 border-l border-violet-400/30 pl-4">
                <p className="text-xs text-amber-300">{ed.when}</p>
                <h3 className="mt-1 font-semibold leading-snug text-slate-100">{ed.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{ed.org}</p>
              </div>
            ))}
            <p className="text-slate-500">]</p>
          </Window>
        </Reveal>
      </div>
    </section>
  );
}
