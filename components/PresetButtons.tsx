'use client';

import { useState, useCallback } from 'react';
import type { QRSettings } from '@/lib/qr/types';
import { WEB_PRESET, PRINT_PRESET } from '@/lib/qr/presets';

interface PresetButtonsProps {
  settings: QRSettings;
}

export default function PresetButtons({ settings }: PresetButtonsProps) {
  const [loading, setLoading] = useState<string | null>(null);

  const handleDownload = useCallback(async (preset: 'web' | 'print', format: 'png' | 'svg') => {
    if (!settings.payload) {
      alert('Please enter a URL or text first');
      return;
    }

    const key = `${preset}-${format}`;
    setLoading(key);

    try {
      const QRCodeStyling = (await import('qr-code-styling')).default;

      const presetConfig = preset === 'web' ? WEB_PRESET : PRINT_PRESET;
      const finalSize = presetConfig.size;
      const finalMargin = presetConfig.margin;

      // Determine logo to use
      let logoImage: string | undefined;
      if (settings.useTextLogo && settings.textLogo) {
        const { generateTextLogoDataUrl } = await import('@/lib/qr/textLogo');
        logoImage = generateTextLogoDataUrl(settings.textLogo, {
          color: settings.dotColor,
          width: Math.round(finalSize * 0.3),
          height: Math.round(finalSize * 0.3),
          fontSize: Math.round(finalSize * 0.1),
        });
      } else if (settings.logoImage) {
        logoImage = settings.logoImage;
      }

      const qrCode = new QRCodeStyling({
        width: finalSize,
        height: finalSize,
        data: settings.payload,
        margin: finalMargin,
        qrOptions: {
          errorCorrectionLevel: settings.errorCorrectionLevel,
        },
        dotsOptions: {
          type: settings.dotType,
          color: settings.dotColor,
        },
        cornersSquareOptions: {
          type: settings.cornerSquareType,
          color: settings.dotColor,
        },
        cornersDotOptions: {
          type: settings.cornerDotType,
          color: settings.dotColor,
        },
        backgroundOptions: {
          color: settings.transparentBackground ? 'transparent' : settings.backgroundColor,
        },
        imageOptions: {
          crossOrigin: 'anonymous',
          margin: settings.logoMargin,
          imageSize: settings.logoSize,
          hideBackgroundDots: true,
        },
        image: logoImage || '',
      });

      const filename = `qrcode-${preset}-${finalSize}px.${format}`;

      await qrCode.download({
        name: filename.replace(`.${format}`, ''),
        extension: format,
      });
    } catch (error) {
      console.error('Download error:', error);
      alert(error instanceof Error ? error.message : 'Download failed');
    } finally {
      setLoading(null);
    }
  }, [settings]);

  const isDisabled = !settings.payload;

  return (
    <div className="space-y-4">
      {/* Web Preset */}
      <div className="p-5 bg-white/5 rounded-xl border border-white/10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-white flex items-center gap-2">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              {WEB_PRESET.name}
            </h3>
            <p className="text-sm text-white/50 mt-1">{WEB_PRESET.description}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => handleDownload('web', 'svg')}
            disabled={isDisabled || loading === 'web-svg'}
            className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl hover:from-blue-500 hover:to-blue-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm font-semibold shadow-lg shadow-blue-500/25 disabled:shadow-none flex items-center justify-center gap-2"
          >
            {loading === 'web-svg' ? (
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            )}
            SVG
          </button>
          <button
            onClick={() => handleDownload('web', 'png')}
            disabled={isDisabled || loading === 'web-png'}
            className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl hover:from-blue-500 hover:to-blue-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm font-semibold shadow-lg shadow-blue-500/25 disabled:shadow-none flex items-center justify-center gap-2"
          >
            {loading === 'web-png' ? (
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            )}
            PNG
          </button>
        </div>
      </div>

      {/* Print Preset */}
      <div className="p-5 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl border border-green-500/20">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-white flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              {PRINT_PRESET.name}
            </h3>
            <p className="text-sm text-white/50 mt-1">{PRINT_PRESET.description}</p>
          </div>
          <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded-md">
            300 DPI
          </span>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => handleDownload('print', 'svg')}
            disabled={isDisabled || loading === 'print-svg'}
            className="flex-1 py-3 px-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl hover:from-green-500 hover:to-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm font-semibold shadow-lg shadow-green-500/25 disabled:shadow-none flex items-center justify-center gap-2"
          >
            {loading === 'print-svg' ? (
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            )}
            SVG
          </button>
          <button
            onClick={() => handleDownload('print', 'png')}
            disabled={isDisabled || loading === 'print-png'}
            className="flex-1 py-3 px-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl hover:from-green-500 hover:to-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm font-semibold shadow-lg shadow-green-500/25 disabled:shadow-none flex items-center justify-center gap-2"
          >
            {loading === 'print-png' ? (
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            )}
            PNG
          </button>
        </div>
      </div>

      {/* Tips */}
      <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
        <svg className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-sm text-amber-200/80">
          Use <strong>SVG</strong> for best print quality. <strong>PNG</strong> is recommended for DTF printing or when SVG is not supported.
        </p>
      </div>
    </div>
  );
}
