/**
 * XSLT transformation engine using xslt-processor v5 (class-based API).
 */

import { Xslt, XmlParser } from 'xslt-processor';

const xslt = new Xslt();
const parser = new XmlParser();

export async function transform(xsltContent: string, xmlContent: string): Promise<string> {
  try {
    const result = await xslt.xsltProcess(parser.xmlParse(xmlContent), parser.xmlParse(xsltContent));
    return result;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`XSLT transformation failed: ${message}`);
  }
}
