import { BasePanel } from './BasePanel';
import * as binaryHexEngine from '../engines/binaryHexEngine';

export class BinaryHexPanel extends BasePanel {
  protected readonly viewType = 'utilities-plus.binaryHex';
  protected readonly title = 'Binary ↔ Hex Converter';
  protected readonly htmlFile = 'binaryHex.html';

  protected handleMessage(message: { command: string; payload?: any }): void {
    const { command, payload } = message;

    try {
      switch (command) {
        case 'binaryToHex': {
          const result = binaryHexEngine.binaryToHex(payload.input);
          this.postMessage({ command: 'result', payload: { output: result } });
          break;
        }
        case 'hexToBinary': {
          const result = binaryHexEngine.hexToBinary(payload.input);
          this.postMessage({ command: 'result', payload: { output: result } });
          break;
        }
        case 'textToHex': {
          const result = binaryHexEngine.textToHex(payload.input);
          this.postMessage({ command: 'result', payload: { output: result } });
          break;
        }
        case 'hexToText': {
          const result = binaryHexEngine.hexToText(payload.input);
          this.postMessage({ command: 'result', payload: { output: result } });
          break;
        }
        case 'textToBinary': {
          const result = binaryHexEngine.textToBinary(payload.input);
          this.postMessage({ command: 'result', payload: { output: result } });
          break;
        }
        case 'binaryToText': {
          const result = binaryHexEngine.binaryToText(payload.input);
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
