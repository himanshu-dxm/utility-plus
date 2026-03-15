import { BasePanel } from './BasePanel';
import * as jsonXmlEngine from '../engines/jsonXmlEngine';

export class JsonXmlPanel extends BasePanel {
  protected readonly viewType = 'utilities-plus.jsonXml';
  protected readonly title = 'JSON ↔ XML Converter';
  protected readonly htmlFile = 'jsonXml.html';

  protected handleMessage(message: { command: string; payload?: any }): void {
    const { command, payload } = message;

    try {
      switch (command) {
        case 'jsonToXml': {
          const result = jsonXmlEngine.jsonToXml(payload.input);
          this.postMessage({ command: 'result', payload: { output: result } });
          break;
        }
        case 'xmlToJson': {
          const result = jsonXmlEngine.xmlToJson(payload.input);
          this.postMessage({ command: 'result', payload: { output: result } });
          break;
        }
        case 'autoConvert': {
          const format = jsonXmlEngine.detectFormat(payload.input);
          if (format === 'json') {
            const result = jsonXmlEngine.jsonToXml(payload.input);
            this.postMessage({ command: 'result', payload: { output: result } });
          } else if (format === 'xml') {
            const result = jsonXmlEngine.xmlToJson(payload.input);
            this.postMessage({ command: 'result', payload: { output: result } });
          } else {
            this.postMessage({
              command: 'error',
              payload: { message: 'Cannot detect format. Input must start with { or [ (JSON) or < (XML).' },
            });
          }
          break;
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      this.postMessage({ command: 'error', payload: { message: msg } });
    }
  }
}
