import { useState, useCallback, useEffect } from 'react';
import { MouthParams, ViewMode } from '../types/mouth';
import { defaults, referenceRecipes, mouthColors, toothStyles } from '../constants/defaults';

const STORAGE_KEY = 'bucle_boca_v2';

export function useMouthParams() {
  const [params, setParams] = useState<MouthParams>(() => {
    // Try to load from localStorage
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaults, ...referenceRecipes.classic, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore parse errors
    }
    return { ...defaults, ...referenceRecipes.classic };
  });

  const [mode, setMode] = useState<ViewMode>('ambos');
  const [previewZoom, setPreviewZoom] = useState(1);

  const updateParam = useCallback(<K extends keyof MouthParams>(key: K, value: MouthParams[K]) => {
    setParams(prev => ({ ...prev, [key]: value }));
  }, []);

  const updateParams = useCallback((updates: Partial<MouthParams>) => {
    setParams(prev => ({ ...prev, ...updates }));
  }, []);

  const applyReferencePreset = useCallback((name: string) => {
    const recipe = referenceRecipes[name] || referenceRecipes.classic;
    setParams(prev => ({ ...prev, ...recipe }));
    setMode('ambos');
  }, []);

  const applyMouthPreset = useCallback((name: string) => {
    const presets: Record<string, Partial<MouthParams>> = {
      oval: {
        mouthWidth: 380, mouthHeight: 135, lipThickness: 28, upperCurve: 0.76,
        lowerCurve: 1.05, cupidBow: 8, cornerSharp: 0.35, smile: 0, wavy: 0, skew: 0
      },
      smile: {
        mouthWidth: 460, mouthHeight: 100, lipThickness: 34, upperCurve: 0.58,
        lowerCurve: 1.32, cupidBow: 6, cornerSharp: 0.2, smile: 38, wavy: 6, skew: 4
      },
      open: {
        mouthWidth: 350, mouthHeight: 200, lipThickness: 22, upperCurve: 0.92,
        lowerCurve: 0.94, cupidBow: 14, cornerSharp: 0.45, smile: -6, wavy: 4, skew: 0
      },
      closed: {
        mouthWidth: 400, mouthHeight: 42, lipThickness: 36, upperCurve: 0.62,
        lowerCurve: 1.1, cupidBow: 10, cornerSharp: 0.3, smile: 12, wavy: 2, skew: 0
      },
      wavy: {
        mouthWidth: 520, mouthHeight: 136, lipThickness: 40, upperCurve: 0.82,
        lowerCurve: 1.15, cupidBow: 12, cornerSharp: 0.42, smile: 6, wavy: 28, skew: 6
      },
      heart: {
        mouthWidth: 390, mouthHeight: 150, lipThickness: 32, upperCurve: 0.88,
        lowerCurve: 1.22, cupidBow: 28, cornerSharp: 0.65, smile: -8, wavy: 0, skew: 0
      },
      pointy: {
        mouthWidth: 420, mouthHeight: 115, lipThickness: 26, upperCurve: 0.78,
        lowerCurve: 0.96, cupidBow: 4, cornerSharp: 0.92, smile: -2, wavy: -8, skew: -8
      },
      batmouth: {
        mouthWidth: 480, mouthHeight: 164, lipThickness: 38, upperCurve: 0.84,
        lowerCurve: 1.08, cupidBow: 18, cornerSharp: 0.55, smile: 4, wavy: 16, skew: 2, mouthColor: '#ff1133'
      }
    };
    if (presets[name]) {
      setParams(prev => ({ ...prev, ...presets[name] }));
    }
  }, []);

  const applyTeethPreset = useCallback((name: string) => {
    const presets: Record<string, Partial<MouthParams>> = {
      normal: {
        upperCount: 8, upperToothWidth: 34, upperToothHeight: 52, upperSpacing: 6,
        upperGap: 0, upperIrregular: 0.06, upperFangBoost: 0, upperStyle: 'rounded',
        showLower: true, lowerCount: 6, lowerToothWidth: 30, lowerToothHeight: 36,
        lowerSpacing: 5, lowerStyle: 'rounded'
      },
      fangs: {
        upperCount: 7, upperToothWidth: 36, upperToothHeight: 62, upperSpacing: 4,
        upperGap: 2, upperIrregular: 0.04, upperFangBoost: 0.85, upperStyle: 'fangs',
        showLower: true, lowerCount: 5, lowerToothWidth: 32, lowerToothHeight: 34,
        lowerSpacing: 6, lowerStyle: 'rounded'
      },
      bat: {
        upperCount: 6, upperToothWidth: 42, upperToothHeight: 56, upperSpacing: 3,
        upperGap: 0, upperIrregular: 0.18, upperFangBoost: 0.15, upperStyle: 'bat',
        showLower: true, lowerCount: 7, lowerToothWidth: 34, lowerToothHeight: 42,
        lowerSpacing: 4, lowerStyle: 'bat'
      },
      gap: {
        upperCount: 8, upperToothWidth: 36, upperToothHeight: 54, upperSpacing: 6,
        upperGap: 22, upperIrregular: 0.02, upperFangBoost: 0, upperStyle: 'rounded'
      },
      jagged: {
        upperCount: 10, upperToothWidth: 30, upperToothHeight: 48, upperSpacing: 3,
        upperGap: 0, upperIrregular: 0.62, upperFangBoost: 0.35, upperStyle: 'irregular',
        showLower: true, lowerCount: 8, lowerToothWidth: 28, lowerToothHeight: 38,
        lowerSpacing: 3, lowerStyle: 'irregular'
      }
    };
    if (presets[name]) {
      setParams(prev => ({ ...prev, ...presets[name] }));
    }
  }, []);

  const randomizeAll = useCallback(() => {
    const newParams: Partial<MouthParams> = {
      mouthStyle: ['organic', 'capsule', 'angular'][Math.floor(Math.random() * 3)] as MouthParams['mouthStyle'],
      mouthWidth: Math.floor(Math.random() * (520 - 200) + 200),
      mouthHeight: Math.floor(Math.random() * (220 - 26) + 26),
      lipThickness: Math.floor(Math.random() * (58 - 12) + 12),
      upperCurve: +(Math.random() * 1.2 + 0.35).toFixed(2),
      lowerCurve: +(Math.random() * 1.2 + 0.45).toFixed(2),
      cupidBow: Math.floor(Math.random() * 30),
      cornerSharp: +Math.random().toFixed(2),
      smile: Math.floor(Math.random() * 110 - 45),
      wavy: Math.floor(Math.random() * 60 - 18),
      skew: Math.floor(Math.random() * 40 - 20),
      upperCount: Math.floor(Math.random() * 12 + 2),
      upperToothWidth: Math.floor(Math.random() * 40 + 16),
      upperToothHeight: Math.floor(Math.random() * 70 + 18),
      upperSpacing: Math.floor(Math.random() * 14),
      upperGap: Math.random() < 0.3 ? Math.floor(Math.random() * 26) : 0,
      upperIrregular: +Math.random().toFixed(2),
      upperFangBoost: +(Math.random() * 1.2).toFixed(2),
      upperStyle: toothStyles[Math.floor(Math.random() * toothStyles.length)],
      lowerStyle: toothStyles[Math.floor(Math.random() * toothStyles.length)],
      lowerCount: Math.floor(Math.random() * 9 + 2),
      mouthColor: mouthColors[Math.floor(Math.random() * mouthColors.length)]
    };
    setParams(prev => ({ ...prev, ...newParams }));
  }, []);

  const resetAll = useCallback(() => {
    setParams({ ...defaults, ...referenceRecipes.classic });
    setMode('ambos');
  }, []);

  const saveLocal = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(params));
  }, [params]);

  const adjustZoom = useCallback((delta: number) => {
    setPreviewZoom(prev => Math.max(0.65, Math.min(1.55, prev + delta)));
  }, []);

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(params));
  }, [params]);

  return {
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
    saveLocal
  };
}
