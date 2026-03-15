import { BasePanel } from './BasePanel';
import * as xsltEngine from '../engines/xsltEngine';

export class XsltPanel extends BasePanel {
  protected readonly viewType = 'utilities-plus.xslt';
  protected readonly title = 'XSLT Compiler';
  protected readonly htmlFile = 'xslt.html';

  protected handleMessage(message: { command: string; payload?: any }): void {
    const { command, payload } = message;

    switch (command) {
      case 'transform': {
        xsltEngine
          .transform(payload.xslt, payload.xml)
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
