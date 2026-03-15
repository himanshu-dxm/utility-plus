import { BasePanel } from './BasePanel';
import * as base64Engine from '../engines/base64Engine';

export class Base64Panel extends BasePanel {
  protected readonly viewType = 'utilities-plus.base64';
  protected readonly title = 'Base64 Encode/Decode';
  protected readonly htmlFile = 'base64.html';

  protected handleMessage(message: { command: string; payload?: any }): void {
    const { command, payload } = message;

    try {
      switch (command) {
        case 'encode': {
          const result = base64Engine.encodeText(payload.input);
          this.postMessage({ command: 'result', payload: { output: result } });
          break;
        }
        case 'decode': {
          if (!base64Engine.isValidBase64(payload.input)) {
            this.postMessage({ command: 'error', payload: { message: 'Invalid Base64 string' } });
            return;
          }
          const result = base64Engine.decodeText(payload.input);
          this.postMessage({ command: 'result', payload: { output: result } });
          break;
        }
        case 'encodeFile': {
          const buffer = Buffer.from(payload.data, 'binary');
          const result = base64Engine.encodeBuffer(buffer);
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
