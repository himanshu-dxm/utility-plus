import * as vscode from 'vscode';
import { ToolTreeProvider } from './providers/ToolTreeProvider';
import { Base64Panel } from './panels/Base64Panel';
import { UrlPanel } from './panels/UrlPanel';
import { UrlParserPanel } from './panels/UrlParserPanel';
import { BinaryHexPanel } from './panels/BinaryHexPanel';
import { JsonXmlPanel } from './panels/JsonXmlPanel';
import { XsltPanel } from './panels/XsltPanel';
import { LiquidPanel } from './panels/LiquidPanel';

export function activate(context: vscode.ExtensionContext) {
  console.log('Utilities+ is now active!');

  // ---- Register sidebar tree view ----
  const treeProvider = new ToolTreeProvider(context.extensionUri);
  vscode.window.registerTreeDataProvider('utilitiesPlus.toolList', treeProvider);

  // ---- Create panel instances (lazy singletons) ----
  const panels = {
    base64: new Base64Panel(context.extensionUri),
    url: new UrlPanel(context.extensionUri),
    urlParser: new UrlParserPanel(context.extensionUri),
    binaryHex: new BinaryHexPanel(context.extensionUri),
    jsonXml: new JsonXmlPanel(context.extensionUri),
    xslt: new XsltPanel(context.extensionUri),
    liquid: new LiquidPanel(context.extensionUri),
  };

  // ---- Register commands ----
  const commands: Array<[string, keyof typeof panels]> = [
    ['utilities-plus.openBase64', 'base64'],
    ['utilities-plus.openUrl', 'url'],
    ['utilities-plus.openUrlParser', 'urlParser'],
    ['utilities-plus.openBinaryHex', 'binaryHex'],
    ['utilities-plus.openJsonXml', 'jsonXml'],
    ['utilities-plus.openXslt', 'xslt'],
    ['utilities-plus.openLiquid', 'liquid'],
  ];

  for (const [commandId, panelKey] of commands) {
    const disposable = vscode.commands.registerCommand(commandId, () => {
      panels[panelKey].createOrShow();
    });
    context.subscriptions.push(disposable);
  }
}

export function deactivate() {}
