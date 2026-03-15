/**
 * JSON ↔ XML conversion engine using fast-xml-parser.
 */

import { XMLParser, XMLBuilder } from 'fast-xml-parser';

const parserOptions = {
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  allowBooleanAttributes: true,
  parseTagValue: true,
  trimValues: true,
};

const builderOptions = {
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  format: true,
  indentBy: '  ',
  suppressEmptyNode: false,
};

export function jsonToXml(jsonStr: string): string {
  const parsed = JSON.parse(jsonStr);
  const builder = new XMLBuilder(builderOptions);
  const xml = builder.build(parsed);
  return `<?xml version="1.0" encoding="UTF-8"?>\n${xml}`;
}

export function xmlToJson(xmlStr: string, indent: number = 2): string {
  const parser = new XMLParser(parserOptions);
  const result = parser.parse(xmlStr);
  return JSON.stringify(result, null, indent);
}

export function detectFormat(input: string): 'json' | 'xml' | 'unknown' {
  const trimmed = input.trim();
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    return 'json';
  }
  if (trimmed.startsWith('<')) {
    return 'xml';
  }
  return 'unknown';
}
