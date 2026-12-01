import { useEffect, useState } from "react";
import { FaGithub, FaStar, FaCodeBranch } from "react-icons/fa";
import { GITHUB_USER } from "../data";
import Window from "./ui/Window";
import Tilt from "./ui/Tilt";
import Reveal, { SectionHead } from "./ui/Reveal";

const LANG_COLORS = {
  JavaScript: "#f1e05a", TypeScript: "#3178c6", HTML: "#e34c26", CSS: "#563d7c",
  Python: "#3572a5", Java: "#b07219", "C++": "#f34b7d", C: "#888", Shell: "#89e051",
};

function Card({ src, alt }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <Tilt max={5}>
      <Window title={alt.toLowerCase().replace(/ /g, "-") + ".svg"} bodyClass="p-3">
        <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} className="w-full" />
      </Window>
    </Tilt>
  );
}

export default function Github() {
  const [data, setData] = useState(null); // {user, repos}
  const u = GITHUB_USER;

  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const [user, repos] = await Promise.all([
          fetch(`https://api.github.com/users/${u}`).then((r) => (r.ok ? r.json() : Promise.reject())),
          fetch(`https://api.github.com/users/${u}/repos?per_page=100&sort=updated`).then((r) => (r.ok ? r.json() : Promise.reject())),
        ]);
        if (!dead) setData({ user, repos: repos.filter((r) => !r.fork) });
      } catch { /* API rate-limited or offline: the static cards below still render */ }
    })();
    return () => { dead = true; };
  }, [u]);

  const langs = (() => {
    if (!data) return [];
    const c = {};
    data.repos.forEach((r) => r.language && (c[r.language] = (c[r.language] || 0) + 1));
    const total = Object.values(c).reduce((a, b) => a + b, 0) || 1;
    return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([n, v]) => ({ n, pct: Math.round((v / total) * 100) }));
  })();
  const stars = data ? data.repos.reduce((a, r) => a + r.stargazers_count, 0) : null;
  const top = data ? [...data.repos].sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at)).slice(0, 4) : [];

  const tiles = [
    ["repos", data?.user.public_repos],
    ["followers", data?.user.followers],
    ["stars", stars],
    ["following", data?.user.following],
  ];

  return (
    <section id="github" className="section">
      <SectionHead index="05" id="github" title="github" sub="My open-source activity, pulled live from GitHub." />

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <Card src={`https://github-readme-stats.vercel.app/api?username=${u}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0b111b&title_color=22d3ee&icon_color=4ade80`} alt="GitHub Stats" />
        </Reveal>
        <Reveal delay={0.08}>
          <Card src={`https://streak-stats.demolab.com?user=${u}&theme=tokyonight&hide_border=true&background=0b111b&ring=22d3ee&fire=4ade80&currStreakLabel=22d3ee`} alt="GitHub Streak" />
        </Reveal>
      </div>

      <Reveal className="mt-6">
        <Window title="contributions.svg" bodyClass="p-4 overflow-x-auto">
          <img src={`https://ghchart.rshah.org/22d3ee/${u}`} alt="GitHub contribution graph" loading="lazy" className="mx-auto min-w-[640px] max-w-full" />
        </Window>
      </Reveal>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <Window title="profile-summary.json" bodyClass="p-5">
            <div className="grid grid-cols-2 gap-3">
              {tiles.map(([k, v]) => (
                <div key={k} className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
                  <p className="font-mono text-2xl font-bold text-cyan-300">{v ?? "—"}</p>
                  <p className="font-mono text-xs text-slate-500">{k}</p>
                </div>
              ))}
            </div>
            {langs.length > 0 && (
              <div className="mt-5">
                <div className="flex h-2 overflow-hidden rounded-full bg-white/5">
                  {langs.map((l) => <span key={l.n} style={{ width: `${l.pct}%`, background: LANG_COLORS[l.n] || "#64748b" }} />)}
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-slate-400">
                  {langs.map((l) => (
                    <li key={l.n} className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: LANG_COLORS[l.n] || "#64748b" }} />{l.n} {l.pct}%
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <a href={`https://github.com/${u}`} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5 w-full justify-center">
              <FaGithub /> github.com/{u}
            </a>
          </Window>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-3">
          <Window title="recent-repositories" bodyClass="p-3">
            {top.length === 0 ? (
              <p className="p-4 font-mono text-sm text-slate-500">// repositories load from the GitHub API</p>
            ) : (
              <ul className="divide-y divide-white/5">
                {top.map((r) => (
                  <li key={r.id}>
                    <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="block rounded-lg p-3 transition hover:bg-cyan-400/5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-sm font-semibold text-cyan-300">{r.name}</span>
                        <span className="flex items-center gap-3 font-mono text-xs text-slate-500">
                          <span className="flex items-center gap-1"><FaStar /> {r.stargazers_count}</span>
                          <span className="flex items-center gap-1"><FaCodeBranch /> {r.forks_count}</span>
                        </span>
                      </div>
                      {r.description && <p className="mt-1 text-sm text-slate-400">{r.description}</p>}
                      {r.language && <p className="mt-2 font-mono text-xs text-slate-500">
                        <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: LANG_COLORS[r.language] || "#64748b" }} />{r.language}</p>}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Window>
        </Reveal>
      </div>
    </section>
  );
}
