import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { Github, Linkedin } from "./SocialIcons";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleSubmit(e) {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          label="Get in touch"
          title="Let's Work Together"
          subtitle="Interested in working together or discussing an opportunity? Feel free to contact me."
        />

        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <div className="space-y-7">
              <h3 className="text-2xl font-bold text-white">
                Contact Information
              </h3>

              <p className="leading-8 text-slate-400">
                I am open to internship opportunities, software development
                collaborations and professional connections.
              </p>

              <div className="flex items-center gap-4">
                <Mail className="text-indigo-400" />
                <span className="text-slate-300">{personalInfo.email}</span>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-indigo-400" />
                <span className="text-slate-300">{personalInfo.location}</span>
              </div>

              <div className="flex gap-5 pt-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github className="text-slate-400 hover:text-white" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="text-slate-400 hover:text-white" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="glass space-y-5 rounded-2xl p-7"
            >
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Your Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-indigo-400"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Your Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-indigo-400"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Message
                </label>
                <textarea
                  required
                  rows="5"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-indigo-400"
                  placeholder="Write your message..."
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-500 py-3 font-semibold text-white transition hover:bg-indigo-600"
              >
                Send Message <Send size={17} />
              </button>

              <p className="text-xs text-slate-500">
                This starter form opens your email application. A backend or
                form service is needed for direct website submissions.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
