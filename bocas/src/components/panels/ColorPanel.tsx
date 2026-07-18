import { MouthParams, SingleToothStyle } from '../../types/mouth';
import { ColorInput } from '../controls/ColorInput';
import { Select } from '../controls/Select';

interface ColorPanelProps {
  params: MouthParams;
  onParamChange: <K extends keyof MouthParams>(key: K, value: MouthParams[K]) => void;
}

const singleStyleOptions = [
  { value: 'incisor', label: 'Incisivo redondeado' },
  { value: 'canine', label: 'Canino puntudo' },
  { value: 'fang', label: 'Colmillo largo' },
  { value: 'molar', label: 'Molar' },
  { value: 'bat', label: 'Bat cúpula' },
];

export function ColorPanel({ params, onParamChange }: ColorPanelProps) {
  return (
    <div className="bg-[var(--panel-2)] border border-[var(--border)] rounded-[14px] p-3 animate-panel-in">
      <div className="flex items-center gap-2 mb-3 font-bold text-sm">
        <div className="w-[26px] h-[26px] rounded-full grid place-items-center text-base bg-[#3a3a44] text-white">
          🎨
        </div>
        <span>COLORES & DIENTE ÚNICO</span>
        <span className="ml-auto text-[0.52rem] tracking-[0.12em] text-[#666] font-bold">
          AJUSTES
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <ColorInput
          label="Boca"
          value={params.mouthColor}
          onChange={(v) => onParamChange('mouthColor', v)}
          showHex
        />
        <ColorInput
          label="Interior"
          value={params.innerColor}
          onChange={(v) => onParamChange('innerColor', v)}
        />
        <ColorInput
          label="Dientes"
          value={params.teethColor}
          onChange={(v) => onParamChange('teethColor', v)}
        />
        <ColorInput
          label="Fondo preview"
          value={params.bgColor}
          onChange={(v) => onParamChange('bgColor', v)}
        />
      </div>

      <Select
        label="Estilo DIENTE único (modo DIENTE)"
        value={params.singleStyle}
        options={singleStyleOptions}
        onChange={(v) => onParamChange('singleStyle', v as SingleToothStyle)}
      />

      <p className="text-[0.68rem] text-[var(--muted)] mt-2 leading-snug">
        El fondo solo sirve para previsualizar: tu SVG se descarga transparente y listo para
        editar.
      </p>
    </div>
  );
}
