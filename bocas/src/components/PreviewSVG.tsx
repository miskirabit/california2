import { useRef, useCallback, useEffect } from 'react';
import { MouthParams, ViewMode } from '../types/mouth';
import { generateMouthPaths, generateTeethSet, generateSingleTooth, clamp } from '../utils/geometry';
import { CX, CY } from '../constants/defaults';

interface PreviewSVGProps {
  params: MouthParams;
  mode: ViewMode;
  zoom: number;
  onParamChange: (updates: Partial<MouthParams>) => void;
}

export function PreviewSVG({ params, mode, zoom, onParamChange }: PreviewSVGProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragStateRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origParams: MouthParams;
  } | null>(null);

  const mp = generateMouthPaths(params);
  const bounds = mp.innerBounds;

  const upperTeeth = generateTeethSet(
    bounds,
    params.upperCount,
    params.upperToothWidth,
    params.upperToothHeight,
    params.upperSpacing,
    params.upperY,
    params.upperStyle,
    params.upperGap,
    params.upperIrregular,
    params.upperFangBoost,
    false
  );

  const lowerTeeth = params.showLower
    ? generateTeethSet(
        bounds,
        params.lowerCount,
        params.lowerToothWidth,
        params.lowerToothHeight,
        params.lowerSpacing,
        params.lowerY,
        params.lowerStyle,
        0,
        params.upperIrregular * 0.5,
        0,
        true
      )
    : [];

  const handles = [
    { x: mp.outerBounds.left, y: CY + params.smile, id: 'left' },
    { x: mp.outerBounds.right, y: CY + params.smile, id: 'right' },
    { x: CX + params.skew * 0.12, y: mp.outerBounds.top, id: 'top' },
    { x: CX + params.wavy * 0.18, y: mp.outerBounds.bottom, id: 'bottom' },
  ];

  const getSVGPoint = useCallback((clientX: number, clientY: number) => {
    if (!svgRef.current) return null;
    const pt = svgRef.current.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svgRef.current.getScreenCTM()?.inverse();
    return ctm ? pt.matrixTransform(ctm) : null;
  }, []);

  const applyDrag = useCallback(
    (x: number, y: number) => {
      const state = dragStateRef.current;
      if (!state) return;

      const dx = x - state.startX;
      const dy = y - state.startY;

      if (state.id === 'left') {
        onParamChange({ mouthWidth: clamp(state.origParams.mouthWidth - dx * 2, 160, 560) });
      } else if (state.id === 'right') {
        onParamChange({ mouthWidth: clamp(state.origParams.mouthWidth + dx * 2, 160, 560) });
      } else if (state.id === 'top') {
        onParamChange({ mouthHeight: clamp(state.origParams.mouthHeight - dy * 1.25, 18, 260) });
      } else if (state.id === 'bottom') {
        onParamChange({ mouthHeight: clamp(state.origParams.mouthHeight + dy * 1.25, 18, 260) });
      }
    },
    [onParamChange]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const p = getSVGPoint(e.clientX, e.clientY);
      if (p) applyDrag(p.x, p.y);
    },
    [getSVGPoint, applyDrag]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      e.preventDefault();
      const touch = e.touches[0];
      const p = getSVGPoint(touch.clientX, touch.clientY);
      if (p) applyDrag(p.x, p.y);
    },
    [getSVGPoint, applyDrag]
  );

  const handleEnd = useCallback(() => {
    dragStateRef.current = null;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleEnd);
    document.removeEventListener('touchmove', handleTouchMove);
    document.removeEventListener('touchend', handleEnd);
  }, [handleMouseMove, handleTouchMove]);

  const handleMouseDown = useCallback(
    (id: string, e: React.MouseEvent) => {
      e.preventDefault();
      const p = getSVGPoint(e.clientX, e.clientY);
      if (!p) return;
      dragStateRef.current = { id, startX: p.x, startY: p.y, origParams: { ...params } };
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleEnd);
    },
    [params, getSVGPoint, handleMouseMove, handleEnd]
  );

  const handleTouchStart = useCallback(
    (id: string, e: React.TouchEvent) => {
      const touch = e.touches[0];
      const p = getSVGPoint(touch.clientX, touch.clientY);
      if (!p) return;
      dragStateRef.current = { id, startX: p.x, startY: p.y, origParams: { ...params } };
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleEnd);
    },
    [params, getSVGPoint, handleTouchMove, handleEnd]
  );

  useEffect(() => {
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleEnd);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleEnd);
    };
  }, [handleMouseMove, handleTouchMove, handleEnd]);

  return (
    <svg
      ref={svgRef}
      id="preview-svg"
      width="620"
      height="460"
      viewBox="0 0 620 460"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto max-h-[520px] relative z-[1] touch-none"
      style={{ transform: `scale(${zoom})` }}
    >
      <defs>
        <clipPath id="mouthClip">
          <path d={mp.innerPath} />
        </clipPath>
      </defs>

      {/* Mouth paths */}
      {(mode === 'boca' || mode === 'ambos') && (
        <>
          <path d={mp.outerPath} fill={params.mouthColor} />
          <path d={mp.innerPath} fill={params.innerColor} />
        </>
      )}

      {/* Teeth */}
      {(mode === 'dientes' || mode === 'ambos') && (
        <>
          <g clipPath={mode === 'ambos' ? 'url(#mouthClip)' : undefined}>
            {upperTeeth.map((p, i) => (
              <path key={`upper-${i}`} d={p} fill={params.teethColor} />
            ))}
            {lowerTeeth.map((p, i) => (
              <path key={`lower-${i}`} d={p} fill={params.teethColor} />
            ))}
          </g>
          {mode === 'dientes' && (
            <>
              <path d={mp.outerPath} fill="none" stroke="#222" strokeWidth="2" opacity="0.25" />
              <path d={mp.innerPath} fill="none" stroke="#222" strokeWidth="1.4" opacity="0.25" />
            </>
          )}
        </>
      )}

      {/* Single tooth mode */}
      {mode === 'diente' && (
        <>
          <path d={generateSingleTooth(params.singleStyle, 110, 140)} fill={params.teethColor} />
          <ellipse cx={CX} cy={CY + 110} rx="90" ry="10" fill="#000" opacity="0.25" />
        </>
      )}

      {/* Drag handles */}
      {mode !== 'diente' &&
        handles.map(h => (
          <circle
            key={h.id}
            cx={h.x}
            cy={h.y}
            r="7"
            fill="#ff254e"
            stroke="#fff"
            strokeWidth="1.6"
            style={{ cursor: 'grab' }}
            opacity="0.95"
            onMouseDown={e => handleMouseDown(h.id, e)}
            onTouchStart={e => handleTouchStart(h.id, e)}
          />
        ))}
    </svg>
  );
}
