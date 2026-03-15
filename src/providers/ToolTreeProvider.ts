import * as vscode from 'vscode';
import * as path from 'path';

export interface ToolInfo {
  id: string;
  label: string;
  command: string;
  icon: string;
}

interface CategoryInfo {
  label: string;
  icon: string;
  tools: ToolInfo[];
}

const CATEGORIES: CategoryInfo[] = [
  {
    label: 'Encoders / Decoders',
    icon: 'encode.svg',
    tools: [
      { id: 'base64', label: 'Base64 Encode/Decode', command: 'utilities-plus.openBase64', icon: 'encode.svg' },
      { id: 'url', label: 'URL Encode/Decode', command: 'utilities-plus.openUrl', icon: 'encode.svg' },
      { id: 'urlParser', label: 'URL Parser', command: 'utilities-plus.openUrlParser', icon: 'encode.svg' },
    ],
  },
  {
    label: 'Converters',
    icon: 'convert.svg',
    tools: [
      { id: 'binaryHex', label: 'Binary ↔ Hex', command: 'utilities-plus.openBinaryHex', icon: 'convert.svg' },
      { id: 'jsonXml', label: 'JSON ↔ XML', command: 'utilities-plus.openJsonXml', icon: 'convert.svg' },
    ],
  },
  {
    label: 'Transformers',
    icon: 'transform.svg',
    tools: [
      { id: 'xslt', label: 'XSLT Compiler', command: 'utilities-plus.openXslt', icon: 'transform.svg' },
      { id: 'liquid', label: 'Liquid Transformer', command: 'utilities-plus.openLiquid', icon: 'transform.svg' },
    ],
  },
];

type TreeElement = CategoryItem | ToolItem;

class CategoryItem extends vscode.TreeItem {
  constructor(
    public readonly category: CategoryInfo,
    private readonly extensionUri: vscode.Uri
  ) {
    super(category.label, vscode.TreeItemCollapsibleState.Expanded);
    this.iconPath = {
      light: vscode.Uri.file(path.join(extensionUri.fsPath, 'resources', 'icons', category.icon)),
      dark: vscode.Uri.file(path.join(extensionUri.fsPath, 'resources', 'icons', category.icon)),
    };
    this.contextValue = 'category';
  }
}

class ToolItem extends vscode.TreeItem {
  constructor(
    public readonly tool: ToolInfo,
    private readonly extensionUri: vscode.Uri
  ) {
    super(tool.label, vscode.TreeItemCollapsibleState.None);
    this.command = {
      command: tool.command,
      title: tool.label,
    };
    this.iconPath = {
      light: vscode.Uri.file(path.join(extensionUri.fsPath, 'resources', 'icons', tool.icon)),
      dark: vscode.Uri.file(path.join(extensionUri.fsPath, 'resources', 'icons', tool.icon)),
    };
    this.contextValue = 'tool';
  }
}

export class ToolTreeProvider implements vscode.TreeDataProvider<TreeElement> {
  constructor(private readonly extensionUri: vscode.Uri) {}

  getTreeItem(element: TreeElement): vscode.TreeItem {
    return element;
  }

  getChildren(element?: TreeElement): TreeElement[] {
    if (!element) {
      // Root: return categories
      return CATEGORIES.map((cat) => new CategoryItem(cat, this.extensionUri));
    }

    if (element instanceof CategoryItem) {
      return element.category.tools.map((tool) => new ToolItem(tool, this.extensionUri));
    }

    return [];
  }
}
