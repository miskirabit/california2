interface MobileExportButtonProps {
  onExport: () => void;
}

export function MobileExportButton({ onExport }: MobileExportButtonProps) {
  return (
    <button
      onClick={onExport}
      className="fixed md:hidden left-[10px] right-[10px] bottom-[10px] z-[100] bg-[var(--accent)] text-white border-0 rounded-[14px] min-h-[52px] flex items-center justify-center font-extrabold shadow-[0_12px_35px_rgba(255,37,78,0.4)]"
    >
      ↓ Descargar mi boca en SVG
    </button>
  );
}
