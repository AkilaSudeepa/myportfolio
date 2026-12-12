import { Code2 } from "lucide-react";
import { skills } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          label="What I work with"
          title="Technical Skills"
          subtitle="Technologies and tools I have worked with during my studies and projects."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <Reveal key={group.category}>
              <div className="glass h-full rounded-2xl p-7 transition hover:-translate-y-1 hover:border-indigo-400/40">
                <div className="mb-5 flex items-center gap-3">
                  <Code2 className="text-indigo-400" size={25} />
                  <h3 className="text-lg font-bold text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
