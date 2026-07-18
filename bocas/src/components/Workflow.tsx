export function Workflow() {
  const steps = [
    { num: 1, title: 'Elige una referencia', desc: 'Empieza con una forma del repo', active: true },
    { num: 2, title: 'Personaliza', desc: 'Ajusta boca, dientes y color', active: false },
    { num: 3, title: 'Exporta', desc: 'Descarga SVG o PNG', active: false },
  ];

  return (
    <div className="max-w-[1320px] mx-auto mb-4 grid grid-cols-1 md:grid-cols-3 gap-2">
      {steps.map((step, idx) => (
        <div
          key={idx}
          className={`flex items-center gap-2.5 px-3 py-2.5 border rounded-[13px] bg-[rgba(24,24,28,0.74)] text-sm ${
            step.active
              ? 'border-[rgba(255,37,78,0.45)] text-[#ddd]'
              : 'border-[var(--border)] text-[var(--muted)]'
          }`}
        >
          <span
            className={`grid place-items-center flex-shrink-0 w-6 h-6 rounded-full text-white font-bold text-xs ${
              step.active ? 'bg-[var(--accent)]' : 'bg-[#2b2b33]'
            }`}
          >
            {step.num}
          </span>
          <span>
            <strong className="block">{step.title}</strong>
            <span className="text-xs opacity-80">{step.desc}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
