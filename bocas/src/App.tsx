import { useEffect, useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Workflow } from './components/Workflow';
import { PreviewPanel } from './components/PreviewPanel';
import { ControlsPanel } from './components/ControlsPanel';
import { Toast } from './components/Toast';
import { MobileExportButton } from './components/MobileExportButton';
import { useMouthParams } from './hooks/useMouthParams';
import { useToast } from './hooks/useToast';
import { exportSVG, copySVG, exportPNG } from './utils/export';
import { ViewMode } from './types/mouth';

function App() {
  const {
    params,
    mode,
    setMode,
    previewZoom,
    adjustZoom,
    updateParam,
    updateParams,
    applyReferencePreset,
    applyMouthPreset,
    applyTeethPreset,
    randomizeAll,
    resetAll,
    saveLocal,
  } = useMouthParams();

  const { toast, showToast } = useToast();
  const [activeRef, setActiveRef] = useState('classic');

  const handleSelectRef = useCallback(
    (name: string) => {
      setActiveRef(name);
      applyReferencePreset(name);
      showToast(`Estilo aplicado · ${name}`);
    },
    [applyReferencePreset, showToast]
  );

  const handleMouthPreset = useCallback(
    (name: string) => {
      applyMouthPreset(name);
      showToast(`Boca: ${name}`);
    },
    [applyMouthPreset, showToast]
  );

  const handleTeethPreset = useCallback(
    (name: string) => {
      applyTeethPreset(name);
      showToast(`Dientes: ${name}`);
    },
    [applyTeethPreset, showToast]
  );

  const handleExport = useCallback(
    (type: ViewMode) => {
      exportSVG(params, type);
      const names: Record<ViewMode, string> = {
        boca: 'BOCA.svg',
        dientes: 'DIENTES.svg',
        ambos: 'AMBOS.svg',
        diente: 'DIENTE.svg',
      };
      showToast(`Exportado ${names[type]}`);
    },
    [params, showToast]
  );

  const handleCopy = useCallback(() => {
    copySVG(params, mode).then(() => showToast('SVG copiado al clipboard'));
  }, [params, mode, showToast]);

  const handleExportPNG = useCallback(() => {
    exportPNG(params, mode);
    showToast('PNG exportado');
  }, [params, mode, showToast]);

  const handleSaveLocal = useCallback(() => {
    saveLocal();
    showToast('Guardado local');
  }, [saveLocal, showToast]);

  const handleRandomize = useCallback(() => {
    randomizeAll();
    showToast('Aleatorio');
  }, [randomizeAll, showToast]);

  const handleReset = useCallback(() => {
    resetAll();
    setActiveRef('classic');
    showToast('Reset');
  }, [resetAll, showToast]);

  const handleZoomChange = useCallback(
    (delta: number) => {
      adjustZoom(delta);
      showToast(`Zoom ${Math.round((previewZoom + delta) * 100)}%`);
    },
    [adjustZoom, previewZoom, showToast]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (/INPUT|SELECT|TEXTAREA/.test(target.tagName)) return;

      if (e.key.toLowerCase() === 'r') {
        handleRandomize();
      }
      if (e.key === 'Escape') {
        handleReset();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleRandomize, handleReset]);

  return (
    <div className="pb-20 md:pb-0">
      <Header />
      <Workflow />

      <main className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.16fr)_minmax(380px,0.84fr)] gap-[22px]">
        <PreviewPanel
          params={params}
          mode={mode}
          zoom={previewZoom}
          onModeChange={setMode}
          onZoomChange={handleZoomChange}
          onParamChange={updateParams}
          onRandomize={handleRandomize}
          onReset={handleReset}
          onCopy={handleCopy}
          onExport={handleExport}
        />

        <ControlsPanel
          params={params}
          activeRef={activeRef}
          onParamChange={updateParam}
          onSelectRef={handleSelectRef}
          onMouthPreset={handleMouthPreset}
          onTeethPreset={handleTeethPreset}
          onExport={handleExport}
          onExportPNG={handleExportPNG}
          onSaveLocal={handleSaveLocal}
        />
      </main>

      <Toast message={toast} />
      <MobileExportButton onExport={() => handleExport('ambos')} />
    </div>
  );
}

export default App;
