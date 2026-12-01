import { PROFILE, ABOUT_TEXT, FACTS } from "../data";
import Window from "./ui/Window";
import Tilt from "./ui/Tilt";
import Reveal, { SectionHead } from "./ui/Reveal";

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHead index="01" id="about" title="about" sub="Who I am and what I do." />

      <div className="grid items-start gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <Tilt>
            <Window title="profile.jpg" bodyClass="p-3">
              <img src={PROFILE.photo} alt="Prince Kumar" className="aspect-[4/5] w-full rounded-lg object-cover object-top" />
              <div className="mt-3 flex items-center gap-2 font-mono text-xs text-slate-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> open to opportunities · Patna, India
              </div>
            </Window>
          </Tilt>
        </Reveal>

        <div className="space-y-8 lg:col-span-3">
          <Reveal delay={0.05}>
            <Window title="about.js" bodyClass="p-5 font-mono text-[13px] leading-7 md:text-sm">
              <p><span className="tk-k">const</span> <span className="tk-f">prince</span> = {"{"}</p>
              {FACTS.map(([k, v]) => (
                <p key={k} className="pl-5">
                  <span className="text-sky-300">{k}</span>: <span className="tk-s">&quot;{v}&quot;</span>,
                </p>
              ))}
              <p>{"}"};</p>
              <div className="mt-4 space-y-3 border-t border-white/5 pt-4 font-sans text-[15px] leading-relaxed text-slate-300">
                {ABOUT_TEXT.map((t) => <p key={t}>{t}</p>)}
              </div>
            </Window>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
