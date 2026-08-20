import * as vscode from 'vscode';

export interface HydrationStats {
  todayCount: number;
  dailyGoal: number;
  streakDays: number;
  totalGlasses: number;
  lastDrinkTime: number | null;
}

export class StorageManager {
  private readonly KEY_LAST_DATE = 'sipAndShip.lastDate';
  private readonly KEY_TODAY_COUNT = 'sipAndShip.todayCount';
  private readonly KEY_STREAK_DAYS = 'sipAndShip.streakDays';
  private readonly KEY_TOTAL_GLASSES = 'sipAndShip.totalGlasses';
  private readonly KEY_LAST_DRINK_TIME = 'sipAndShip.lastDrinkTime';

  constructor(private readonly globalState: vscode.Memento) {
    this.checkAndResetForNewDay();
  }

  private getTodayDateString(): string {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private getYesterdayDateString(): string {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  public checkAndResetForNewDay(): void {
    const today = this.getTodayDateString();
    const lastDate = this.globalState.get<string>(this.KEY_LAST_DATE, '');

    if (lastDate === '') {
      // First time initializing
      this.globalState.update(this.KEY_LAST_DATE, today);
      this.globalState.update(this.KEY_TODAY_COUNT, 0);
      this.globalState.update(this.KEY_STREAK_DAYS, 1);
      this.globalState.update(this.KEY_TOTAL_GLASSES, 0);
    } else if (lastDate !== today) {
      const yesterday = this.getYesterdayDateString();
      const previousStreak = this.globalState.get<number>(this.KEY_STREAK_DAYS, 1);
      const yesterdayCount = this.globalState.get<number>(this.KEY_TODAY_COUNT, 0);

      // If they logged water yesterday, continue streak; otherwise reset to 1
      if (lastDate === yesterday && yesterdayCount > 0) {
        this.globalState.update(this.KEY_STREAK_DAYS, previousStreak + 1);
      } else if (lastDate !== yesterday) {
        this.globalState.update(this.KEY_STREAK_DAYS, 1);
      }

      this.globalState.update(this.KEY_LAST_DATE, today);
      this.globalState.update(this.KEY_TODAY_COUNT, 0);
    }
  }

  public getTodayCount(): number {
    this.checkAndResetForNewDay();
    return this.globalState.get<number>(this.KEY_TODAY_COUNT, 0);
  }

  public getStreakDays(): number {
    return this.globalState.get<number>(this.KEY_STREAK_DAYS, 1);
  }

  public getTotalGlasses(): number {
    return this.globalState.get<number>(this.KEY_TOTAL_GLASSES, 0);
  }

  public getLastDrinkTime(): number | null {
    return this.globalState.get<number | null>(this.KEY_LAST_DRINK_TIME, null);
  }

  public recordDrink(): HydrationStats {
    this.checkAndResetForNewDay();
    const newCount = this.getTodayCount() + 1;
    const newTotal = this.getTotalGlasses() + 1;
    const now = Date.now();

    this.globalState.update(this.KEY_TODAY_COUNT, newCount);
    this.globalState.update(this.KEY_TOTAL_GLASSES, newTotal);
    this.globalState.update(this.KEY_LAST_DRINK_TIME, now);

    const config = vscode.workspace.getConfiguration('sipAndShip');
    const dailyGoal = config.get<number>('dailyGoal', 8);

    return {
      todayCount: newCount,
      dailyGoal,
      streakDays: this.getStreakDays(),
      totalGlasses: newTotal,
      lastDrinkTime: now,
    };
  }

  public resetTodayCount(): void {
    this.globalState.update(this.KEY_TODAY_COUNT, 0);
  }

  public getStats(): HydrationStats {
    const config = vscode.workspace.getConfiguration('sipAndShip');
    const dailyGoal = config.get<number>('dailyGoal', 8);

    return {
      todayCount: this.getTodayCount(),
      dailyGoal,
      streakDays: this.getStreakDays(),
      totalGlasses: this.getTotalGlasses(),
      lastDrinkTime: this.getLastDrinkTime(),
    };
  }
}
