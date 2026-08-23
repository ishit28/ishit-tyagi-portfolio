export default function SectionLabel({ index, title }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="font-mono text-xs text-amber tracking-widest">FIG. {index}</span>
      <span className="h-px flex-shrink-0 w-8 bg-cyan/40" />
      <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-paper">
        {title}
      </h2>
      <span className="h-px flex-1 bg-cyan/15" />
    </div>
  )
}
