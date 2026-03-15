import { BasePanel } from './BasePanel';
import * as liquidEngine from '../engines/liquidEngine';

export class LiquidPanel extends BasePanel {
  protected readonly viewType = 'utilities-plus.liquid';
  protected readonly title = 'Liquid Transformer';
  protected readonly htmlFile = 'liquid.html';

  protected handleMessage(message: { command: string; payload?: any }): void {
    const { command, payload } = message;

    switch (command) {
      case 'render': {
        liquidEngine
          .render(payload.template, payload.data)
          .then((result) => {
            this.postMessage({ command: 'result', payload: { output: result } });
          })
          .catch((err: unknown) => {
            const msg = err instanceof Error ? err.message : String(err);
            this.postMessage({ command: 'error', payload: { message: msg } });
          });
        break;
      }
    }
  }
}
