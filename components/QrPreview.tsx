'use client';

import { useEffect, useRef, useCallback } from 'react';
import type { QRSettings } from '@/lib/qr/types';

interface QrPreviewProps {
  settings: QRSettings;
}

export default function QrPreview({ settings }: QrPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const qrCodeRef = useRef<InstanceType<typeof import('qr-code-styling').default> | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const prevLogoKeyRef = useRef<string>('');

  const createQrCode = useCallback(async () => {
    if (!containerRef.current || !settings.payload) {
      // Clear the container if no payload
      if (containerRef.current && !settings.payload) {
        qrCodeRef.current = null;
      }
      return;
    }

    const QRCodeStyling = (await import('qr-code-styling')).default;

    // Determine logo to use
    let logoImage: string | undefined;
    if (settings.useTextLogo && settings.textLogo) {
      const { generateTextLogoDataUrl } = await import('@/lib/qr/textLogo');
      logoImage = generateTextLogoDataUrl(settings.textLogo, {
        color: settings.dotColor,
      });
    } else if (settings.logoImage) {
      logoImage = settings.logoImage;
    }

    // Create a key to track logo-related changes
    const logoKey = `${logoImage || ''}-${settings.logoSize}-${settings.logoMargin}`;
    const logoChanged = logoKey !== prevLogoKeyRef.current;
    prevLogoKeyRef.current = logoKey;

    const qrOptions = {
      width: 320,
      height: 320,
      data: settings.payload,
      margin: Math.round(settings.margin * (320 / settings.size)),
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
    };

    // Force recreate QR code when logo settings change (update() doesn't handle these well)
    if (qrCodeRef.current && !logoChanged) {
      qrCodeRef.current.update(qrOptions);
    } else {
      // Recreate QR code
      qrCodeRef.current = new QRCodeStyling(qrOptions);
      containerRef.current.innerHTML = '';
      qrCodeRef.current.append(containerRef.current);
    }
  }, [settings]);

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      createQrCode();
    }, 150);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [createQrCode]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="relative rounded-2xl overflow-hidden shadow-2xl"
        style={{
          backgroundImage: settings.transparentBackground
            ? 'repeating-conic-gradient(#374151 0% 25%, #1f2937 0% 50%) 50% / 16px 16px'
            : undefined,
          backgroundColor: settings.transparentBackground ? undefined : '#1f2937',
        }}
      >
        <div
          ref={containerRef}
          className="w-[320px] h-[320px] flex items-center justify-center"
        >
          {!settings.payload && (
            <div className="text-center px-8">
              <svg className="w-16 h-16 mx-auto text-white/20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
              <p className="text-white/40 text-sm">
                Enter a URL or text to generate QR code
              </p>
            </div>
          )}
        </div>
      </div>
      {settings.payload && (
        <p className="text-xs text-white/40">
          Preview at 320px &mdash; Download for full resolution
        </p>
      )}
    </div>
  );
}
