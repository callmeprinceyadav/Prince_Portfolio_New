export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 text-center font-mono text-xs text-slate-500">
      <p>
        <span className="text-slate-600">&lt;/&gt;</span> designed &amp; built by Prince Kumar · React + Three.js ·{" "}
        {new Date().getFullYear()}
      </p>
    </footer>
  );
}
