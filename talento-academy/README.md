# Talento Academy — Learn, Connect, Grow

**Code Storm 2026 · Talento Website Track**
Solo participant: **Dua Habib — Agentic AI Developer**

Premium tech education, answered instantly. Talento Academy helps students
discover courses and workshops, connect with mentors, and join a learning
community — with a WhatsApp AI Assistant that answers student questions
24/7 so no inquiry is ever missed.

## Features

1. **Academy homepage** — hero, mission, stats, featured workshop, community.
2. **Courses & workshops discovery** — live search plus category and level
   filters over a catalogue of 8 courses and 3 workshops, each with mentor,
   duration, fee and seats left.
3. **Mentors** — 8 mentor profiles with specialisms.
4. **Registration & inquiry system** — validated form; submissions are stored
   in `localStorage` and confirmed instantly on screen.
1. **Innovative feature: WhatsApp AI Assistant (first section after hero)** — a dedicated feature
   section with a **live interactive phone**: type a message or tap a quick
   question and the assistant replies with a typing indicator, timestamps
   and read ticks, answering from real course/workshop data
   instantly with the recommendation, seat help and a reminder promise.
   Benefits: 24/7 instant answers, workshop reminders and step-by-step
   registration help, with a CTA that opens the live assistant demo.
6. **Talento AI Assistant chatbot** — a working widget that answers from
   Talento's own course, fee, workshop and mentor data, recommends a
   beginner path, explains the WhatsApp AI Assistant, and guides students
   to registration.
7. **Responsive design** — mobile-first, works on any device.

## Design

White primary background, lime green accent `#C8FF00`, matte black text and
contrast, Space Grotesk + Inter typography — Talento's premium minimalist
direction.

## Tech stack

- HTML5, CSS3, vanilla JavaScript (no build step, no dependencies)
- `localStorage` for registration storage in this demo
- Deployed as a static site on Vercel

## Run locally

```bash
git clone <your-repo-url>
cd talento-academy
# Option A: just open index.html in a browser
# Option B: serve it
npx serve .
```

Then open the printed local URL (for example `http://localhost:3000`).

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project**.
3. Import the repository.
4. Framework preset: **Other**. No build command, no output directory needed.
5. Click **Deploy**. Vercel gives you a public link judges can open.

Alternatively, drag and drop this folder onto Vercel's deploy page.

## Project structure

```
talento-academy/
├── index.html       # Page structure and sections
├── style.css        # Design system (white / lime #C8FF00 / matte black)
├── script.js        # Catalogue data, search/filter, registration, AI assistant
├── vercel.json      # Static hosting config
├── VIDEO_SCRIPT.md  # 1-minute demo video script
└── README.md
```

## WhatsApp AI Assistant (innovative feature)

Students already live on WhatsApp, so Talento meets them there. The
WhatsApp AI Assistant answers course, fee and workshop questions in
seconds, helps students register, and sends workshop reminders — so no
inquiry is missed, even at midnight. The site demonstrates it with a
live phone demo in that section — visitors type or tap quick questions
and get instant animated replies. The Ask AI widget is likewise animated
(typing dots, suggestion chips, avatar) and answers from the same data.

## How the AI assistant works

The assistant answers only from the structured Talento data in `script.js`
(courses, fees, workshops, mentors), so it never invents prices or dates.
It handles course discovery, fee questions, workshop schedules, mentor
lookup, beginner recommendations and registration guidance, with quick-reply
buttons for the most common questions.

## Demo

See `VIDEO_SCRIPT.md` for the 1-minute demonstration script.
