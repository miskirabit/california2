interface ColorInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  showHex?: boolean;
}

export function ColorInput({ label, value, onChange, showHex = false }: ColorInputProps) {
  return (
    <div className="mb-2.5 last:mb-0">
      <div className="flex justify-between items-center mb-1.5 text-xs text-[#b2b2bb] font-medium">
        <span>{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {showHex && (
          <span className="text-xs text-[var(--muted)]">{value}</span>
        )}
      </div>
    </div>
  );
}
