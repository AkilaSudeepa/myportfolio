import { User } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className="section-padding bg-[#0c1120]">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          label="Get to know me"
          title="About Me"
          subtitle="A little introduction about my background and interests."
        />

        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <div className="glass rounded-2xl p-8">
              <User size={35} className="mb-5 text-indigo-400" />
              <h3 className="mb-4 text-2xl font-bold text-white">My Journey</h3>
              <p className="leading-8 text-slate-400">
                I am a Computer Science undergraduate at Uva Wellassa University
                of Sri Lanka. I enjoy developing web applications, exploring new
                technologies and solving practical problems through software.
              </p>
              <p className="mt-4 leading-8 text-slate-400">
                My current interests include frontend development, backend
                development, software engineering and computer networking.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="space-y-5">
              {[
                ["Education", "Uva Wellassa University"],
                ["Degree", "BSc (Hons) Computer Science and Technology"],
                ["Location", personalInfo.location],
                ["Career Goal", "Software Engineering Internship"],
              ].map(([label, value]) => (
                <div key={label} className="glass rounded-xl p-5">
                  <p className="text-sm text-indigo-400">{label}</p>
                  <p className="mt-2 font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
