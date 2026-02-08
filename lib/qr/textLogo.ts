/**
 * Generates a text-based logo image (like "it82")
 * Returns a data URL for client-side use
 */
export function generateTextLogoDataUrl(
  text: string,
  options: {
    width?: number;
    height?: number;
    fontSize?: number;
    fontFamily?: string;
    color?: string;
  } = {}
): string {
  const {
    width = 200,
    height = 200,
    fontSize = 60,
    fontFamily = 'Arial, sans-serif',
    color = '#000000',
  } = options;

  // Create SVG for the text logo
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <text
        x="50%"
        y="50%"
        dominant-baseline="central"
        text-anchor="middle"
        font-family="${fontFamily}"
        font-size="${fontSize}"
        font-weight="bold"
        fill="${color}"
      >${escapeXml(text)}</text>
    </svg>
  `.trim();

  // Convert to data URL
  const encoded = btoa(unescape(encodeURIComponent(svg)));
  return `data:image/svg+xml;base64,${encoded}`;
}

/**
 * Escape special XML characters
 */
function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Server-side text logo generation using canvas
 * Returns a PNG buffer
 */
export async function generateTextLogoBuffer(
  text: string,
  options: {
    width?: number;
    height?: number;
    fontSize?: number;
    color?: string;
  } = {}
): Promise<Buffer> {
  const { createCanvas } = await import('canvas');

  const {
    width = 200,
    height = 200,
    fontSize = 60,
    color = '#000000',
  } = options;

  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Transparent background
  ctx.clearRect(0, 0, width, height);

  // Draw text
  ctx.fillStyle = color;
  ctx.font = `bold ${fontSize}px Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2);

  return canvas.toBuffer('image/png');
}
