import { MouthParams, MouthPaths, InnerBounds, ToothStyle } from '../types/mouth';
import { CX, CY } from '../constants/defaults';

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function generateMouthPaths(p: MouthParams): MouthPaths {
  const halfW = p.mouthWidth / 2;
  const leftX = CX - halfW;
  const rightX = CX + halfW;
  const leftY = CY + p.smile;
  const rightY = CY + p.smile + p.skew * 0.25;

  const topHalf = p.mouthHeight * p.upperCurve * 0.86;
  const bottomHalf = p.mouthHeight * p.lowerCurve * 0.86;
  const topY = CY - topHalf;
  const bottomY = CY + bottomHalf;

  const cupid = p.cupidBow;
  const peakY = topY - 2;
  const dipY = topY + cupid;
  const leftPeakX = CX - p.mouthWidth * 0.2 + p.skew * 0.05;
  const rightPeakX = CX + p.mouthWidth * 0.2 + p.skew * 0.08;
  const dipX = CX + p.skew * 0.22;

  const corner = p.cornerSharp;
  const wavy = p.wavy;

  let outer = `
M ${leftX.toFixed(2)} ${leftY.toFixed(2)}
C ${(leftX + p.mouthWidth * 0.13 * (1 - corner * 0.5)).toFixed(2)} ${(topY - p.mouthHeight * 0.08).toFixed(2)} ${(leftPeakX - p.mouthWidth * 0.07).toFixed(2)} ${peakY.toFixed(2)} ${leftPeakX.toFixed(2)} ${peakY.toFixed(2)}
C ${(leftPeakX + 18).toFixed(2)} ${peakY.toFixed(2)} ${(dipX - 26).toFixed(2)} ${dipY.toFixed(2)} ${dipX.toFixed(2)} ${dipY.toFixed(2)}
C ${(dipX + 26).toFixed(2)} ${dipY.toFixed(2)} ${(rightPeakX - 18).toFixed(2)} ${peakY.toFixed(2)} ${rightPeakX.toFixed(2)} ${peakY.toFixed(2)}
C ${(rightPeakX + p.mouthWidth * 0.07).toFixed(2)} ${peakY.toFixed(2)} ${(rightX - p.mouthWidth * 0.13 * (1 - corner * 0.5)).toFixed(2)} ${(topY - p.mouthHeight * 0.08).toFixed(2)} ${rightX.toFixed(2)} ${rightY.toFixed(2)}
C ${(rightX - p.mouthWidth * 0.14).toFixed(2)} ${(bottomY + wavy * 0.22).toFixed(2)} ${(CX + p.mouthWidth * 0.22 + wavy * 0.45 + p.skew * 0.2).toFixed(2)} ${(bottomY + wavy * 0.32).toFixed(2)} ${(CX + wavy * 0.18 + p.skew * 0.12).toFixed(2)} ${bottomY.toFixed(2)}
C ${(CX - p.mouthWidth * 0.22 + wavy * 0.14 - p.skew * 0.1).toFixed(2)} ${(bottomY - wavy * 0.18).toFixed(2)} ${(leftX + p.mouthWidth * 0.14).toFixed(2)} ${(bottomY - wavy * 0.08).toFixed(2)} ${leftX.toFixed(2)} ${leftY.toFixed(2)}
Z`.trim();

  const innerW = Math.max(40, p.mouthWidth - p.lipThickness * 2.2);
  const innerHalf = innerW / 2;
  const innerTopHalf = Math.max(6, p.mouthHeight * p.upperCurve * 0.46 - p.lipThickness * 0.18);
  const innerBottomHalf = Math.max(6, p.mouthHeight * p.lowerCurve * 0.46 - p.lipThickness * 0.12);
  const innerLeftX = CX - innerHalf;
  const innerRightX = CX + innerHalf;
  const innerLeftY = CY + p.smile * 0.35;
  const innerRightY = CY + p.smile * 0.35 + p.skew * 0.12;
  let innerTopY = CY - innerTopHalf + p.smile * 0.12;
  let innerBottomY = CY + innerBottomHalf + p.smile * -0.1;

  const minOpening = p.mouthHeight < 28 ? 3 : 8;
  if (innerBottomY - innerTopY < minOpening) {
    const mid = (innerBottomY + innerTopY) / 2;
    innerTopY = mid - minOpening / 2;
    innerBottomY = mid + minOpening / 2;
  }

  const innerCupid = cupid * 0.42;
  const innerPeakY = innerTopY - 1;
  const innerDipY = innerTopY + innerCupid;
  const innerLeftPeakX = CX - innerW * 0.2 + p.skew * 0.03;
  const innerRightPeakX = CX + innerW * 0.2 + p.skew * 0.05;
  const innerDipX = CX + p.skew * 0.14;
  const innerWavy = wavy * 0.45;

  let inner: string;
  if (p.mouthHeight < 52) {
    inner = `M ${innerLeftX.toFixed(2)} ${((innerLeftY + innerRightY) / 2).toFixed(2)}
      Q ${(CX - innerW * 0.1).toFixed(2)} ${innerTopY.toFixed(2)} ${CX.toFixed(2)} ${innerTopY.toFixed(2)}
      Q ${(CX + innerW * 0.1).toFixed(2)} ${innerTopY.toFixed(2)} ${innerRightX.toFixed(2)} ${((innerLeftY + innerRightY) / 2).toFixed(2)}
      Q ${(CX + innerW * 0.1).toFixed(2)} ${innerBottomY.toFixed(2)} ${CX.toFixed(2)} ${innerBottomY.toFixed(2)}
      Q ${(CX - innerW * 0.1).toFixed(2)} ${innerBottomY.toFixed(2)} ${innerLeftX.toFixed(2)} ${((innerLeftY + innerRightY) / 2).toFixed(2)} Z`;
  } else {
    inner = `
M ${innerLeftX.toFixed(2)} ${innerLeftY.toFixed(2)}
C ${(innerLeftX + innerW * 0.15).toFixed(2)} ${innerTopY.toFixed(2)} ${(innerLeftPeakX - innerW * 0.05).toFixed(2)} ${innerPeakY.toFixed(2)} ${innerLeftPeakX.toFixed(2)} ${innerPeakY.toFixed(2)}
C ${(innerLeftPeakX + 12).toFixed(2)} ${innerPeakY.toFixed(2)} ${(innerDipX - 16).toFixed(2)} ${innerDipY.toFixed(2)} ${innerDipX.toFixed(2)} ${innerDipY.toFixed(2)}
C ${(innerDipX + 16).toFixed(2)} ${innerDipY.toFixed(2)} ${(innerRightPeakX - 12).toFixed(2)} ${innerPeakY.toFixed(2)} ${innerRightPeakX.toFixed(2)} ${innerPeakY.toFixed(2)}
C ${(innerRightPeakX + innerW * 0.05).toFixed(2)} ${innerPeakY.toFixed(2)} ${(innerRightX - innerW * 0.15).toFixed(2)} ${innerTopY.toFixed(2)} ${innerRightX.toFixed(2)} ${innerRightY.toFixed(2)}
C ${(innerRightX - innerW * 0.14).toFixed(2)} ${(innerBottomY + innerWavy * 0.2).toFixed(2)} ${(CX + innerW * 0.18).toFixed(2)} ${innerBottomY.toFixed(2)} ${CX.toFixed(2)} ${innerBottomY.toFixed(2)}
C ${(CX - innerW * 0.18).toFixed(2)} ${innerBottomY.toFixed(2)} ${(innerLeftX + innerW * 0.14).toFixed(2)} ${(innerBottomY + innerWavy * 0.12).toFixed(2)} ${innerLeftX.toFixed(2)} ${innerLeftY.toFixed(2)}
Z`.trim();
  }

  if (p.mouthStyle === 'capsule') {
    const oy = Math.max(20, p.mouthHeight * 0.72);
    const iy = Math.max(7, (innerBottomY - innerTopY) / 2);
    outer = `M ${leftX} ${CY} C ${leftX} ${CY - oy} ${CX - halfW * 0.45} ${CY - oy} ${CX} ${CY - oy} C ${CX + halfW * 0.45} ${CY - oy} ${rightX} ${CY - oy} ${rightX} ${CY} C ${rightX} ${CY + oy} ${CX + halfW * 0.45} ${CY + oy} ${CX} ${CY + oy} C ${CX - halfW * 0.45} ${CY + oy} ${leftX} ${CY + oy} ${leftX} ${CY} Z`;
    inner = `M ${innerLeftX} ${CY} C ${innerLeftX} ${CY - iy} ${CX - innerHalf * 0.45} ${CY - iy} ${CX} ${CY - iy} C ${CX + innerHalf * 0.45} ${CY - iy} ${innerRightX} ${CY - iy} ${innerRightX} ${CY} C ${innerRightX} ${CY + iy} ${CX + innerHalf * 0.45} ${CY + iy} ${CX} ${CY + iy} C ${CX - innerHalf * 0.45} ${CY + iy} ${innerLeftX} ${CY + iy} ${innerLeftX} ${CY} Z`;
  } else if (p.mouthStyle === 'angular') {
    const ot = Math.max(34, p.mouthHeight * 0.7);
    const ob = Math.max(38, p.mouthHeight * 0.82);
    const it = Math.max(9, CY - innerTopY);
    const ib = Math.max(9, innerBottomY - CY);
    outer = `M ${leftX} ${CY - p.smile * 0.15} L ${CX - halfW * 0.5} ${CY - ot} L ${CX + p.skew * 0.35} ${CY - ot * 0.82} L ${CX + halfW * 0.53} ${CY - ot * 0.93} L ${rightX} ${CY + p.smile * 0.12} L ${CX + halfW * 0.38} ${CY + ob} L ${CX - halfW * 0.18} ${CY + ob + wavy * 0.25} L ${leftX} ${CY - p.smile * 0.15} Z`;
    inner = `M ${innerLeftX} ${CY} L ${CX - innerHalf * 0.48} ${CY - it} L ${CX} ${CY - it * 0.78} L ${CX + innerHalf * 0.5} ${CY - it * 0.9} L ${innerRightX} ${CY} L ${CX + innerHalf * 0.34} ${CY + ib} L ${CX - innerHalf * 0.2} ${CY + ib} Z`;
  }

  const innerBounds: InnerBounds = {
    left: innerLeftX,
    right: innerRightX,
    top: innerTopY,
    bottom: innerBottomY,
    centerY: (innerTopY + innerBottomY) / 2,
    height: innerBottomY - innerTopY,
    width: innerW,
    cx: CX,
    cy: CY,
  };

  return {
    outerPath: outer,
    innerPath: inner,
    innerBounds,
    outerBounds: { left: leftX, right: rightX, top: topY, bottom: bottomY },
  };
}

