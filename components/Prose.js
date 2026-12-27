export default function Prose({ title, intro, sections }) {
  return (<div className="mx-auto max-w-3xl px-4 py-12"><h1 className="h2">{title}</h1><p className="mb-8 leading-7 text-slate-600">{intro}</p>
    {sections.map(([h, p]) => <section key={h} className="mb-6"><h2 className="mb-2 text-xl font-semibold text-slate-900">{h}</h2><p className="leading-7 text-slate-600">{p}</p></section>)}</div>);
}
