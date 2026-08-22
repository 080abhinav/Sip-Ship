import * as vscode from 'vscode';
import * as path from 'path';

export class EditorDecorationManager {
  private activeDecorationTypes: vscode.TextEditorDecorationType[] = [];
  private activeTimeouts: NodeJS.Timeout[] = [];

  constructor(private readonly context: vscode.ExtensionContext) {}

  public clearAllDecorations(): void {
    for (const timeout of this.activeTimeouts) {
      clearTimeout(timeout);
    }
    this.activeTimeouts = [];

    for (const dec of this.activeDecorationTypes) {
      dec.dispose();
    }
    this.activeDecorationTypes = [];
  }

  public showReminderAnimation(): void {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      return;
    }

    this.clearAllDecorations();

    const mediaPath = path.join(this.context.extensionPath, 'media');
    const drinkBroUri = vscode.Uri.file(path.join(mediaPath, 'drinkbro.gif'));
    const splashUri = vscode.Uri.file(path.join(mediaPath, 'splash.gif'));

    const currentLine = editor.selection.active.line;
    const lineRange = new vscode.Range(currentLine, 0, currentLine, editor.document.lineAt(currentLine).text.length);

    // Phase 1 (0.0s - 1.0s): drinkbro.gif inline badge & gutter icon
    const phase1Decoration = vscode.window.createTextEditorDecorationType({
      gutterIconPath: drinkBroUri,
      gutterIconSize: 'contain',
      after: {
        contentIconPath: drinkBroUri,
        contentText: '  💧 Hydration Check! Time to take a sip...',
        color: '#38bdf8',
        fontWeight: 'bold',
        backgroundColor: 'rgba(6, 182, 212, 0.15)',
        border: '1px solid rgba(56, 189, 248, 0.4)',
        margin: '0 0 0 20px',
      },
    });

    this.activeDecorationTypes.push(phase1Decoration);
    editor.setDecorations(phase1Decoration, [lineRange]);

    // Phase 2 (1.0s - 3.5s): splash.gif inline badge & gutter icon
    const t1 = setTimeout(() => {
      phase1Decoration.dispose();

      const phase2Decoration = vscode.window.createTextEditorDecorationType({
        gutterIconPath: splashUri,
        gutterIconSize: 'contain',
        after: {
          contentIconPath: splashUri,
          contentText: '  🌊 TIME TO SIP WATER & KEEP SHIPPING! 💧',
          color: '#06b6d4',
          fontWeight: 'bold',
          backgroundColor: 'rgba(6, 182, 212, 0.22)',
          border: '1.5px solid rgba(6, 182, 212, 0.6)',
          margin: '0 0 0 20px',
        },
      });

      this.activeDecorationTypes.push(phase2Decoration);
      if (vscode.window.activeTextEditor) {
        vscode.window.activeTextEditor.setDecorations(phase2Decoration, [lineRange]);
      }

      // Auto-cleanup at 3.5s
      const t2 = setTimeout(() => {
        phase2Decoration.dispose();
      }, 2500);

      this.activeTimeouts.push(t2);
    }, 1000);

    this.activeTimeouts.push(t1);
  }

  public showCelebrationAnimation(): void {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      return;
    }

    this.clearAllDecorations();

    const mediaPath = path.join(this.context.extensionPath, 'media');
    const drinkingUri = vscode.Uri.file(path.join(mediaPath, 'drinking.gif'));

    const currentLine = editor.selection.active.line;
    const lineRange = new vscode.Range(currentLine, 0, currentLine, editor.document.lineAt(currentLine).text.length);

    // Phase 3: drinking.gif celebratory badge
    const celebrationDecoration = vscode.window.createTextEditorDecorationType({
      gutterIconPath: drinkingUri,
      gutterIconSize: 'contain',
      after: {
        contentIconPath: drinkingUri,
        contentText: '  ✨ Awesome! +1 Glass Recorded! 🔥',
        color: '#10b981',
        fontWeight: 'bold',
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        border: '1px solid rgba(16, 185, 129, 0.5)',
        margin: '0 0 0 20px',
      },
    });

    this.activeDecorationTypes.push(celebrationDecoration);
    editor.setDecorations(celebrationDecoration, [lineRange]);

    const t = setTimeout(() => {
      celebrationDecoration.dispose();
    }, 1500);

    this.activeTimeouts.push(t);
  }

  public dispose(): void {
    this.clearAllDecorations();
  }
}
