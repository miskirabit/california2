import { MouthParams, ViewMode } from '../types/mouth';
import { PreviewSVG } from './PreviewSVG';

interface PreviewPanelProps {
  params: MouthParams;
  mode: ViewMode;
  zoom: number;
  onModeChange: (mode: ViewMode) => void;
  onZoomChange: (delta: number) => void;
  onParamChange: (updates: Partial<MouthParams>) => void;
  onRandomize: () => void;
  onReset: () => void;
  onCopy: () => void;
  onExport: (type: ViewMode) => void;
}

const modes: { value: ViewMode; label: string }[] = [
  { value: 'ambos', label: 'AMBOS' },
  { value: 'boca', label: 'BOCA' },
  { value: 'dientes', label: 'DIENTES' },
  { value: 'diente', label: 'DIENTE' },
];

export function PreviewPanel({
  params,
  mode,
  zoom,
  onModeChange,
  onZoomChange,
  onParamChange,
  onRandomize,
  onReset,
  onCopy,
  onExport,
}: PreviewPanelProps) {
  return (
    <div className="bg-[rgba(24,24,28,0.92)] border border-[var(--border)] rounded-[22px] p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-[18px] lg:sticky lg:top-[18px]">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-2.5 mb-3 flex-wrap">
        <h2 className="text-xs tracking-[0.09em] text-[#e8e8ed] font-semibold flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#45dc88] shadow-[0_0_0_4px_rgba(69,220,136,0.1)]" />
          PREVIEW INTERACTIVO
        </h2>

        {/* Zoom controls */}
        <div className="flex gap-1">
          <button
            onClick={() => onZoomChange(-0.1)}
            className="w-7 h-7 border border-[var(--border)] rounded-lg bg-[#222228] text-[#bbb] font-bold hover:text-white hover:border-[#555] transition-colors"
            title="Alejar"
          >
            −
          </button>
          <button
            onClick={() => onZoomChange(0.1)}
            className="w-7 h-7 border border-[var(--border)] rounded-lg bg-[#222228] text-[#bbb] font-bold hover:text-white hover:border-[#555] transition-colors"
            title="Acercar"
          >
            +
          </button>
        </div>

        {/* Mode buttons */}
        <div className="flex gap-1.5 bg-[var(--panel-2)] border border-[var(--border)] p-1 rounded-full">
          {modes.map(m => (
            <button
              key={m.value}
              onClick={() => onModeChange(m.value)}
              className={`border-0 bg-transparent text-xs font-semibold px-3 py-1.5 rounded-full cursor-pointer transition-all ${
                mode === m.value
                  ? 'bg-white text-[#111] shadow-[0_2px_10px_rgba(0,0,0,0.25)]'
                  : 'text-[var(--muted)] hover:text-white'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stage */}
      <div
        className="relative overflow-hidden min-h-[330px] md:min-h-[490px] rounded-[18px] border border-[var(--border)] flex items-center justify-center"
        style={{
          background: params.bgColor,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        onWheel={e => {
          e.preventDefault();
          onZoomChange(e.deltaY < 0 ? 0.08 : -0.08);
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_50%_20%,rgba(255,37,78,0.08),transparent_60%)]" />
        <PreviewSVG params={params} mode={mode} zoom={zoom} onParamChange={onParamChange} />
        <div className="absolute left-3 bottom-2.5 z-[2] text-[0.62rem] text-[#5a5a64] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.08)] px-2 py-1 rounded-md pointer-events-none">
          💡 Arrastra esquinas: ancla roja = boca • Rueda = zoom • R = aleatorio • Esc = reset
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2 mt-3 flex-wrap">
        <button
          onClick={onRandomize}
          className="border-0 rounded-xl px-3.5 py-2.5 font-semibold text-sm cursor-pointer flex items-center justify-center gap-1.5 transition-all bg-[var(--panel-2)] text-[#ccc] border border-[var(--border)] hover:bg-[#2a2a33] hover:border-[var(--border-2)]"
        >
          ✦ Sorpréndeme
        </button>
        <button
          onClick={onReset}
          className="border-0 rounded-xl px-3.5 py-2.5 font-semibold text-sm cursor-pointer flex items-center justify-center gap-1.5 transition-all bg-[var(--panel-2)] text-[#ccc] border border-[var(--border)] hover:bg-[#2a2a33] hover:border-[var(--border-2)]"
        >
          ↺ Restablecer
        </button>
        <button
          onClick={onCopy}
          className="border-0 rounded-xl px-3.5 py-2.5 font-semibold text-sm cursor-pointer flex items-center justify-center gap-1.5 transition-all bg-[var(--panel-2)] text-[#ccc] border border-[var(--border)] hover:bg-[#2a2a33] hover:border-[var(--border-2)]"
        >
          ⧉ Copiar
        </button>
        <button
          onClick={() => onExport('ambos')}
          className="border-0 rounded-xl px-3.5 py-2.5 font-semibold text-sm cursor-pointer flex items-center justify-center gap-1.5 transition-all bg-[var(--accent)] text-white shadow-[0_6px_18px_rgba(255,37,78,0.35)] hover:bg-[var(--accent-2)] hover:-translate-y-0.5 ml-auto hidden md:flex"
        >
          ↓ Descargar SVG
        </button>
      </div>
    </div>
  );
}
