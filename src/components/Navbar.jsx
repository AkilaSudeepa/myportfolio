import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Certificates", "#certificates"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080b14]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-xl font-bold">
          <span className="gradient-text">Akila.</span>
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map(([name, url]) => (
            <a
              key={name}
              href={url}
              className="text-sm text-slate-400 transition hover:text-indigo-400"
            >
              {name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold transition hover:bg-indigo-600 lg:block"
        >
          Let's Talk
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="text-white lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-[#0b1020] p-6 lg:hidden">
          {links.map(([name, url]) => (
            <a
              key={name}
              href={url}
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-indigo-400"
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
