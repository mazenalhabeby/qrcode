'use client';

import { useRef } from 'react';
import type { QRSettings } from '@/lib/qr/types';

interface LogoUploaderProps {
  settings: QRSettings;
  onChange: (settings: Partial<QRSettings>) => void;
}

export default function LogoUploader({ settings, onChange }: LogoUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      onChange({
        logoImage: result,
        useTextLogo: false,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    onChange({
      logoImage: null,
      useTextLogo: false,
      textLogo: '',
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const hasLogo = settings.logoImage || (settings.useTextLogo && settings.textLogo);

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-white flex items-center gap-2">
        <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Center Logo
      </h3>

      {/* Upload Option */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">
          Upload Image
        </label>
        <label className="flex items-center justify-center w-full h-24 border-2 border-dashed border-white/20 rounded-xl cursor-pointer hover:border-purple-500/50 hover:bg-white/5 transition-all group">
          <div className="text-center">
            <svg className="w-8 h-8 mx-auto text-white/30 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="mt-1 text-xs text-white/40 group-hover:text-white/60">PNG, JPG, or SVG</p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/svg+xml"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-3 text-white/40 bg-transparent">or</span>
        </div>
      </div>

      {/* Text Logo */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">
          Text Logo
        </label>
        <input
          type="text"
          value={settings.textLogo}
          onChange={(e) => onChange({ textLogo: e.target.value, useTextLogo: e.target.value.length > 0 })}
          placeholder='e.g., "it82"'
          maxLength={10}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
        />
      </div>

      {/* Logo Controls */}
      {hasLogo && (
        <div className="space-y-4 pt-2">
          {/* Logo Size */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-white/70">Logo Size</label>
              <span className="text-sm text-purple-400 font-mono">{Math.round(settings.logoSize * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="0.35"
              step="0.01"
              value={settings.logoSize}
              onChange={(e) => onChange({ logoSize: parseFloat(e.target.value) })}
              className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-purple-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
            />
            <p className="text-xs text-white/40 mt-1">Max 35% for scannability</p>
          </div>

          {/* Logo Margin */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-white/70">Logo Padding</label>
              <span className="text-sm text-purple-400 font-mono">{settings.logoMargin}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              value={settings.logoMargin}
              onChange={(e) => onChange({ logoMargin: parseInt(e.target.value) })}
              className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-purple-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
            />
          </div>

          {/* Remove Logo Button */}
          <button
            onClick={handleRemoveLogo}
            className="w-full py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all border border-red-500/20 hover:border-red-500/40"
          >
            Remove Logo
          </button>
        </div>
      )}
    </div>
  );
}
