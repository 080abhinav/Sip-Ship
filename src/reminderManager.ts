import * as vscode from 'vscode';
import * as path from 'path';
import { StorageManager } from './storageManager';
import { SoundPlayer } from './soundPlayer';
import { EditorDecorationManager } from './editorDecorationManager';

export type ReminderDisplayState = 'idle' | 'reminder' | 'celebrate';

export class ReminderManager {
  private timer: NodeJS.Timeout | null = null;
  private intervalCountdownTimer: NodeJS.Timeout | null = null;
  private isPaused: boolean = false;
  private nextReminderTimestamp: number = 0;
  private onUpdateCallback: ((state: ReminderDisplayState) => void) | null = null;
  private decorationManager: EditorDecorationManager;
  private currentState: ReminderDisplayState = 'idle';
  private stateResetTimeout: NodeJS.Timeout | null = null;

  constructor(
    private readonly context: vscode.ExtensionContext,
    private readonly storage: StorageManager
  ) {
    this.decorationManager = new EditorDecorationManager(context);
  }

  public setOnUpdateCallback(callback: (state: ReminderDisplayState) => void): void {
    this.onUpdateCallback = callback;
  }

  public getCurrentState(): ReminderDisplayState {
    return this.currentState;
  }

  private setState(state: ReminderDisplayState): void {
    this.currentState = state;
    if (this.onUpdateCallback) {
      this.onUpdateCallback(state);
    }
  }

  public start(): void {
    this.scheduleNextReminder();
    this.startCountdownHeartbeat();
  }

  public scheduleNextReminder(customMinutes?: number): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }

    if (this.isPaused) {
      return;
    }

    const config = vscode.workspace.getConfiguration('sipAndShip');
    const intervalMinutes = customMinutes ?? config.get<number>('intervalMinutes', 30);
    const intervalMs = Math.max(1, intervalMinutes) * 60 * 1000;

    this.nextReminderTimestamp = Date.now() + intervalMs;

    this.timer = setTimeout(() => {
      this.triggerReminder();
      this.scheduleNextReminder();
    }, intervalMs);

    if (this.onUpdateCallback) {
      this.onUpdateCallback(this.currentState);
    }
  }

  private startCountdownHeartbeat(): void {
    if (this.intervalCountdownTimer) {
      clearInterval(this.intervalCountdownTimer);
    }
    this.intervalCountdownTimer = setInterval(() => {
      if (this.onUpdateCallback) {
        this.onUpdateCallback(this.currentState);
      }
    }, 30000);
  }

  public getMinutesRemaining(): number {
    if (this.isPaused) {
      return 0;
    }
    const remainingMs = Math.max(0, this.nextReminderTimestamp - Date.now());
    return Math.ceil(remainingMs / (60 * 1000));
  }

  public isTimerPaused(): boolean {
    return this.isPaused;
  }

  public togglePause(): boolean {
    this.isPaused = !this.isPaused;
    if (this.isPaused) {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    } else {
      this.scheduleNextReminder();
    }
    if (this.onUpdateCallback) {
      this.onUpdateCallback(this.currentState);
    }
    return this.isPaused;
  }

  public triggerReminder(): void {
    if (this.stateResetTimeout) {
      clearTimeout(this.stateResetTimeout);
    }

    // 1. Play bubble chime sound instantly
    SoundPlayer.playBubbleSound(this.context.extensionPath);

    // 2. Set state to 'reminder' (switches status bar GIF to splash.gif)
    this.setState('reminder');

    // 3. Show in-editor gutter animation
    this.decorationManager.showReminderAnimation();

    // 4. Show bottom-right notification toast
    vscode.window
      .showInformationMessage(
        '💧 Sip & Ship: Hydration Check! Time to take a sip of water.',
        'I Drank Water! (OK)',
        'Snooze 10m'
      )
      .then((selection) => {
        if (selection === 'I Drank Water! (OK)') {
          const stats = this.storage.recordDrink();

          // Set state to 'celebrate' (switches status bar GIF to drinking.gif)
          this.setState('celebrate');
          this.decorationManager.showCelebrationAnimation();

          if (stats.todayCount === stats.dailyGoal) {
            vscode.window.showInformationMessage(
              `🎉 Daily Goal Reached! You've drank ${stats.dailyGoal} glasses today. Fantastic job!`
            );
          } else {
            vscode.window.showInformationMessage(
              `✨ Nice! Glass recorded (+1). Today: ${stats.todayCount}/${stats.dailyGoal} glasses. Streak: ${stats.streakDays} days 🔥`
            );
          }

          // Return back to idle (drinkbro.gif) after 6 seconds
          this.stateResetTimeout = setTimeout(() => {
            this.setState('idle');
          }, 6000);
        } else if (selection === 'Snooze 10m') {
          this.setState('idle');
          this.scheduleNextReminder(10);
          vscode.window.showInformationMessage('⏰ Sip & Ship reminder snoozed for 10 minutes.');
        } else {
          // If dismissed without clicking, return to idle after 10 seconds
          this.stateResetTimeout = setTimeout(() => {
            this.setState('idle');
          }, 10000);
        }
      });
  }

  public recordManualDrink(): void {
    if (this.stateResetTimeout) {
      clearTimeout(this.stateResetTimeout);
    }
    const stats = this.storage.recordDrink();
    this.setState('celebrate');
    this.decorationManager.showCelebrationAnimation();

    vscode.window.showInformationMessage(
      `✨ Glass recorded (+1)! Today: ${stats.todayCount}/${stats.dailyGoal} glasses. Streak: ${stats.streakDays} days 🔥`
    );

    this.stateResetTimeout = setTimeout(() => {
      this.setState('idle');
    }, 6000);
  }

  public dispose(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.intervalCountdownTimer) {
      clearInterval(this.intervalCountdownTimer);
      this.intervalCountdownTimer = null;
    }
    if (this.stateResetTimeout) {
      clearTimeout(this.stateResetTimeout);
    }
    this.decorationManager.dispose();
  }
}
