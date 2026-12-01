import { FiExternalLink } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { PROJECTS } from "../data";
import Window from "./ui/Window";
import Tilt from "./ui/Tilt";
import Reveal, { SectionHead } from "./ui/Reveal";

function FinanceCover() {
  const bars = [46, 72, 38, 88, 60, 78, 52];
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#241a5c] to-[#0b0f24] p-5">
      <div className="flex items-baseline justify-between font-mono text-xs text-slate-300">
        <span>spending / month</span>
        <span className="text-emerald-300">₹ tracked</span>
      </div>
      <div className="mt-4 flex h-[55%] items-end gap-2">
        {bars.map((h, i) => (
          <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-violet-500 to-cyan-300" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="mt-3 flex gap-2 font-mono text-[10px] text-slate-300">
        {["food", "rent", "travel", "bills"].map((c) => (
          <span key={c} className="rounded-full bg-white/10 px-2 py-0.5">{c}</span>
        ))}
      </div>
    </div>
  );
}

function Media({ p }) {
  return p.cover ? (
    <FinanceCover />
  ) : (
    <img src={p.img} alt={`${p.title} screenshot`} loading="lazy"
         className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]" />
  );
}

function Links({ p }) {
  return (
    <div className="mt-5 flex gap-3">
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2 !text-xs">
          <FiExternalLink /> live demo
        </a>
      )}
      <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2 !text-xs">
        <FaGithub /> source
      </a>
    </div>
  );
}

function Tags({ list }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {list.map((s) => (
        <li key={s} className="rounded-md border border-cyan-400/20 bg-cyan-400/5 px-2 py-0.5 font-mono text-xs text-cyan-300">{s}</li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);
  return (
    <section id="projects" className="section">
      <SectionHead index="04" id="projects" title="projects" sub="Applications I built during my full-stack work — including LLM integration with the Gemini API." />

      <div className="space-y-10">
        {featured.map((p, i) => (
          <Reveal key={p.name}>
            <Tilt max={3}>
              <Window title={`~/projects/${p.name}`} bodyClass={`group grid lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="overflow-hidden border-b border-white/5 lg:border-b-0 lg:border-r">
                  <Media p={p} />
                </div>
                <div className="flex flex-col justify-center p-6 md:p-8">
                  <p className="font-mono text-xs text-emerald-400">featured · {p.sub}</p>
                  <h3 className="mt-1 font-mono text-xl font-bold text-slate-50 md:text-2xl">{p.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                    {p.points.map((t) => (
                      <li key={t} className="flex gap-2.5"><span className="font-mono text-emerald-400">+</span><span>{t}</span></li>
                    ))}
                  </ul>
                  <Tags list={p.stack} />
                  <Links p={p} />
                </div>
              </Window>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 mb-6">
        <p className="font-mono text-sm text-slate-500">// more work</p>
      </Reveal>
      <div className="grid gap-8 md:grid-cols-2">
        {others.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <Tilt max={6}>
              <Window title={`${p.name}/`} bodyClass="group flex flex-col">
                <div className="overflow-hidden border-b border-white/5"><Media p={p} /></div>
                <div className="p-5">
                  <h3 className="font-mono text-lg font-bold text-slate-100">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
                  <Tags list={p.stack} />
                  <Links p={p} />
                </div>
              </Window>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
