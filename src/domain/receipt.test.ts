import { describe, expect, it } from 'vitest';
import { receiptKind } from './receipt';

const bytes = (text: string) => Uint8Array.from(text, (letter) => letter.charCodeAt(0));

describe('receiptKind', () => {
  it('recognises photos and PDFs by their content', () => {
    expect(receiptKind(bytes('\xff\xd8\xff\xe0'))).toBe('jpg');
    expect(receiptKind(bytes('\x89PNG\r\n'))).toBe('png');
    expect(receiptKind(bytes('RIFF1234WEBP'))).toBe('webp');
    expect(receiptKind(bytes('%PDF-1.7'))).toBe('pdf');
  });

  it('refuses everything else', () => {
    expect(receiptKind(bytes('<script>alert(1)</script>'))).toBeNull();
    expect(receiptKind(bytes(''))).toBeNull();
  });
});
