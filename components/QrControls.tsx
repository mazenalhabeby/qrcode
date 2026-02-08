'use client';

import type { QRSettings, DotType, CornerSquareType, CornerDotType, ErrorCorrectionLevel } from '@/lib/qr/types';

interface QrControlsProps {
  settings: QRSettings;
  onChange: (settings: Partial<QRSettings>) => void;
}

const DOT_TYPES: { value: DotType; label: string }[] = [
  { value: 'rounded', label: 'Rounded' },
  { value: 'dots', label: 'Dots' },
  { value: 'extra-rounded', label: 'Extra Rounded' },
  { value: 'square', label: 'Square' },
  { value: 'classy', label: 'Classy' },
  { value: 'classy-rounded', label: 'Classy Rounded' },
];

const CORNER_SQUARE_TYPES: { value: CornerSquareType; label: string }[] = [
  { value: 'extra-rounded', label: 'Extra Rounded' },
  { value: 'dot', label: 'Dot' },
  { value: 'square', label: 'Square' },
];

const CORNER_DOT_TYPES: { value: CornerDotType; label: string }[] = [
  { value: 'dot', label: 'Dot' },
  { value: 'square', label: 'Square' },
];

const ERROR_LEVELS: { value: ErrorCorrectionLevel; label: string; desc: string }[] = [
  { value: 'L', label: 'Low (7%)', desc: 'Smallest' },
  { value: 'M', label: 'Medium (15%)', desc: 'Balanced' },
  { value: 'Q', label: 'Quartile (25%)', desc: 'Good' },
  { value: 'H', label: 'High (30%)', desc: 'Best' },
];

export default function QrControls({ settings, onChange }: QrControlsProps) {
  return (
    <div className="space-y-5">
      {/* Payload Input */}
      <div>
        <label className="block text-sm font-medium text-white/80 mb-2">
          URL or Text
        </label>
        <input
          type="text"
          value={settings.payload}
          onChange={(e) => onChange({ payload: e.target.value })}
          placeholder="https://example.com"
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
        />
      </div>

      {/* Style Selects in Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Dot Style */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-2">
            Dot Style
          </label>
          <select
            value={settings.dotType}
            onChange={(e) => onChange({ dotType: e.target.value as DotType })}
            className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer"
          >
            {DOT_TYPES.map((type) => (
              <option key={type.value} value={type.value} className="bg-slate-800">
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Corner Eyes Style */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-2">
            Corner Eyes
          </label>
          <select
            value={settings.cornerSquareType}
            onChange={(e) => onChange({ cornerSquareType: e.target.value as CornerSquareType })}
            className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer"
          >
            {CORNER_SQUARE_TYPES.map((type) => (
              <option key={type.value} value={type.value} className="bg-slate-800">
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Corner Dot Style */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-2">
            Corner Dot
          </label>
          <select
            value={settings.cornerDotType}
            onChange={(e) => onChange({ cornerDotType: e.target.value as CornerDotType })}
            className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer"
          >
            {CORNER_DOT_TYPES.map((type) => (
              <option key={type.value} value={type.value} className="bg-slate-800">
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Error Correction Level */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-2">
            Error Correction
          </label>
          <select
            value={settings.errorCorrectionLevel}
            onChange={(e) => onChange({ errorCorrectionLevel: e.target.value as ErrorCorrectionLevel })}
            className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer"
          >
            {ERROR_LEVELS.map((level) => (
              <option key={level.value} value={level.value} className="bg-slate-800">
                {level.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Colors Section */}
      <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-4">
        <h4 className="text-sm font-medium text-white/60 uppercase tracking-wider">Colors</h4>

        {/* QR Color */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-2">
            QR Code Color
          </label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={settings.dotColor}
              onChange={(e) => onChange({ dotColor: e.target.value })}
              className="w-14 h-11 rounded-xl cursor-pointer border-2 border-white/20 bg-transparent p-1"
            />
            <input
              type="text"
              value={settings.dotColor}
              onChange={(e) => onChange({ dotColor: e.target.value })}
              className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Background Color */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-2">
            Background Color
          </label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={settings.backgroundColor}
              onChange={(e) => onChange({ backgroundColor: e.target.value })}
              disabled={settings.transparentBackground}
              className="w-14 h-11 rounded-xl cursor-pointer border-2 border-white/20 bg-transparent p-1 disabled:opacity-30 disabled:cursor-not-allowed"
            />
            <input
              type="text"
              value={settings.transparentBackground ? 'transparent' : settings.backgroundColor}
              onChange={(e) => onChange({ backgroundColor: e.target.value })}
              disabled={settings.transparentBackground}
              className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-30 disabled:cursor-not-allowed"
            />
          </div>
        </div>

        {/* Transparent Background Toggle */}
        <label className="flex items-center gap-3 cursor-pointer group p-2 -mx-2 rounded-lg hover:bg-white/5 transition-colors">
          <div className="relative">
            <input
              type="checkbox"
              checked={settings.transparentBackground}
              onChange={(e) => onChange({ transparentBackground: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:bg-purple-500 transition-colors"></div>
            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
          </div>
          <span className="text-sm text-white/70 group-hover:text-white/90 transition-colors">
            Transparent background
          </span>
        </label>
      </div>

      {/* Margin Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-white/80">
            Quiet Zone (Margin)
          </label>
          <span className="text-sm text-purple-400 font-mono">{settings.margin}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={settings.margin}
          onChange={(e) => onChange({ margin: parseInt(e.target.value) })}
          className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-purple-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg"
        />
      </div>
    </div>
  );
}