function topArchY(x: number, b: InnerBounds): number {
  const t = (x - b.cx) / (b.width / 2);
  const ct = clamp(t, -1, 1);
  const cornerY = b.centerY - b.height * 0.1;
  return b.top + (cornerY - b.top) * ct * ct;
}

function bottomArchY(x: number, b: InnerBounds): number {
  const t = (x - b.cx) / (b.width / 2);
  const ct = clamp(t, -1, 1);
  const cornerY = b.centerY + b.height * 0.1;
  return b.bottom - (b.bottom - cornerY) * ct * ct;
}

export function toothPath(
  x: number,
  baseY: number,
  w: number,
  h: number,
  style: ToothStyle | string,
  isLower: boolean,
  seedRnd?: number
): string {
  const r = Math.min(7, w * 0.26, Math.abs(h) * 0.28);
  const hw = w / 2;
  const tipY = isLower ? baseY - Math.abs(h) : baseY + Math.abs(h);
  const tipX = x + (seedRnd !== undefined ? (seedRnd - 0.5) * w * 0.08 : 0);
  let d = '';

  switch (style) {
    case 'square':
      d = `M ${(x - hw).toFixed(1)} ${baseY.toFixed(1)} L ${(x + hw).toFixed(1)} ${baseY.toFixed(1)} L ${(x + hw).toFixed(1)} ${tipY.toFixed(1)} L ${(x - hw).toFixed(1)} ${tipY.toFixed(1)} Z`;
      break;
    case 'pointed':
      d = `M ${(x - hw).toFixed(1)} ${baseY.toFixed(1)} L ${(x + hw).toFixed(1)} ${baseY.toFixed(1)} L ${tipX.toFixed(1)} ${tipY.toFixed(1)} Z`;
      break;
    case 'fangs': {
      const side = hw * 0.78;
      d = `M ${(x - side).toFixed(1)} ${baseY.toFixed(1)} Q ${x.toFixed(1)} ${((baseY + tipY) / 2 + (isLower ? -6 : 6)).toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)} Q ${x.toFixed(1)} ${((baseY + tipY) / 2 + (isLower ? -6 : 6)).toFixed(1)} ${(x + side).toFixed(1)} ${baseY.toFixed(1)} Z`;
      break;
    }
    case 'bat':
      if (isLower) {
        d = `M ${(x - hw).toFixed(1)} ${baseY.toFixed(1)} 
             Q ${(x - hw).toFixed(1)} ${((baseY + tipY) / 2).toFixed(1)} ${(x - hw * 0.2).toFixed(1)} ${tipY.toFixed(1)}
             Q ${x.toFixed(1)} ${(tipY - 4).toFixed(1)} ${(x + hw * 0.2).toFixed(1)} ${tipY.toFixed(1)}
             Q ${(x + hw).toFixed(1)} ${((baseY + tipY) / 2).toFixed(1)} ${(x + hw).toFixed(1)} ${baseY.toFixed(1)} Z`;
      } else {
        d = `M ${(x - hw).toFixed(1)} ${baseY.toFixed(1)} L ${(x + hw).toFixed(1)} ${baseY.toFixed(1)} 
             L ${(x + hw).toFixed(1)} ${(tipY - r).toFixed(1)} Q ${(x + hw).toFixed(1)} ${tipY.toFixed(1)} ${(x + hw - r).toFixed(1)} ${tipY.toFixed(1)}
             L ${(x - hw + r).toFixed(1)} ${tipY.toFixed(1)} Q ${(x - hw).toFixed(1)} ${tipY.toFixed(1)} ${(x - hw).toFixed(1)} ${(tipY - r).toFixed(1)} Z`;
      }
      break;
    case 'molar':
      d = `M ${(x - hw).toFixed(1)} ${baseY.toFixed(1)} L ${(x + hw).toFixed(1)} ${baseY.toFixed(1)} 
         L ${(x + hw).toFixed(1)} ${(tipY - (isLower ? -1 : 1) * 3).toFixed(1)} 
         Q ${(x + hw).toFixed(1)} ${tipY.toFixed(1)} ${(x + hw * 0.5).toFixed(1)} ${tipY.toFixed(1)}
         L ${(x + hw * 0.15).toFixed(1)} ${tipY.toFixed(1)}
         Q ${x.toFixed(1)} ${(tipY + (isLower ? 3 : -3)).toFixed(1)} ${(x - hw * 0.15).toFixed(1)} ${tipY.toFixed(1)}
         L ${(x - hw * 0.5).toFixed(1)} ${tipY.toFixed(1)} Q ${(x - hw).toFixed(1)} ${tipY.toFixed(1)} ${(x - hw).toFixed(1)} ${(tipY - (isLower ? -1 : 1) * 3).toFixed(1)} Z`;
      break;
    case 'drip': {
      const lean = ((seedRnd ?? 0.5) - 0.5) * w * 0.32;
      const neck = hw * 0.78;
      d = `M ${x - hw} ${baseY} Q ${x - neck} ${(baseY + tipY) / 2} ${x + lean} ${tipY} Q ${x + neck} ${(baseY + tipY) / 2} ${x + hw} ${baseY} Z`;
      break;
    }
    case 'shark': {
      const lean = ((seedRnd ?? 0.5) - 0.5) * w * 0.24;
      d = `M ${x - hw} ${baseY} L ${x + hw} ${baseY} L ${x + lean} ${tipY} Z`;
      break;
    }
    case 'irregular': {
      const jag = seedRnd ?? 0.5;
      const hVar = Math.abs(h) * (0.7 + jag * 0.6);
      const tY = isLower ? baseY - hVar : baseY + hVar;
      d = `M ${(x - hw).toFixed(1)} ${baseY.toFixed(1)} L ${(x + hw).toFixed(1)} ${baseY.toFixed(1)} 
           L ${(x + hw * (0.6 + jag * 0.2)).toFixed(1)} ${(tY - (isLower ? -1 : 1) * (jag * 8)).toFixed(1)}
           L ${tipX.toFixed(1)} ${tY.toFixed(1)} L ${(x - hw * (0.5 + jag * 0.3)).toFixed(1)} ${(tY - (isLower ? -1 : 1) * (jag * 6)).toFixed(1)} Z`;
      break;
    }
    case 'rounded':
    default:
      if (isLower) {
        d = `M ${(x - hw).toFixed(1)} ${baseY.toFixed(1)} L ${(x + hw).toFixed(1)} ${baseY.toFixed(1)} 
           L ${(x + hw).toFixed(1)} ${(tipY + r).toFixed(1)} Q ${(x + hw).toFixed(1)} ${tipY.toFixed(1)} ${(x + hw - r).toFixed(1)} ${tipY.toFixed(1)}
           L ${(x - hw + r).toFixed(1)} ${tipY.toFixed(1)} Q ${(x - hw).toFixed(1)} ${tipY.toFixed(1)} ${(x - hw).toFixed(1)} ${(tipY + r).toFixed(1)} Z`;
      } else {
        d = `M ${(x - hw).toFixed(1)} ${baseY.toFixed(1)} L ${(x + hw).toFixed(1)} ${baseY.toFixed(1)} 
           L ${(x + hw).toFixed(1)} ${(tipY - r).toFixed(1)} Q ${(x + hw).toFixed(1)} ${tipY.toFixed(1)} ${(x + hw - r).toFixed(1)} ${tipY.toFixed(1)}
           L ${(x - hw + r).toFixed(1)} ${tipY.toFixed(1)} Q ${(x - hw).toFixed(1)} ${tipY.toFixed(1)} ${(x - hw).toFixed(1)} ${(tipY - r).toFixed(1)} Z`;
      }
      break;
  }
  return d.replace(/\s+/g, ' ').trim();
}

