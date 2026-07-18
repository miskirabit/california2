import { MouthParams } from '../../types/mouth';
import { Slider } from '../controls/Slider';
import { Select } from '../controls/Select';
import { PresetButtons } from '../controls/PresetButtons';

interface MouthPanelProps {
  params: MouthParams;
  onParamChange: <K extends keyof MouthParams>(key: K, value: MouthParams[K]) => void;
  onPreset: (name: string) => void;
}

const mouthStyleOptions = [
  { value: 'organic', label: 'Orgánica / labios' },
  { value: 'capsule', label: 'Cápsula redondeada' },
  { value: 'angular', label: 'Angular ilustrada' },
];

const mouthPresets = [
  { value: 'oval', label: 'Ovalada' },
  { value: 'smile', label: 'Sonrisa ancha' },
  { value: 'open', label: 'Abierta' },
  { value: 'closed', label: 'Cerrada' },
  { value: 'wavy', label: 'Onda LIP' },
  { value: 'heart', label: 'Corazón' },
  { value: 'pointy', label: 'Pico lateral' },
  { value: 'batmouth', label: 'Bat • boca' },
];

export function MouthPanel({ params, onParamChange, onPreset }: MouthPanelProps) {
  return (
    <div className="bg-[var(--panel-2)] border border-[var(--border)] rounded-[14px] p-3 animate-panel-in">
      <div className="flex items-center gap-2 mb-3 font-bold text-sm">
        <div className="w-[26px] h-[26px] rounded-full grid place-items-center text-base bg-[var(--accent)] text-white">
          💋
        </div>
        <span>FORMA DE LA BOCA</span>
        <span className="ml-auto text-[0.52rem] tracking-[0.12em] text-[#666] font-bold">
          AJUSTES
        </span>
      </div>

      <div className="inline-flex items-center gap-1.5 text-[#a8a8b2] bg-[#19191f] border border-[var(--border)] rounded-full px-2 py-1 text-[0.62rem] mb-2.5">
        Primero elige la silueta; luego afina sus curvas
      </div>

      <Select
        label="Familia de forma"
        value={params.mouthStyle}
        options={mouthStyleOptions}
        onChange={(v) => onParamChange('mouthStyle', v as MouthParams['mouthStyle'])}
      />

      <div className="grid grid-cols-2 gap-2.5 mt-2">
        <Slider
          label="Ancho"
          value={params.mouthWidth}
          min={180}
          max={560}
          onChange={(v) => onParamChange('mouthWidth', v)}
        />
        <Slider
          label="Apertura"
          value={params.mouthHeight}
          min={18}
          max={260}
          onChange={(v) => onParamChange('mouthHeight', v)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Slider
          label="Grosor labio"
          value={params.lipThickness}
          min={10}
          max={64}
          onChange={(v) => onParamChange('lipThickness', v)}
        />
        <Slider
          label="Curva superior"
          value={params.upperCurve}
          min={0.25}
          max={1.8}
          step={0.01}
          onChange={(v) => onParamChange('upperCurve', v)}
          formatValue={(v) => v.toFixed(2)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Slider
          label="Curva inferior"
          value={params.lowerCurve}
          min={0.25}
          max={1.9}
          step={0.01}
          onChange={(v) => onParamChange('lowerCurve', v)}
          formatValue={(v) => v.toFixed(2)}
        />
        <Slider
          label="Arco Cupido"
          value={params.cupidBow}
          min={0}
          max={34}
          onChange={(v) => onParamChange('cupidBow', v)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Slider
          label="Esquinas"
          value={params.cornerSharp}
          min={0}
          max={1}
          step={0.01}
          onChange={(v) => onParamChange('cornerSharp', v)}
          formatValue={(v) => v.toFixed(2)}
        />
        <Slider
          label="Sonrisa"
          value={params.smile}
          min={-60}
          max={70}
          onChange={(v) => onParamChange('smile', v)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Slider
          label="Onda inferior"
          value={params.wavy}
          min={-30}
          max={40}
          onChange={(v) => onParamChange('wavy', v)}
        />
        <Slider
          label="Asimetría"
          value={params.skew}
          min={-32}
          max={32}
          onChange={(v) => onParamChange('skew', v)}
        />
      </div>

      <p className="text-[0.68rem] text-[var(--muted)] mt-2 leading-snug">
        Consejo: combina asimetría y onda inferior para acercarte a los contornos dibujados a mano
        de las referencias.
      </p>

      <div className="mt-2.5">
        <div className="text-xs text-[#b2b2bb] font-medium mb-1.5">
          Presets Boca (ref BOCAS.png / LIP.png)
        </div>
        <PresetButtons presets={mouthPresets} onSelect={onPreset} />
      </div>
    </div>
  );
}
