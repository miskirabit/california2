import { MouthParams, ToothStyle } from '../../types/mouth';
import { Slider } from '../controls/Slider';
import { Select } from '../controls/Select';
import { PresetButtons } from '../controls/PresetButtons';

interface TeethPanelProps {
  params: MouthParams;
  onParamChange: <K extends keyof MouthParams>(key: K, value: MouthParams[K]) => void;
  onPreset: (name: string) => void;
}

const upperStyleOptions = [
  { value: 'rounded', label: 'Redondeado clásico (ref JUNTOS)' },
  { value: 'square', label: 'Cuadrado recto' },
  { value: 'pointed', label: 'Puntudo' },
  { value: 'fangs', label: 'Colmillos (fangs)' },
  { value: 'bat', label: 'Bat / cúpula' },
  { value: 'molar', label: 'Molar ancho' },
  { value: 'irregular', label: 'Irregular jagged (DIENTES.png)' },
  { value: 'drip', label: 'Goteo orgánico (ALLTO.svg)' },
  { value: 'shark', label: 'Sierra / tiburón (DIENTES.png)' },
];

const lowerStyleOptions = [
  { value: 'rounded', label: 'Redondeado' },
  { value: 'square', label: 'Cuadrado' },
  { value: 'pointed', label: 'Puntudo' },
  { value: 'bat', label: 'Bat cúpula' },
  { value: 'fangs', label: 'Fangs' },
  { value: 'drip', label: 'Goteo orgánico' },
  { value: 'shark', label: 'Sierra / tiburón' },
];

const teethPresets = [
  { value: 'normal', label: 'Normal ambos' },
  { value: 'fangs', label: 'Fangs L/R' },
  { value: 'bat', label: 'Batman (ref)' },
  { value: 'gap', label: 'Diastema' },
  { value: 'jagged', label: 'DIENTES.png jagged' },
];

export function TeethPanel({ params, onParamChange, onPreset }: TeethPanelProps) {
  return (
    <>
      {/* Upper teeth */}
      <div className="bg-[var(--panel-2)] border border-[var(--border)] rounded-[14px] p-3 animate-panel-in">
        <div className="flex items-center gap-2 mb-3 font-bold text-sm">
          <div className="w-[26px] h-[26px] rounded-full grid place-items-center text-base bg-white text-[#111]">
            🦷
          </div>
          <span>DIENTES SUPERIORES</span>
          <span className="ml-auto text-[0.52rem] tracking-[0.12em] text-[#666] font-bold">
            AJUSTES
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Slider
            label="Cantidad"
            value={params.upperCount}
            min={1}
            max={16}
            onChange={(v) => onParamChange('upperCount', v)}
          />
          <Slider
            label="Ancho"
            value={params.upperToothWidth}
            min={10}
            max={66}
            onChange={(v) => onParamChange('upperToothWidth', v)}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Slider
            label="Alto"
            value={params.upperToothHeight}
            min={12}
            max={120}
            onChange={(v) => onParamChange('upperToothHeight', v)}
          />
          <Slider
            label="Espaciado"
            value={params.upperSpacing}
            min={-6}
            max={50}
            onChange={(v) => onParamChange('upperSpacing', v)}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Slider
            label="Pos Y"
            value={params.upperY}
            min={-45}
            max={45}
            onChange={(v) => onParamChange('upperY', v)}
          />
          <Slider
            label="Diastema"
            value={params.upperGap}
            min={0}
            max={48}
            onChange={(v) => onParamChange('upperGap', v)}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Slider
            label="Irregularidad"
            value={params.upperIrregular}
            min={0}
            max={1}
            step={0.01}
            onChange={(v) => onParamChange('upperIrregular', v)}
            formatValue={(v) => v.toFixed(2)}
          />
          <Slider
            label="Fangs boost"
            value={params.upperFangBoost}
            min={0}
            max={1.8}
            step={0.05}
            onChange={(v) => onParamChange('upperFangBoost', v)}
            formatValue={(v) => v.toFixed(2)}
          />
        </div>

        <Select
          label="Estilo superior"
          value={params.upperStyle}
          options={upperStyleOptions}
          onChange={(v) => onParamChange('upperStyle', v as ToothStyle)}
        />
      </div>

      {/* Lower teeth */}
      <div className="bg-[var(--panel-2)] border border-[var(--border)] rounded-[14px] p-3 animate-panel-in">
        <div className="flex items-center gap-2 mb-3 font-bold text-sm">
          <div className="w-[26px] h-[26px] rounded-full grid place-items-center text-base bg-white text-[#111]">
            🦷
          </div>
          <span>DIENTES INFERIORES</span>
          <label className="ml-auto flex items-center gap-1.5 text-xs text-[#aaa] cursor-pointer">
            <input
              type="checkbox"
              checked={params.showLower}
              onChange={(e) => onParamChange('showLower', e.target.checked)}
              className="cursor-pointer"
            />
            mostrar
          </label>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Slider
            label="Cantidad"
            value={params.lowerCount}
            min={1}
            max={14}
            onChange={(v) => onParamChange('lowerCount', v)}
          />
          <Slider
            label="Ancho"
            value={params.lowerToothWidth}
            min={10}
            max={62}
            onChange={(v) => onParamChange('lowerToothWidth', v)}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Slider
            label="Alto"
            value={params.lowerToothHeight}
            min={10}
            max={90}
            onChange={(v) => onParamChange('lowerToothHeight', v)}
          />
          <Slider
            label="Espaciado"
            value={params.lowerSpacing}
            min={-6}
            max={40}
            onChange={(v) => onParamChange('lowerSpacing', v)}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Slider
            label="Pos Y"
            value={params.lowerY}
            min={-35}
            max={35}
            onChange={(v) => onParamChange('lowerY', v)}
          />
          <div>
            <Select
              label="Estilo inf"
              value={params.lowerStyle}
              options={lowerStyleOptions}
              onChange={(v) => onParamChange('lowerStyle', v as ToothStyle)}
            />
          </div>
        </div>

        <p className="text-[0.68rem] text-[var(--muted)] mt-2 leading-snug">
          Inferiores anclados al borde inferior del hueco, con clipPath. Si boca cerrada, se
          ocultan automáticamente proporcionalmente.
        </p>

        <div className="mt-2">
          <PresetButtons presets={teethPresets} onSelect={onPreset} />
        </div>
      </div>
    </>
  );
}
