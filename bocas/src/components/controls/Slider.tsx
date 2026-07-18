interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  formatValue,
}: SliderProps) {
  const displayValue = formatValue ? formatValue(value) : value.toString();

  return (
    <div className="mb-2.5 last:mb-0">
      <div className="flex justify-between items-center mb-1.5 text-xs text-[#b2b2bb] font-medium">
        <span>{label}</span>
        <b className="text-[var(--accent)] font-semibold min-w-[38px] text-right tabular-nums bg-[rgba(255,37,78,0.1)] px-1.5 py-0.5 rounded">
          {displayValue}
        </b>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
}