export function generateTeethSet(
  bounds: InnerBounds,
  count: number,
  w: number,
  h: number,
  spacing: number,
  offsetY: number,
  style: ToothStyle,
  gap: number,
  irregular: number,
  fangBoost: number,
  isLower: boolean
): string[] {
  if (count <= 0 || !bounds || bounds.height < 4) return [];

  const total = count * w + (count - 1) * spacing + (gap || 0);
  let start = bounds.cx - total / 2 + w / 2;
  const paths: string[] = [];

  for (let i = 0; i < count; i++) {
    let x = start + i * (w + spacing);
    if (gap > 0) {
      if (count % 2 === 0) {
        if (i >= count / 2) x += gap;
      } else {
        const mid = Math.floor(count / 2);
        if (i === mid) x += gap / 2;
        else if (i > mid) x += gap;
      }
    }

    const archY = isLower ? bottomArchY(x, bounds) : topArchY(x, bounds);
    const baseY = isLower ? archY - 2 + offsetY : archY + 2 + offsetY;

    const rnd = 0.5 + Math.sin(i * 1.7 + count * 0.4) * 0.5;

    if (irregular > 0) {
      const modW = w * (1 + (rnd - 0.5) * irregular * 0.6);
      const modH = h * (1 + (rnd - 0.5) * irregular * 0.7);
      let boost = 1;
      if (fangBoost > 0) {
        if (i === 0 || i === count - 1 || i === 1 || i === count - 2) {
          const isEdge = i === 0 || i === count - 1;
          boost = 1 + fangBoost * (isEdge ? 0.9 : 0.6);
        }
      }
      const finalH = modH * boost;
      const d = toothPath(x, baseY, modW, finalH, style, isLower, rnd);
      paths.push(d);
    } else {
      let boost = 1;
      if (fangBoost > 0) {
        if (i === 0 || i === count - 1 || i === 1 || i === count - 2) {
          const isEdge = i === 0 || i === count - 1;
          boost = 1 + fangBoost * (isEdge ? 0.9 : 0.6);
        }
      }
      const finalH = h * boost;
      const d = toothPath(x, baseY, w, finalH, style, isLower, rnd);
      paths.push(d);
    }
  }
  return paths;
}

export function generateSingleTooth(style: string, w = 96, h = 128): string {
  const cx = 310;
  const cy = 230;
  // Map single tooth styles to tooth styles
  const styleMap: Record<string, string> = {
    incisor: 'rounded',
    canine: 'pointed',
    fang: 'fangs',
    molar: 'molar',
    bat: 'bat',
  };
  const mappedStyle = styleMap[style] || style;
  return toothPath(cx, cy - h / 2, w, h, mappedStyle, false, 0.5);
}
