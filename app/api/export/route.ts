import { NextRequest, NextResponse } from 'next/server';
import { JSDOM } from 'jsdom';
import { exportRequestSchema } from '@/lib/qr/schema';
import { getPresetSettings, WEB_PRESET, PRINT_PRESET } from '@/lib/qr/presets';
import { generateTextLogoBuffer } from '@/lib/qr/textLogo';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = exportRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parsed.error.issues },
        { status: 400 }
      );
    }

    const { settings, exportType, preset } = parsed.data;
    const presetSettings = getPresetSettings(preset);
    const finalSize = preset === 'web' ? WEB_PRESET.size : PRINT_PRESET.size;
    const finalMargin = preset === 'web' ? WEB_PRESET.margin : PRINT_PRESET.margin;

    // Setup JSDOM for server-side rendering
    const dom = new JSDOM('<!DOCTYPE html><html><body><div id="qr"></div></body></html>', {
      pretendToBeVisual: true,
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (global as any).window = dom.window;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (global as any).document = dom.window.document;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (global as any).XMLSerializer = dom.window.XMLSerializer;

    // Dynamically import qr-code-styling (needs DOM)
    const QRCodeStyling = (await import('qr-code-styling')).default;

    // Prepare logo image
    let logoImage: string | undefined;
    if (settings.useTextLogo && settings.textLogo) {
      // Generate text logo as base64
      const logoBuffer = await generateTextLogoBuffer(settings.textLogo, {
        width: 200,
        height: 200,
        color: settings.dotColor,
      });
      logoImage = `data:image/png;base64,${logoBuffer.toString('base64')}`;
    } else if (settings.logoImage) {
      logoImage = settings.logoImage;
    }

    // Create QR code with final settings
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

    const presetConfig = preset === 'web' ? WEB_PRESET : PRINT_PRESET;

    if (exportType === 'svg') {
      const svgData = await qrCode.getRawData('svg');
      if (!svgData) {
        throw new Error('Failed to generate SVG');
      }

      // Convert blob to string
      const svgString = await (svgData as Blob).text();

      return new NextResponse(svgString, {
        headers: {
          'Content-Type': 'image/svg+xml',
          'Content-Disposition': `attachment; filename="qrcode-${preset}-${presetConfig.size}px.svg"`,
        },
      });
    }

    // PNG export
    const pngData = await qrCode.getRawData('png');
    if (!pngData) {
      throw new Error('Failed to generate PNG');
    }

    const arrayBuffer = await (pngData as Blob).arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': `attachment; filename="qrcode-${preset}-${presetConfig.size}px.png"`,
      },
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Export failed' },
      { status: 500 }
    );
  }
}
