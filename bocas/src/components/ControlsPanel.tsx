import { useState } from 'react';
import { MouthParams, PanelType, ViewMode } from '../types/mouth';
import { StylesPanel } from './panels/StylesPanel';
import { MouthPanel } from './panels/MouthPanel';
import { TeethPanel } from './panels/TeethPanel';
import { ColorPanel } from './panels/ColorPanel';
import { ExportPanel } from './panels/ExportPanel';

interface ControlsPanelProps {
  params: MouthParams;
  activeRef: string;
  onParamChange: <K extends keyof MouthParams>(key: K, value: MouthParams[K]) => void;
  onSelectRef: (name: string) => void;
  onMouthPreset: (name: string) => void;
  onTeethPreset: (name: string) => void;
  onExport: (type: ViewMode) => void;
  onExportPNG: () => void;
  onSaveLocal: () => void;
}

const tabs: { id: PanelType; label: string }[] = [
  { id: 'styles', label: 'Estilos' },
  { id: 'mouth', label: 'Forma' },
  { id: 'teeth', label: 'Dientes' },
  { id: 'color', label: 'Color' },
  { id: 'export', label: 'Exportar' },
];

export function ControlsPanel({
  params,
  activeRef,
  onParamChange,
  onSelectRef,
  onMouthPreset,
  onTeethPreset,
  onExport,
  onExportPNG,
  onSaveLocal,
}: ControlsPanelProps) {
  const [activePanel, setActivePanel] = useState<PanelType>('styles');

  const handleContinue = () => setActivePanel('mouth');

  return (
    <div className="bg-[rgba(24,24,28,0.92)] border border-[var(--border)] rounded-[22px] p-3 flex flex-col gap-2.5 max-h-[calc(100vh-40px)] overflow-auto scrollbar-thin lg:overflow-auto">
      {/* Tab navigation */}
      <nav className="sticky top-[-12px] z-20 grid grid-cols-5 gap-1 p-1.5 -mx-1 -mt-1 bg-[rgba(24,24,28,0.96)] border border-[var(--border)] rounded-[13px] backdrop-blur-[14px]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActivePanel(tab.id)}
            className={`border-0 rounded-[9px] bg-transparent px-1 py-2 text-[0.65rem] font-bold cursor-pointer transition-all ${
              activePanel === tab.id
                ? 'bg-white text-[#111] shadow-[0_3px_12px_rgba(0,0,0,0.25)]'
                : 'text-[#777] hover:text-white hover:bg-[#25252c]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Panels */}
      {activePanel === 'styles' && (
        <StylesPanel activeRef={activeRef} onSelectRef={onSelectRef} onContinue={handleContinue} />
      )}

      {activePanel === 'mouth' && (
        <MouthPanel params={params} onParamChange={onParamChange} onPreset={onMouthPreset} />
      )}

      {activePanel === 'teeth' && (
        <TeethPanel params={params} onParamChange={onParamChange} onPreset={onTeethPreset} />
      )}

      {activePanel === 'color' && <ColorPanel params={params} onParamChange={onParamChange} />}

      {activePanel === 'export' && (
        <ExportPanel onExport={onExport} onExportPNG={onExportPNG} onSaveLocal={onSaveLocal} />
      )}
    </div>
  );
}
