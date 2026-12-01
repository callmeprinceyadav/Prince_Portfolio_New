import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import { PROFILE, SOCIAL } from "../data";
import Window from "./ui/Window";
import Reveal, { SectionHead } from "./ui/Reveal";

export default function Contact() {
  const [state, setState] = useState("idle"); // idle | sending | ok | error
  const [errMsg, setErrMsg] = useState("");

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);
    setState("sending");
    try {
      // 1) own server (/api/contact)  2) Netlify Forms when hosted on Netlify
      let ok = false;
      try {
        const r = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(fd)),
        });
        ok = r.ok;
        if (r.status === 429 || r.status === 400) throw new Error((await r.json()).error);
      } catch (err) {
        if (err.message && !/fetch|Failed|JSON|Unexpected/i.test(err.message)) throw err;
      }
      if (!ok) {
        const r = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(fd).toString(),
        });
        ok = r.ok;
      }
      if (!ok) throw new Error("Couldn't send.");
      form.reset();
      setState("ok");
      setErrMsg("");
    } catch (err) {
      setErrMsg(err.message || "");
      setState("error");
    }
    setTimeout(() => setState("idle"), 7000);
  }

  return (
    <section id="contact" className="section">
      <SectionHead index="06" id="contact" title="contact" sub="Hiring, collaborating or just saying hi? Send a message and I'll reply." />

      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal>
          <Window title="contact.sh" bodyClass="p-5 font-mono text-sm leading-8">
            <p><span className="text-emerald-400">$</span> whoami</p>
            <p className="pl-4 text-slate-300">{PROFILE.name} — Software Engineer · Cloud & Backend Infrastructure</p>
            <p><span className="text-emerald-400">$</span> echo $EMAIL</p>
            <p className="pl-4"><a className="text-cyan-300 hover:underline" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></p>
            <p><span className="text-emerald-400">$</span> echo $LOCATION</p>
            <p className="pl-4 text-slate-300">{PROFILE.location}</p>
            <p><span className="text-emerald-400">$</span> cat links.txt</p>
            {SOCIAL.map((s) => (
              <p key={s.label} className="pl-4">
                <span className="text-slate-500">{s.label.padEnd(10, " ").replace(/ /g, " ")}</span>
                <a className="text-cyan-300 hover:underline" href={s.href} target="_blank" rel="noopener noreferrer">{s.handle}</a>
              </p>
            ))}
            <p><span className="text-emerald-400">$</span> <span className="cursor" /></p>
          </Window>
        </Reveal>

        <Reveal delay={0.08}>
          <Window title="send-message.js" bodyClass="p-5">
            <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit} className="space-y-4">
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden"><label>Leave empty: <input name="bot-field" /></label></p>
              <label className="block">
                <span className="field-label">name</span>
                <input className="field" type="text" name="name" required placeholder="Your name" />
              </label>
              <label className="block">
                <span className="field-label">email</span>
                <input className="field" type="email" name="email" required placeholder="you@example.com" />
              </label>
              <label className="block">
                <span className="field-label">message</span>
                <textarea className="field resize-none" name="message" rows={5} required placeholder="Tell me about your project…" />
              </label>
              <button type="submit" disabled={state === "sending"} className="btn-primary w-full justify-center disabled:opacity-60">
                <FaPaperPlane /> {state === "sending" ? "sending…" : "send()"}
              </button>
              {state === "ok" && <p className="font-mono text-sm text-emerald-400" role="status">✔ Message sent — thanks, I&apos;ll get back to you soon.</p>}
              {state === "error" && (
                <p className="font-mono text-sm text-red-400" role="alert">
                  ✖ {errMsg || "Couldn't send."} You can also email me at {PROFILE.email}.
                </p>
              )}
            </form>
          </Window>
        </Reveal>
      </div>
    </section>
  );
}
