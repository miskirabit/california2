import { ViewMode } from '../../types/mouth';

interface ExportPanelProps {
  onExport: (type: ViewMode) => void;
  onExportPNG: () => void;
  onSaveLocal: () => void;
}

export function ExportPanel({ onExport, onExportPNG, onSaveLocal }: ExportPanelProps) {
  return (
    <div className="bg-[var(--panel-2)] border border-[var(--border)] rounded-[14px] p-3 animate-panel-in">
      <div className="flex items-center gap-2 mb-3 font-bold text-sm">
        <div className="w-[26px] h-[26px] rounded-full grid place-items-center text-base bg-[#3a3a44] text-white">
          ↓
        </div>
        <span>EXPORTAR SVG SÓLIDO</span>
        <span className="ml-auto text-[0.52rem] tracking-[0.12em] text-[#666] font-bold">
          AJUSTES
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => onExport('boca')}
          className="border-0 rounded-xl px-3.5 py-2.5 font-semibold text-sm cursor-pointer flex items-center justify-center gap-1.5 transition-all bg-[var(--panel-2)] text-[#ccc] border border-[var(--border)] hover:bg-[#2a2a33] hover:border-[var(--border-2)]"
        >
          💋 BOCA
        </button>
        <button
          onClick={() => onExport('dientes')}
          className="border-0 rounded-xl px-3.5 py-2.5 font-semibold text-sm cursor-pointer flex items-center justify-center gap-1.5 transition-all bg-[var(--panel-2)] text-[#ccc] border border-[var(--border)] hover:bg-[#2a2a33] hover:border-[var(--border-2)]"
        >
          🦷 DIENTES
        </button>
        <button
          onClick={() => onExport('ambos')}
          className="col-span-2 border-0 rounded-xl px-3.5 py-2.5 font-semibold text-sm cursor-pointer flex items-center justify-center gap-1.5 transition-all bg-[var(--accent)] text-white shadow-[0_6px_18px_rgba(255,37,78,0.35)] hover:bg-[var(--accent-2)] hover:-translate-y-0.5"
        >
          ↓ BOCA COMPLETA
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-2.5">
        <button
          onClick={onExportPNG}
          className="border-0 rounded-xl px-3.5 py-2 font-semibold text-xs cursor-pointer flex items-center justify-center gap-1.5 transition-all bg-[var(--panel-2)] text-[#ccc] border border-[var(--border)] hover:bg-[#2a2a33] hover:border-[var(--border-2)]"
        >
          PNG snapshot
        </button>
        <button
          onClick={onSaveLocal}
          className="border-0 rounded-xl px-3.5 py-2 font-semibold text-xs cursor-pointer flex items-center justify-center gap-1.5 transition-all bg-[var(--panel-2)] text-[#ccc] border border-[var(--border)] hover:bg-[#2a2a33] hover:border-[var(--border-2)]"
        >
          💾 Guardar local
        </button>
      </div>

      <p className="text-[0.68rem] text-[var(--muted)] mt-2 leading-snug">
        Atajos:{' '}
        <span className="font-mono text-[0.65rem] bg-[#222] px-1.5 py-0.5 rounded border border-[#333] text-[#777]">
          R
        </span>{' '}
        aleatorio,{' '}
        <span className="font-mono text-[0.65rem] bg-[#222] px-1.5 py-0.5 rounded border border-[#333] text-[#777]">
          Esc
        </span>{' '}
        reset, arrastra puntas rojas.
      </p>
    </div>
  );
}
