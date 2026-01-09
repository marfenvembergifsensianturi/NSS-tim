interface Props { badge: string; title: string; desc?: string; }

export default function SectionHeading({ badge, title, desc }: Props) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
      <h4 className="text-blue-600 font-bold tracking-[0.3em] text-xs uppercase">{badge}</h4>
      <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">{title}</h2>
      {desc && <p className="text-slate-500 text-lg leading-relaxed">{desc}</p>}
      <div className="h-1.5 w-20 bg-blue-600 mx-auto rounded-full" />
    </div>
  );
}