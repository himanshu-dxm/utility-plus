import { BasePanel } from './BasePanel';
import * as urlEngine from '../engines/urlEngine';

export class UrlParserPanel extends BasePanel {
  protected readonly viewType = 'utilities-plus.urlParser';
  protected readonly title = 'URL Parser';
  protected readonly htmlFile = 'urlParser.html';

  protected handleMessage(message: { command: string; payload?: any }): void {
    const { command, payload } = message;

    try {
      switch (command) {
        case 'parse': {
          const parsed = urlEngine.parseUrl(payload.input);
          this.postMessage({ command: 'parsedUrl', payload: parsed });
          break;
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      this.postMessage({ command: 'error', payload: { message: msg } });
    }
  }
}
