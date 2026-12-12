import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="mx-auto max-w-5xl">
        <SectionTitle label="My academic background" title="Education" />

        <div className="relative border-l border-indigo-500/40 pl-8">
          {education.map((item) => (
            <Reveal key={item.institution}>
              <div className="relative mb-8 rounded-2xl glass p-7">
                <span className="absolute -left-[38px] top-8 h-4 w-4 rounded-full border-4 border-[#080b14] bg-indigo-400" />
                <GraduationCap className="mb-4 text-indigo-400" size={30} />
                <p className="text-sm text-indigo-400">{item.period}</p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  {item.qualification}
                </h3>
                <p className="mt-2 text-slate-300">{item.institution}</p>
                <p className="mt-4 leading-7 text-slate-400">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
