# Prince Kumar — Portfolio

Developer portfolio built with **React 19, Vite, Tailwind CSS, Framer Motion and three.js (react-three-fiber)**.
Sections: Hero (3D scene) · About · Experience · Skills · Projects · GitHub (live data) · Contact.

## Run

```bash
npm install
npm run dev        # development
npm run build      # production build -> dist/
npm start          # serve dist/ + contact API on $PORT (default 8092)
```

## Content
All text, links and project data live in [`src/data.js`](src/data.js). Replace `src/assets/resume.pdf` to update the résumé download.

## Contact form
- `POST /api/contact` (see [`server/index.js`](server/index.js)) validates input, rate-limits, saves to `~/portfolio-messages/messages.jsonl`
  and emails the message when `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (and optionally `CONTACT_TO`) are set.
- On Netlify the form falls back to Netlify Forms automatically.
