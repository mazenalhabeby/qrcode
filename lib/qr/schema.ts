import { z } from 'zod';

export const dotTypeSchema = z.enum(['square', 'dots', 'rounded', 'extra-rounded', 'classy', 'classy-rounded']);
export const cornerSquareTypeSchema = z.enum(['square', 'dot', 'extra-rounded']);
export const cornerDotTypeSchema = z.enum(['square', 'dot']);
export const errorCorrectionLevelSchema = z.enum(['L', 'M', 'Q', 'H']);

export const qrSettingsSchema = z.object({
  payload: z.string().min(1, 'Payload is required'),
  size: z.number().min(100).max(10000),
  margin: z.number().min(0).max(100),
  dotType: dotTypeSchema,
  cornerSquareType: cornerSquareTypeSchema,
  cornerDotType: cornerDotTypeSchema,
  dotColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color'),
  backgroundColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color'),
  transparentBackground: z.boolean(),
  errorCorrectionLevel: errorCorrectionLevelSchema,
  logoImage: z.string().nullable(),
  logoSize: z.number().min(0).max(0.35),
  logoMargin: z.number().min(0).max(50),
  textLogo: z.string().max(10),
  useTextLogo: z.boolean(),
});

export const exportRequestSchema = z.object({
  settings: qrSettingsSchema,
  exportType: z.enum(['png', 'svg']),
  preset: z.enum(['web', 'print']),
});

export type QRSettingsInput = z.infer<typeof qrSettingsSchema>;
export type ExportRequestInput = z.infer<typeof exportRequestSchema>;
