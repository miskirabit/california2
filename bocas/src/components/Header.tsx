export function Header() {
  return (
    <header className="max-w-[1320px] mx-auto mb-4 flex items-center justify-between gap-4 flex-wrap">
      <div>
        <div className="text-[0.68rem] tracking-[0.18em] uppercase text-[var(--accent)] font-bold mb-1">
          Laboratorio de formas
        </div>
        <h1 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight">
          <span className="bg-gradient-to-r from-white to-[#ff254e] bg-clip-text text-transparent">
            BUCLE
          </span>
          {' '}— Creador de bocas
        </h1>
        <p className="text-[var(--muted)] text-sm max-w-[720px] mt-1">
          Combina labios y dientes con el lenguaje gráfico de{' '}
          <b className="text-white">BOCAS</b>,{' '}
          <b className="text-white">DIENTES</b>,{' '}
          <b className="text-white">LIP</b> y{' '}
          <b className="text-white">ALLTO</b>. Elige un estilo, personalízalo y descárgalo.
        </p>
      </div>
      <div className="inline-flex items-center gap-1.5 bg-[#1f1f26] border border-[var(--border)] px-3 py-1.5 rounded-full text-xs text-[var(--muted)]">
        <b className="text-white">SVG SÓLIDO</b> • listo para editar y exportar
      </div>
    </header>
  );
}
