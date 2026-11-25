import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "../../data/profile";
import { featured, more } from "../../data/projects";
import { experience } from "../../data/experience";
import { wins } from "../../data/achievements";
import Button from "../ui/Button";
import CodeWindow from "./CodeWindow";
import { GitHubIcon, LinkedInIcon, MailIcon, FileIcon } from "../ui/Icons";

const metrics = [
  { v: profile.education[0].note.replace(/[^\d.]/g, ""), l: "CGPA" },
  { v: String(featured.length + more.length), l: "Projects built" },
  { v: String(experience.length), l: "Internships" },
  { v: String(wins.filter((w) => w.title !== "Participant").length), l: "Hackathon placings" },
];

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "whoami";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-36" aria-labelledby="hero-title">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />

      <div className="mx-auto grid max-w-site items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0 }}
            className="pill pill--pulse mb-6 text-ok"
          >
            <span className="pill__dot" aria-hidden="true" />
            Open to internships
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-2 font-mono text-sm text-txt-2"
          >
            <span className="text-accent">$</span> {text}
            <span className="animate-pulse">_</span>
          </motion.p>
          
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl font-bold tracking-tight text-txt-0 sm:text-5xl md:text-6xl"
          >
            {profile.name}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-3 text-xl font-medium text-txt-1 sm:text-2xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-txt-1"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-2.5"
          >
            <Button href={profile.resume} variant="primary" download ariaLabel="Download resume PDF">
              <FileIcon width={15} height={15} /> Resume
            </Button>
            <Button href={profile.github} ariaLabel="GitHub profile">
              <GitHubIcon width={15} height={15} /> GitHub
            </Button>
            <Button href={profile.linkedin} ariaLabel="LinkedIn profile">
              <LinkedInIcon width={15} height={15} /> LinkedIn
            </Button>
            <Button href={`mailto:${profile.email}`} variant="ghost" ariaLabel="Send email">
              <MailIcon width={15} height={15} /> Email
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4"
          >
            {metrics.map((m) => (
              <div key={m.l} className="flex flex-col">
                <dt className="mt-0.5 text-[0.78rem] text-txt-2">{m.l}</dt>
                <dd className="order-first font-mono text-2xl font-medium tabular-nums text-txt-0">{m.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="min-w-0"
        >
          <CodeWindow />
        </motion.div>
      </div>
    </section>
  );
}
