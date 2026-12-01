// Tiny production server: serves the built site and handles the contact form.
// Messages are always saved to disk; they are also emailed when SMTP_* env vars are set.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import nodemailer from "nodemailer";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
const PORT = Number(process.env.PORT || 8092);
const TO = process.env.CONTACT_TO || "pkryadav9304@gmail.com";
const STORE = process.env.MESSAGES_FILE || path.join(os.homedir(), "portfolio-messages", "messages.jsonl");
fs.mkdirSync(path.dirname(STORE), { recursive: true });

const mailer = process.env.SMTP_HOST && process.env.SMTP_USER
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: (process.env.SMTP_PORT || "465") === "465",
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : null;

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".pdf": "application/pdf", ".json": "application/json", ".ico": "image/x-icon",
};

const hits = new Map(); // ip -> [timestamps]
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const send = (res, code, obj) => {
  res.writeHead(code, { "Content-Type": "application/json" });
  res.end(JSON.stringify(obj));
};

async function contact(req, res) {
  const ip = req.socket.remoteAddress || "?";
  if (limited(ip)) return send(res, 429, { ok: false, error: "Too many messages. Please try again later." });
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 10_000) return send(res, 413, { ok: false, error: "Message too long." });
  }
  let b;
  try { b = JSON.parse(raw); } catch { return send(res, 400, { ok: false, error: "Invalid request." }); }
  const name = String(b.name || "").trim().slice(0, 100);
  const email = String(b.email || "").trim().slice(0, 200);
  const message = String(b.message || "").trim().slice(0, 5000);
  if (b["bot-field"]) return send(res, 200, { ok: true }); // honeypot: pretend success
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res, 400, { ok: false, error: "Please fill in name, a valid email and a message." });

  const entry = { at: new Date().toISOString(), name, email, message };
  fs.appendFileSync(STORE, JSON.stringify(entry) + "\n");
  let emailed = false;
  if (mailer) {
    try {
      await mailer.sendMail({ from: `"Portfolio" <${process.env.SMTP_USER}>`, to: TO, replyTo: `"${name.replace(/["\r\n]/g, "")}" <${email}>`, subject: `Portfolio message from ${name.replace(/[\r\n]/g, " ")}`, text: `From: ${name} <${email}>\n\n${message}` });
      emailed = true;
    } catch (e) { console.error("mail failed:", e.message); }
  }
  console.log(`contact message saved (${emailed ? "emailed" : "stored only"})`);
  send(res, 200, { ok: true, emailed });
}

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    if (url.pathname === "/api/contact") {
      if (req.method !== "POST") return send(res, 405, { ok: false });
      return await contact(req, res);
    }
    if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
    let file = path.join(root, decodeURIComponent(url.pathname));
    if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(root, "index.html");
    const ext = path.extname(file);
    res.writeHead(200, {
      "Content-Type": TYPES[ext] || "application/octet-stream",
      "Cache-Control": file.includes("/assets/") ? "public, max-age=31536000, immutable" : "no-cache",
    });
    fs.createReadStream(file).pipe(res);
  } catch (e) { console.error(e); res.writeHead(500); res.end(); }
}).listen(PORT, "0.0.0.0", () => console.log(`portfolio on :${PORT}, email ${mailer ? "ON" : "OFF (stored to " + STORE + ")"}`));
