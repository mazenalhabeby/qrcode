import type { PresetConfig, QRSettings } from './types';

export const WEB_PRESET: PresetConfig = {
  name: 'Web',
  size: 1024,
  margin: 20,
  description: '1024px - optimized for web display',
};

export const PRINT_PRESET: PresetConfig = {
  name: 'Print / DTF',
  size: 4000,
  margin: 60,
  description: '4000px at 300 DPI ≈ 13.3 inches (33.8 cm)',
};

export const DEFAULT_SETTINGS: QRSettings = {
  payload: '',
  size: 1024,
  margin: 20,
  dotType: 'rounded',
  cornerSquareType: 'extra-rounded',
  cornerDotType: 'dot',
  dotColor: '#000000',
  backgroundColor: '#ffffff',
  transparentBackground: true,
  errorCorrectionLevel: 'H',
  logoImage: null,
  logoSize: 0.25,
  logoMargin: 10,
  textLogo: '',
  useTextLogo: false,
};

export function getPresetSettings(preset: 'web' | 'print'): Partial<QRSettings> {
  if (preset === 'web') {
    return {
      size: WEB_PRESET.size,
      margin: WEB_PRESET.margin,
    };
  }
  return {
    size: PRINT_PRESET.size,
    margin: PRINT_PRESET.margin,
  };
}
