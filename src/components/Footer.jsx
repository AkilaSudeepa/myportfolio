import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { Github, Linkedin } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0c1120] px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>

        <div className="flex gap-5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github className="text-slate-400 hover:text-white" size={20} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin className="text-slate-400 hover:text-white" size={20} />
          </a>
          <a href="#home" aria-label="Back to top">
            <ArrowUpRight className="text-slate-400 hover:text-white" size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
