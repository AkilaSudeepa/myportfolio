import Reveal from "./Reveal";

export default function SectionTitle({ label, title, subtitle }) {
  return (
    <Reveal className="mb-14 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-indigo-400">
        {label}
      </p>
      <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">{subtitle}</p>
      )}
    </Reveal>
  );
}
