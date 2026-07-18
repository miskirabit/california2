import { MouthParams, ViewMode } from '../types/mouth';
import { generateMouthPaths, generateTeethSet, generateSingleTooth } from './geometry';

export function generateSVGString(params: MouthParams, type: ViewMode): string {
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

  let inner = '';
  if (type === 'boca' || type === 'ambos') {
    inner += `<path d="${mp.outerPath}" fill="${params.mouthColor}"/>\n  <path d="${mp.innerPath}" fill="${params.innerColor}"/>`;
  }
  if (type === 'dientes' || type === 'ambos') {
    if (type === 'ambos') {
      inner += `\n  <clipPath id="c"><path d="${mp.innerPath}"/></clipPath>\n  <g clip-path="url(#c)">`;
    } else {
      inner += `\n  <g>`;
    }
    upperTeeth.forEach(p => (inner += `\n  <path d="${p}" fill="${params.teethColor}"/>`));
    lowerTeeth.forEach(p => (inner += `\n  <path d="${p}" fill="${params.teethColor}"/>`));
    inner += `\n  </g>`;
  }
  if (type === 'diente') {
    const single = generateSingleTooth(params.singleStyle, 120, 150);
    inner = `<path d="${single}" fill="${params.teethColor}"/>`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="620" height="460" viewBox="0 0 620 460" xmlns="http://www.w3.org/2000/svg">
${inner}
</svg>`;
}

export function exportSVG(params: MouthParams, type: ViewMode): void {
  const str = generateSVGString(params, type);
  const names: Record<ViewMode, string> = {
    boca: 'BOCA.svg',
    dientes: 'DIENTES.svg',
    ambos: 'AMBOS.svg',
    diente: 'DIENTE.svg',
  };
  const blob = new Blob([str], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = names[type] || 'export.svg';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function copySVG(params: MouthParams, mode: ViewMode): Promise<void> {
  const type = mode === 'diente' ? 'diente' : mode;
  const str = generateSVGString(params, type);
  return navigator.clipboard.writeText(str).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = str;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  });
}

export function exportPNG(params: MouthParams, mode: ViewMode): void {
  const type = mode === 'diente' ? 'diente' : mode;
  const svgStr = generateSVGString(params, type);
  const img = new Image();
  const blob = new Blob([svgStr], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1240;
    canvas.height = 920;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = 'transparent';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(b => {
        if (b) {
          const u = URL.createObjectURL(b);
          const a = document.createElement('a');
          a.href = u;
          a.download = 'boca.png';
          a.click();
          URL.revokeObjectURL(u);
        }
        URL.revokeObjectURL(url);
      });
    }
  };
  img.src = url;
}
