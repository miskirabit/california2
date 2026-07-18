interface PresetButtonsProps {
  presets: { value: string; label: string }[];
  onSelect: (value: string) => void;
}

export function PresetButtons({ presets, onSelect }: PresetButtonsProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {presets.map((preset) => (
        <button
          key={preset.value}
          onClick={() => onSelect(preset.value)}
          className="text-[0.69rem] font-medium px-2.5 py-1.5 rounded-full border border-[var(--border-2)] bg-[#23232a] text-[#aaa] cursor-pointer transition-all hover:bg-[#2d2d36] hover:text-white hover:-translate-y-0.5"
        >
          {preset.label}
        </button>
      ))}
    </div>
  );
}
