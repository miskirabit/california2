import { useMemo } from 'react';
import { MouthParams } from '../../types/mouth';
import { defaults, referenceRecipes } from '../../constants/defaults';
import { generateSVGString } from '../../utils/export';

interface StylesPanelProps {
  activeRef: string;
  onSelectRef: (name: string) => void;
  onContinue: () => void;
}

const referenceCards = [
  { id: 'classic', name: 'Clásica BUCLE', tag: 'JUNTOS' },
  { id: 'bat', name: 'Murciélago', tag: 'ALLTO' },
  { id: 'drip', name: 'Goteo', tag: 'DIENTES' },
  { id: 'angular', name: 'Angular', tag: 'BOCAS' },
  { id: 'gap', name: 'Diastema', tag: 'JUNTOS' },
  { id: 'wild', name: 'Salvaje', tag: 'DIENTES' },
];

export function StylesPanel({ activeRef, onSelectRef, onContinue }: StylesPanelProps) {
  const thumbnails = useMemo(() => {
    const result: Record<string, string> = {};
    referenceCards.forEach((card) => {
      const params: MouthParams = { ...defaults, ...referenceRecipes[card.id] } as MouthParams;
      const svg = generateSVGString(params, 'ambos').replace('<?xml version="1.0" encoding="UTF-8"?>', '');
      result[card.id] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
    return result;
  }, []);

  return (
    <div className="bg-[var(--panel-2)] border border-[var(--border)] rounded-[14px] p-3 animate-panel-in">
      <div className="flex items-center justify-between mx-0.5 mb-2">
        <h2 className="font-['Space_Grotesk'] font-bold text-base">Empieza por un estilo</h2>
        <span className="text-[0.65rem] text-[var(--muted)]">1 CLIC</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
        {referenceCards.map((card) => (
          <button
            key={card.id}
            onClick={() => onSelectRef(card.id)}
            className={`relative border rounded-[13px] bg-[#111116] overflow-hidden cursor-pointer text-white text-left transition-all min-h-[112px] hover:border-[var(--accent)] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.25)] ${
              activeRef === card.id
                ? 'border-[var(--accent)] shadow-[0_0_0_1px_var(--accent)]'
                : 'border-[var(--border)]'
            }`}
          >
            <img
              src={thumbnails[card.id]}
              alt={card.name}
              className="w-full h-[74px] object-contain bg-[#09090b] p-2 block transition-transform hover:scale-105"
            />
            <span className="block px-2 py-1.5 text-[0.68rem] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
              {card.name}
            </span>
            <small className="absolute top-1.5 right-1.5 bg-[rgba(0,0,0,0.72)] px-1.5 py-0.5 rounded text-[#aaa] text-[0.52rem]">
              {card.tag}
            </small>
          </button>
        ))}
      </div>

      <p className="text-[0.68rem] text-[var(--muted)] mt-2.5 flex items-center gap-1.5">
        <span className="text-[var(--accent)] font-bold">↗</span>
        Cada miniatura se genera con la misma geometría que recibirás al exportar.
      </p>

      <button
        onClick={onContinue}
        className="w-full mt-2.5 border border-[rgba(255,37,78,0.35)] bg-[rgba(255,37,78,0.09)] text-white rounded-[11px] px-4 py-2.5 font-bold cursor-pointer hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-all"
      >
        Personalizar este estilo →
      </button>
    </div>
  );
}
