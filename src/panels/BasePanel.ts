import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

/**
 * Abstract base class for all tool webview panels.
 * Handles panel lifecycle, singleton pattern, message routing, and webview setup.
 */
export abstract class BasePanel {
  protected panel: vscode.WebviewPanel | undefined;
  private disposables: vscode.Disposable[] = [];

  /** Unique identifier for this tool */
  protected abstract readonly viewType: string;
  /** Display title shown in the tab */
  protected abstract readonly title: string;
  /** HTML template filename in src/webview/ */
  protected abstract readonly htmlFile: string;

  constructor(protected readonly extensionUri: vscode.Uri) {}

  /**
   * Create or reveal the webview panel (singleton per tool).
   */
  public createOrShow(): void {
    if (this.panel) {
      this.panel.reveal(vscode.ViewColumn.One);
      return;
    }

    this.panel = vscode.window.createWebviewPanel(
      this.viewType,
      this.title,
      vscode.ViewColumn.One,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
        localResourceRoots: [
          vscode.Uri.file(path.join(this.extensionUri.fsPath, 'src', 'webview')),
          vscode.Uri.file(path.join(this.extensionUri.fsPath, 'dist', 'webview')),
          vscode.Uri.file(path.join(this.extensionUri.fsPath, 'resources')),
        ],
      }
    );

    this.panel.webview.html = this.getHtmlContent(this.panel.webview);

    // Handle messages from webview
    this.panel.webview.onDidReceiveMessage(
      (message) => this.handleMessage(message),
      undefined,
      this.disposables
    );

    // Cleanup on panel close
    this.panel.onDidDispose(
      () => {
        this.panel = undefined;
        this.disposables.forEach((d) => d.dispose());
        this.disposables = [];
      },
      undefined,
      this.disposables
    );
  }

  /**
   * Subclasses implement this to handle messages from the webview.
   */
  protected abstract handleMessage(message: { command: string; payload?: unknown }): void;

  /**
   * Send a message back to the webview.
   */
  protected postMessage(message: { command: string; payload?: unknown }): void {
    this.panel?.webview.postMessage(message);
  }

  /**
   * Build the full HTML content for the webview, injecting CSS and JS URIs.
   */
  private getHtmlContent(webview: vscode.Webview): string {
    // Resolve paths
    const webviewPath = path.join(this.extensionUri.fsPath, 'src', 'webview');
    const cssUri = webview.asWebviewUri(
      vscode.Uri.file(path.join(webviewPath, 'styles', 'main.css'))
    );
    const scriptUri = webview.asWebviewUri(
      vscode.Uri.file(path.join(webviewPath, 'scripts', 'main.js'))
    );

    // Read tool-specific HTML template
    const htmlPath = path.join(webviewPath, this.htmlFile);
    let htmlContent = fs.readFileSync(htmlPath, 'utf-8');

    // Generate a nonce for Content Security Policy
    const nonce = getNonce();

    // Replace placeholders in template
    htmlContent = htmlContent
      .replace(/{{cssUri}}/g, cssUri.toString())
      .replace(/{{scriptUri}}/g, scriptUri.toString())
      .replace(/{{nonce}}/g, nonce)
      .replace(/{{cspSource}}/g, webview.cspSource);

    return htmlContent;
  }

  public dispose(): void {
    this.panel?.dispose();
  }
}

function getNonce(): string {
  let text = '';
  const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  for (let i = 0; i < 32; i++) {
    text += possible.charAt(Math.floor(Math.random() * possible.length));
  }
  return text;
}
