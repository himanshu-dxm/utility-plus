/**
 * Base64 encoding/decoding engine.
 * Supports text and binary (Buffer) input.
 */

export function encodeText(text: string): string {
  return Buffer.from(text, 'utf-8').toString('base64');
}

export function decodeText(base64: string): string {
  return Buffer.from(base64, 'base64').toString('utf-8');
}

export function encodeBuffer(data: Uint8Array): string {
  return Buffer.from(data).toString('base64');
}

export function decodeToBuffer(base64: string): Buffer {
  return Buffer.from(base64, 'base64');
}

export function isValidBase64(str: string): boolean {
  const base64Regex = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
  return base64Regex.test(str.replace(/\s/g, ''));
}
