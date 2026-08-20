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

    // Phase 1 (0.0s - 1.0s): drinkbro.gif in gutter & inline badge
    const phase1Decoration = vscode.window.createTextEditorDecorationType({
      gutterIconPath: drinkBroUri,
      gutterIconSize: 'contain',
      after: {
        contentText: '   💧 Hydration Check! Take a sip...',
        color: '#38bdf8',
        fontWeight: 'bold',
        fontStyle: 'italic',
      },
    });

    this.activeDecorationTypes.push(phase1Decoration);
    editor.setDecorations(phase1Decoration, [lineRange]);

    // Phase 2 (1.0s - 3.0s): splash.gif in gutter & inline badge
    const t1 = setTimeout(() => {
      phase1Decoration.dispose();

      const phase2Decoration = vscode.window.createTextEditorDecorationType({
        gutterIconPath: splashUri,
        gutterIconSize: 'contain',
        after: {
          contentText: '   🌊 Sip your water & keep shipping! 💧',
          color: '#06b6d4',
          fontWeight: 'bold',
        },
      });

      this.activeDecorationTypes.push(phase2Decoration);
      if (vscode.window.activeTextEditor) {
        vscode.window.activeTextEditor.setDecorations(phase2Decoration, [lineRange]);
      }

      // Auto-cleanup at 3.0s
      const t2 = setTimeout(() => {
        phase2Decoration.dispose();
      }, 2000);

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

    // Phase 3 (1.0s): drinking.gif celebratory badge
    const celebrationDecoration = vscode.window.createTextEditorDecorationType({
      gutterIconPath: drinkingUri,
      gutterIconSize: 'contain',
      after: {
        contentText: '   ✨ Awesome! +1 Glass Recorded! 🔥',
        color: '#10b981',
        fontWeight: 'bold',
      },
    });

    this.activeDecorationTypes.push(celebrationDecoration);
    editor.setDecorations(celebrationDecoration, [lineRange]);

    const t = setTimeout(() => {
      celebrationDecoration.dispose();
    }, 1200);

    this.activeTimeouts.push(t);
  }

  public dispose(): void {
    this.clearAllDecorations();
  }
}
