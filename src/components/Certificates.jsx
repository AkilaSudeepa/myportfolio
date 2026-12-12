import { ArrowUpRight, Award } from "lucide-react";
import { certificates } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Certificates() {
  return (
    <section id="certificates" className="section-padding bg-[#0c1120]">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          label="My achievements"
          title="Certificates"
          subtitle="Courses and professional development achievements."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {certificates.map((certificate) => (
            <Reveal key={certificate.title}>
              <div className="glass flex items-start gap-5 rounded-2xl p-6">
                <Award className="shrink-0 text-indigo-400" size={35} />
                <div className="flex-1">
                  <h3 className="font-bold text-white">{certificate.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">
                    {certificate.provider}
                  </p>
                  <p className="mt-1 text-xs text-indigo-400">
                    {certificate.year}
                  </p>
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm text-indigo-300 hover:text-white"
                  >
                    View Certificate <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
