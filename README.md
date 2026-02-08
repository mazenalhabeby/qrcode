# QR Code Studio

A local-first QR code generator that creates print-ready, styled QR codes with live preview and one-click downloads. No data is sent to external servers.

## Features

- **Live Preview**: See changes instantly as you adjust settings
- **Styled QR Codes**: Rounded dots, custom corner eyes, and color options
- **Center Logo**: Upload an image or generate a text-based logo
- **Multiple Export Formats**:
  - SVG (scalable, best for print)
  - PNG for web (1024px)
  - PNG for print/DTF (4000px at 300 DPI)
- **Transparent Background**: Optional for DTF printing
- **High Error Correction**: Default H level for maximum reliability with logos

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Export Options

### Web Preset
- **Size**: 1024 x 1024 pixels
- **Use case**: Websites, social media, digital displays

### Print / DTF Preset
- **Size**: 4000 x 4000 pixels
- **Resolution**: Suitable for 300 DPI printing
- **Physical size at 300 DPI**: ~13.3 inches (33.8 cm)
- **Use case**: T-shirt printing, vinyl, banners

## Print Sizing Guide

| Export Size | At 300 DPI | At 150 DPI |
|-------------|------------|------------|
| 1024px      | 3.4 in     | 6.8 in     |
| 2000px      | 6.7 in     | 13.3 in    |
| 4000px      | 13.3 in    | 26.7 in    |
| 6000px      | 20 in      | 40 in      |

## Scanning Troubleshooting

If your QR code doesn't scan:

1. **Check contrast**: Ensure the QR is darker than the background
2. **Verify quiet zone**: Keep the margin/quiet zone visible (at least 4 modules)
3. **Reduce logo size**: Keep logo under 35% of QR area
4. **Use high error correction**: Always use H level when adding logos
5. **Test before printing**: Scan with both iPhone and Android cameras
6. **Check print quality**: Ensure the print is crisp without smudging

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- TailwindCSS
- qr-code-styling (QR generation)
- canvas + jsdom (server-side rendering)
- zod (validation)

## Project Structure

```
/app
  /page.tsx              # Main UI
  /api/export/route.ts   # Server-side export
/components
  QrPreview.tsx          # Live preview
  QrControls.tsx         # Settings form
  LogoUploader.tsx       # Logo upload/text
  PresetButtons.tsx      # Download buttons
/lib/qr
  types.ts               # TypeScript types
  schema.ts              # Zod validation
  presets.ts             # Web/print presets
  textLogo.ts            # Text logo generator
  sanitize.ts            # Payload sanitization
```

## License

MIT
