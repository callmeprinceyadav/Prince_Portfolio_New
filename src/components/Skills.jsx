import { SKILL_GROUPS } from "../data";
import Window from "./ui/Window";
import Tilt from "./ui/Tilt";
import Reveal, { SectionHead } from "./ui/Reveal";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHead index="03" id="skills" title="skills" sub="The stack I build and operate with — from the browser to the server to the cloud." />

      <div className="grid gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06}>
            <Tilt max={5}>
              <Window title={`~/${g.title.toLowerCase().replace(/ & /g, "-")}`} bodyClass="p-5">
                <p className="font-mono text-sm text-slate-500">
                  <span className="text-emerald-400">$</span> {g.cmd}
                </p>
                <ul className={`mt-4 grid grid-cols-3 gap-3 ${g.items.length % 4 === 0 ? "sm:grid-cols-4" : ""}`}>
                  {g.items.map((s) => (
                    <li key={s.name} className="skill-chip">
                      <span className="grid h-11 w-11 place-items-center rounded-lg bg-white/95 p-2">
                        <img src={s.img} alt="" loading="lazy" className="h-full w-full object-contain" />
                      </span>
                      <span className="text-center font-mono text-xs text-slate-300">{s.name}</span>
                    </li>
                  ))}
                </ul>
                {g.note && (
                  <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-white/5 pt-4">
                    {g.note.map((n) => (
                      <li key={n} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-400">{n}</li>
                    ))}
                  </ul>
                )}
              </Window>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
