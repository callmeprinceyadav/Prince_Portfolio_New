// An editor/terminal-style window frame used across the site.
export default function Window({ title, children, className = "", bodyClass = "" }) {
  return (
    <div className={`win ${className}`}>
      <div className="win-bar">
        <span className="dot bg-[#ff5f57]" />
        <span className="dot bg-[#febc2e]" />
        <span className="dot bg-[#28c840]" />
        <span className="win-title">{title}</span>
      </div>
      <div className={bodyClass}>{children}</div>
    </div>
  );
}
