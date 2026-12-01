// eslint-disable-next-line no-unused-vars -- used as <motion.div>
import { motion } from "framer-motion";

export default function Reveal({ children, delay = 0, y = 28, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ index, id, title, sub }) {
  return (
    <Reveal className="mb-14">
      <p className="font-mono text-sm text-cyan-400">
        <span className="text-slate-500">{index}.</span> // {id}
      </p>
      <h2 className="mt-2 font-mono text-3xl font-bold text-slate-100 md:text-5xl">
        <span className="text-violet-400">const</span> {title} <span className="text-slate-500">=</span>{" "}
        <span className="text-emerald-400">()</span> <span className="text-slate-500">=&gt;</span>
      </h2>
      {sub && <p className="mt-4 max-w-2xl text-slate-400">{sub}</p>}
    </Reveal>
  );
}
