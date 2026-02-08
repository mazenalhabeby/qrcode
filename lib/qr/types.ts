export type DotType = 'square' | 'dots' | 'rounded' | 'extra-rounded' | 'classy' | 'classy-rounded';
export type CornerSquareType = 'square' | 'dot' | 'extra-rounded';
export type CornerDotType = 'square' | 'dot';
export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export interface QRSettings {
  payload: string;
  size: number;
  margin: number;
  dotType: DotType;
  cornerSquareType: CornerSquareType;
  cornerDotType: CornerDotType;
  dotColor: string;
  backgroundColor: string;
  transparentBackground: boolean;
  errorCorrectionLevel: ErrorCorrectionLevel;
  logoImage: string | null;
  logoSize: number;
  logoMargin: number;
  textLogo: string;
  useTextLogo: boolean;
}

export interface ExportRequest {
  settings: QRSettings;
  exportType: 'png' | 'svg';
  preset: 'web' | 'print';
}

export interface PresetConfig {
  name: string;
  size: number;
  margin: number;
  description: string;
}
