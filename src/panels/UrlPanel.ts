import { BasePanel } from './BasePanel';
import * as urlEngine from '../engines/urlEngine';

export class UrlPanel extends BasePanel {
  protected readonly viewType = 'utilities-plus.url';
  protected readonly title = 'URL Encode/Decode';
  protected readonly htmlFile = 'url.html';

  protected handleMessage(message: { command: string; payload?: any }): void {
    const { command, payload } = message;

    try {
      switch (command) {
        case 'encode': {
          const fullUrl = payload.mode === 'full';
          const result = urlEngine.encodeUrl(payload.input, fullUrl);
          this.postMessage({ command: 'result', payload: { output: result } });
          break;
        }
        case 'decode': {
          const fullUrl = payload.mode === 'full';
          const result = urlEngine.decodeUrl(payload.input, fullUrl);
          this.postMessage({ command: 'result', payload: { output: result } });
          break;
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      this.postMessage({ command: 'error', payload: { message: msg } });
    }
  }
}
