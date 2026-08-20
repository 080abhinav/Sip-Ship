import * as cp from 'child_process';
import * as os from 'os';
import * as path from 'path';
import * as vscode from 'vscode';

export class SoundPlayer {
  public static playBubbleSound(extensionPath: string): void {
    const config = vscode.workspace.getConfiguration('sipAndShip');
    const soundEnabled = config.get<boolean>('soundEnabled', true);

    if (!soundEnabled) {
      return;
    }

    const soundFilePath = path.join(extensionPath, 'media', 'mixkit-liquid-bubble-3000.wav');
    const platform = os.platform();

    try {
      if (platform === 'win32') {
        const escapedPath = soundFilePath.replace(/'/g, "''");
        // Use non-blocking async Play()
        const command = `powershell -c "(New-Object Media.SoundPlayer '${escapedPath}').Play()"`;
        cp.exec(command, { windowsHide: true });
      } else if (platform === 'darwin') {
        cp.exec(`afplay "${soundFilePath}" &`);
      } else {
        cp.exec(`(aplay "${soundFilePath}" || paplay "${soundFilePath}") &`);
      }
    } catch (err) {
      console.error('Error playing sound:', err);
    }
  }
}
