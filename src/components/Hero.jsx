import { ArrowUpRight, Code2, Download, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import Reveal from "./Reveal";
import { Github, Linkedin } from "./SocialIcons";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
    >
      <div className="absolute left-[-150px] top-40 h-80 w-80 rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="absolute bottom-10 right-[-100px] h-80 w-80 rounded-full bg-purple-600/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="mb-5 flex items-center gap-3 text-sm font-medium text-indigo-400">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Available for internship opportunities
          </p>

          <h1 className="text-5xl font-extrabold leading-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I'm
            <br />
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <h2 className="mt-5 text-xl font-semibold text-slate-300 sm:text-2xl">
            {personalInfo.role}
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-slate-400">
            {personalInfo.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-full bg-indigo-500 px-7 py-3.5 font-semibold transition hover:-translate-y-1 hover:bg-indigo-600"
            >
              View My Work <ArrowUpRight size={18} />
            </a>

            <a
              href={personalInfo.cv}
              download
              className="flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold transition hover:border-indigo-400 hover:text-indigo-400"
            >
              Download CV <Download size={18} />
            </a>
          </div>

          <div className="mt-9 flex gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github className="text-slate-400 transition hover:text-white" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="text-slate-400 transition hover:text-white" />
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <Mail className="text-slate-400 transition hover:text-white" />
            </a>
          </div>
        </Reveal>

        <Reveal className="flex justify-center">
          <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-indigo-400/30 bg-gradient-to-br from-indigo-500/20 to-purple-500/10 shadow-2xl shadow-indigo-500/10 sm:h-96 sm:w-96">
            <div className="absolute inset-4 rounded-full border border-white/10" />
            <img
              src="/images/abc1.jpeg"
              alt={personalInfo.name}
              className="h-[85%] w-[85%] rounded-full border-4 border-white/10 object-cover object-top"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="absolute bottom-8 right-0 rounded-xl border border-white/10 bg-[#151b2d] px-4 py-3 text-sm text-white shadow-xl">
              <Code2 className="mr-2 inline text-indigo-400" size={18} />
              Developer
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
