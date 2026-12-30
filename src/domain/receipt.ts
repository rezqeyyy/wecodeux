export const MAX_RECEIPT_BYTES = 4 * 1024 * 1024;

/** File endings we accept, with the type they are served as. */
export const receiptTypes = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  pdf: 'application/pdf',
} as const;
export type ReceiptKind = keyof typeof receiptTypes;

const startsWith = (bytes: Uint8Array, text: string, from = 0) =>
  [...text].every((letter, i) => bytes[from + i] === letter.charCodeAt(0));

/** Looks at the content itself, because a file name or type can say anything. */
export function receiptKind(bytes: Uint8Array): ReceiptKind | null {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpg';
  if (startsWith(bytes, '\x89PNG')) return 'png';
  if (startsWith(bytes, 'RIFF') && startsWith(bytes, 'WEBP', 8)) return 'webp';
  if (startsWith(bytes, '%PDF-')) return 'pdf';
  return null;
}

export const kindFromPath = (path: string) => path.split('.').pop() as ReceiptKind;
