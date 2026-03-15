/**
 * Binary ↔ Hex conversion engine.
 * Supports binary strings, decimal, and hex formats.
 */

export function binaryToHex(binaryStr: string): string {
  // Clean input: remove spaces, 0b prefixes
  const cleaned = binaryStr.replace(/\s+/g, ' ').trim();
  const bytes = cleaned.split(' ');

  return bytes
    .map((byte) => {
      const clean = byte.replace(/^0b/i, '');
      if (!/^[01]+$/.test(clean)) {
        throw new Error(`Invalid binary value: "${byte}"`);
      }
      const decimal = parseInt(clean, 2);
      return decimal.toString(16).toUpperCase().padStart(2, '0');
    })
    .join(' ');
}

export function hexToBinary(hexStr: string): string {
  const cleaned = hexStr.replace(/\s+/g, ' ').trim();
  const bytes = cleaned.split(' ');

  return bytes
    .map((byte) => {
      const clean = byte.replace(/^0x/i, '');
      if (!/^[0-9A-Fa-f]+$/.test(clean)) {
        throw new Error(`Invalid hex value: "${byte}"`);
      }
      const decimal = parseInt(clean, 16);
      return decimal.toString(2).padStart(8, '0');
    })
    .join(' ');
}

export function textToHex(text: string): string {
  return Array.from(Buffer.from(text, 'utf-8'))
    .map((b) => b.toString(16).toUpperCase().padStart(2, '0'))
    .join(' ');
}

export function hexToText(hexStr: string): string {
  const cleaned = hexStr.replace(/0x/gi, '').replace(/\s+/g, '');
  if (!/^[0-9A-Fa-f]*$/.test(cleaned)) {
    throw new Error('Invalid hex string');
  }
  const bytes: number[] = [];
  for (let i = 0; i < cleaned.length; i += 2) {
    bytes.push(parseInt(cleaned.substring(i, i + 2), 16));
  }
  return Buffer.from(bytes).toString('utf-8');
}

export function textToBinary(text: string): string {
  return Array.from(Buffer.from(text, 'utf-8'))
    .map((b) => b.toString(2).padStart(8, '0'))
    .join(' ');
}

export function binaryToText(binaryStr: string): string {
  const cleaned = binaryStr.replace(/\s+/g, ' ').trim();
  const bytes = cleaned.split(' ');
  const buffer = Buffer.from(
    bytes.map((b) => {
      const clean = b.replace(/^0b/i, '');
      if (!/^[01]+$/.test(clean)) {
        throw new Error(`Invalid binary value: "${b}"`);
      }
      return parseInt(clean, 2);
    })
  );
  return buffer.toString('utf-8');
}
