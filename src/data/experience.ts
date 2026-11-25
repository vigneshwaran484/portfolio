import type { Experience } from "../types";

export const experience: Experience[] = [
  {
    company: "Toeddro Adventures Pvt. Ltd.",
    role: "AI Automation & Data Science Intern",
    period: "Apr–Jul 2026",
    location: "Remote",
    bullets: [
      "Built a resumable three-stage lead pipeline in Python: search-based URL discovery, operator-site scraping, then domain-level dedup and phone/service normalisation. It collected roughly 450 unique adventure-operator leads for the ops team.",
      "Built Swift Mailer, a Node.js/Nodemailer outreach tool with CSV recipient import, an SMTP connection check, configurable send delays to stay under rate limits, and an abort switch.",
    ],
    stack: ["Python", "Requests", "BeautifulSoup", "Node.js", "Nodemailer"],
  },
  {
    company: "ATRIBS Global Technology Solutions",
    role: "Application Development Intern",
    period: "Jun–Jul 2025 · Dec 2025–Jan 2026",
    location: "Second term offered on merit",
    bullets: [
      "Built Police Akka as two Flutter apps: a citizen Android app (phone-OTP login, one-tap SOS with location, incident reports with photo, video and audio evidence) and a Flutter Web police dashboard (live SOS alerts, severity-sorted incidents, evidence archive, query replies).",
      "Backed both apps with Supabase: Postgres tables, Realtime streams that push new SOS alerts and incidents to the dashboard, and Storage for evidence files. Firebase handles the phone-OTP login.",
      "Added a Groq-hosted Llama 3.3 assistant for police-service and app guidance, with chat logs visible to officers on the dashboard.",
      "Presented the system architecture to industry mentors during the second term.",
    ],
    stack: ["Flutter", "Dart", "Supabase", "Firebase Auth", "Groq"],
  },
];
