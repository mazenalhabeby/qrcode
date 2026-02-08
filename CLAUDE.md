# CLAUDE.md

You are an AI Engineering assistant. Build a **local-first QR Code Studio** that generates **print-ready, styled QR codes** (like the provided sample: rounded/blobby modules, rounded corner eyes, center logo/text), with a **frontend live preview** and **one-click downloads** for:

- **Web** (SVG, PNG)
- **Print / DTF** (PNG at 300 DPI metadata + large pixel dimensions + optional transparent background)

No third-party QR websites or hosted generators. Everything runs locally in code.

---

## Product Goal

Create a small app that lets a user:

1. Enter a URL/text payload
2. Choose styling (dots shape, corner eyes, colors, margin/quiet-zone, error correction level)
3. Add center logo (upload image) OR generate a text-logo (“it82”-style)
4. See a **live preview**
5. Download as **SVG** and **PNG** with presets:
   - Web: 512–1024px
   - Print: 3000–6000px (depending on physical size), transparent optional

---

## Tech Stack (Best Practice)

### Frontend

- **Next.js (App Router)** + TypeScript
- TailwindCSS
- State management: simple `useState` / `useReducer` (no need for Zustand here)
- Live preview via `<canvas>` and `<img>` fallback
- File upload via `<input type="file">`

### QR Generation (Local Code)

- Use **qr-code-styling** (supports rounded dots + corner eyes + logo)
- In Next.js:
  - Use it in the **client** for live preview
  - Also provide a **server route** for high-res export to avoid browser memory limits

### Server-side Export

- Next.js route handler: `/app/api/export/route.ts`
- Use **node-canvas** + **jsdom** to render PNG reliably
- Return files as `application/octet-stream` with proper filenames

### Quality Requirements

- Default **error correction = H**
- Maintain **quiet zone** (margin) always (>= 4 modules, configurable)
- Clamp logo size to safe range (max 35% of QR area)
- Validate URL and disallow empty payload

---

## Project Structure

Use this structure:

/app
/page.tsx # main UI
/api
/export
route.ts # server export: PNG/SVG
/components
QrPreview.tsx # live preview canvas
QrControls.tsx # form controls
PresetButtons.tsx # Web / Print presets
LogoUploader.tsx # upload or text-logo
/lib
qr
presets.ts # web/print presets
schema.ts # zod validation for settings
types.ts # TS types
textLogo.ts # generate "it82" style logo png buffer
sanitize.ts # payload sanitization
/styles
globals.css
/public
sample-logo.png # optional
README.md

---

## Functional Requirements

### A) Live Preview

- Render QR in browser as user changes settings.
- Debounce input updates (150–300ms).
- Provide "Scan test" tip and “contrast check” warnings.

### B) Downloads

Provide download buttons:

- Download SVG
- Download PNG (Web)
- Download PNG (Print/DTF)

For print preset:

- Set size large (e.g., 4000x4000 px)
- Embed 300 DPI metadata if feasible; if not, clearly label recommended print sizing:
  - Example: 4000px at 300DPI ≈ 13.3 inches (33.8 cm)
- Allow transparent background toggle

### C) Logo Options

- Upload image (PNG/SVG preferred)
- Or generate a center text mark (like “it82”) using a canvas text renderer:
  - Rounded font style (fallback to system fonts)
  - Black text
  - Transparent background
- Always apply safe padding (logo margin)

### D) Safety/Validation

- Validate payload:
  - If URL: ensure `http://` or `https://` (auto-prepend `https://` if missing)
- Enforce:
  - margin >= 12 px for web, >= 40 px for print
  - logo size <= 0.35
  - error correction default H

---

## Visual Style (to match the sample)

Default style should look close to the image:

- Dots/modules: `rounded` (or `extra-rounded` if supported)
- Corner eyes: `extra-rounded`
- Corner dot: `square` or `dot` depending on closest match
- Color: #000000
- Background: transparent (toggle to white)

---

## Implementation Guidance

### 1) Dependencies

Install:

- qr-code-styling
- zod
- canvas
- jsdom

### 2) Client Preview

- Use `qr-code-styling` in `QrPreview.tsx`
- Render into a container `ref` (qr-code-styling can mount a canvas)
- On setting change, call `qr.update({...})`

### 3) Export API

Server route receives JSON:

- payload
- settings
- exportType: "png" | "svg"
- size preset: "web" | "print"

Server returns:

- SVG string as file
- PNG buffer as file

### 4) Text Logo Generator

Implement `lib/qr/textLogo.ts` that creates a small PNG:

- 500x200 (or square)
- Transparent background
- Center text with bold/rounded look
- Return `Buffer` (server) or `Blob` (client)

---

## Testing Checklist

- Must scan on:
  - iPhone camera
  - Android camera
- Test:
  - With/without logo
  - Small sizes (512px)
  - Print size (4000px)
- Ensure quiet zone not removed by transparent background

---

## Performance Requirements

- Debounced updates in preview
- Avoid regenerating QR from scratch on every keystroke; use `update()`
- For print export, do it server-side

---

## Done Means

The project is complete when:

- User can input URL and see live QR preview
- User can upload logo OR generate text logo
- User can choose web/print presets
- Downloads produce:
  - SVG (scalable, best for print)
  - PNG web size
  - PNG print size suitable for DTF (large + optional transparent)
- Defaults match the sample style as closely as possible

---

## Output Quality Rules

- Prefer SVG for print whenever possible
- Never allow settings that break scannability:
  - Keep margin
  - Keep contrast
  - Keep ECC H by default
  - Limit logo size

---

## README Requirements

Write README with:

- Install
- Dev run
- Export examples
- Print sizing guidance (DTF)
- Common scanning troubleshooting tips

---

## Notes

- Do NOT use any online QR services.
- Do NOT embed tracking by default.
- Keep UI simple and professional: left controls, right preview, download buttons.
