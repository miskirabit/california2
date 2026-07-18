export interface MouthParams {
  mouthStyle: 'organic' | 'capsule' | 'angular';
  mouthWidth: number;
  mouthHeight: number;
  lipThickness: number;
  upperCurve: number;
  lowerCurve: number;
  cupidBow: number;
  cornerSharp: number;
  smile: number;
  wavy: number;
  skew: number;
  mouthColor: string;
  innerColor: string;
  upperCount: number;
  upperToothWidth: number;
  upperToothHeight: number;
  upperSpacing: number;
  upperY: number;
  upperGap: number;
  upperIrregular: number;
  upperFangBoost: number;
  upperStyle: ToothStyle;
  showLower: boolean;
  lowerCount: number;
  lowerToothWidth: number;
  lowerToothHeight: number;
  lowerSpacing: number;
  lowerY: number;
  lowerStyle: ToothStyle;
  teethColor: string;
  bgColor: string;
  singleStyle: SingleToothStyle;
}

export type ToothStyle = 
  | 'rounded' 
  | 'square' 
  | 'pointed' 
  | 'fangs' 
  | 'bat' 
  | 'molar' 
  | 'irregular' 
  | 'drip' 
  | 'shark';

export type SingleToothStyle = 'incisor' | 'canine' | 'fang' | 'molar' | 'bat';

export type ViewMode = 'ambos' | 'boca' | 'dientes' | 'diente';

export type PanelType = 'styles' | 'mouth' | 'teeth' | 'color' | 'export';

export interface InnerBounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
  centerY: number;
  height: number;
  width: number;
  cx: number;
  cy: number;
}

export interface MouthPaths {
  outerPath: string;
  innerPath: string;
  innerBounds: InnerBounds;
  outerBounds: {
    left: number;
    right: number;
    top: number;
    bottom: number;
  };
}
