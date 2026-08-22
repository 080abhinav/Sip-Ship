import * as vscode from 'vscode';
import * as path from 'path';
import { StorageManager } from './storageManager';
import { ReminderManager, ReminderDisplayState } from './reminderManager';

let statusBarItem: vscode.StatusBarItem;
let storageManager: StorageManager;
let reminderManager: ReminderManager;

export function activate(context: vscode.ExtensionContext) {
  storageManager = new StorageManager(context.globalState);
  reminderManager = new ReminderManager(context, storageManager);

  // Status Bar Item in bottom-right corner
  statusBarItem = vscode.window.createStatusBarItem(
    'sipAndShipStatus',
    vscode.StatusBarAlignment.Right,
    100
  );
  statusBarItem.command = 'sipAndShip.showMenu';
  context.subscriptions.push(statusBarItem);

  const mediaPath = path.join(context.extensionPath, 'media');
  const drinkBroUri = vscode.Uri.file(path.join(mediaPath, 'drinkbro.gif'));
  const splashUri = vscode.Uri.file(path.join(mediaPath, 'splash.gif'));
  const drinkingUri = vscode.Uri.file(path.join(mediaPath, 'drinking.gif'));

  const updateStatusBar = (state: ReminderDisplayState = reminderManager.getCurrentState()) => {
    const stats = storageManager.getStats();
    const isPaused = reminderManager.isTimerPaused();
    const remainingMins = reminderManager.getMinutesRemaining();

    let currentGifUri = drinkBroUri;
    let titleHeader = '### 💧 Sip & Ship';
    let statusText = `⏱️ ${remainingMins}m | ${stats.todayCount} 🥛`;

    if (isPaused) {
      statusText = `$(debug-pause) Sip: Paused (${stats.todayCount} 🥛)`;
      titleHeader = '### 💧 Sip & Ship (Paused)';
      currentGifUri = drinkBroUri;
    } else if (state === 'reminder') {
      statusText = `🌊 TIME TO SIP! | ${stats.todayCount} 🥛`;
      titleHeader = '### 🌊 Time to Sip! (Click Drinking)';
      currentGifUri = splashUri;
    } else if (state === 'celebrate') {
      statusText = `✨ Drinking! (+1) | ${stats.todayCount} 🥛`;
      titleHeader = '### 🎉 Nice Job! Sipped!';
      currentGifUri = drinkingUri;
    }

    statusBarItem.text = statusText;

    const tooltip = new vscode.MarkdownString(
      `${titleHeader}\n\n` +
      `![Sip & Ship](${currentGifUri}|width=130)\n\n` +
      `---\n\n` +
      `- ⏱️ **Next Reminder**: ${isPaused ? 'Paused' : `in ${remainingMins} min`}\n` +
      `- 🥛 **Today's Sips**: **${stats.todayCount} glasses**\n` +
      `- 🔥 **Daily Streak**: **${stats.streakDays} days**\n` +
      `- 🌟 **Total Drank**: **${stats.totalGlasses} glasses**\n\n` +
      `---\n\n` +
      `[🥛 **Drinking (Log Glass)**](command:sipAndShip.logDirectDrink "Click to record 1 glass of water and reset countdown") &nbsp;&nbsp;|&nbsp;&nbsp; [⚙️ **Menu**](command:sipAndShip.showMenu "Open Quick Action Menu")`
    );

    tooltip.isTrusted = true;
    tooltip.supportHtml = true;
    statusBarItem.tooltip = tooltip;
    statusBarItem.hide();
    statusBarItem.show();
  };

  reminderManager.setOnUpdateCallback(updateStatusBar);
  reminderManager.start();
  updateStatusBar();

  // Register Commands
  const logDirectDrinkCmd = vscode.commands.registerCommand('sipAndShip.logDirectDrink', () => {
    reminderManager.recordDrinkSuccess();
  });

  const drinkNowCmd = vscode.commands.registerCommand('sipAndShip.drinkNow', () => {
    reminderManager.triggerReminder();
  });

  const toggleTimerCmd = vscode.commands.registerCommand('sipAndShip.toggleTimer', () => {
    const isPaused = reminderManager.togglePause();
    if (isPaused) {
      vscode.window.showInformationMessage('⏸️ Sip & Ship reminders paused.');
    } else {
      vscode.window.showInformationMessage('▶️ Sip & Ship reminders resumed!');
    }
    updateStatusBar();
  });

  const toggleInEditorAnimationCmd = vscode.commands.registerCommand('sipAndShip.toggleInEditorAnimation', async () => {
    const config = vscode.workspace.getConfiguration('sipAndShip');
    const current = config.get<boolean>('inEditorAnimation', true);
    const updated = !current;
    await config.update('inEditorAnimation', updated, vscode.ConfigurationTarget.Global);
    if (updated) {
      vscode.window.showInformationMessage('✨ Sip & Ship in-editor line animation enabled!');
    } else {
      vscode.window.showInformationMessage('🚫 Sip & Ship in-editor line animation disabled (Notifications only).');
    }
  });

  const changeIntervalCmd = vscode.commands.registerCommand('sipAndShip.changeInterval', async () => {
    const config = vscode.workspace.getConfiguration('sipAndShip');
    const currentInterval = config.get<number>('intervalMinutes', 30);

    const selection = await vscode.window.showQuickPick(
      [
        { label: '15 Minutes', description: 'Fast pace (great for intense focus)', value: 15 },
        { label: '20 Minutes', description: 'Regular hydration', value: 20 },
        { label: '30 Minutes (Default)', description: 'Balanced reminder frequency', value: 30 },
        { label: '45 Minutes', description: 'Relaxed interval', value: 45 },
        { label: '60 Minutes', description: 'Hourly reminder', value: 60 },
        { label: 'Custom...', description: 'Enter specific number of minutes', value: -1 },
      ],
      {
        placeHolder: `Current interval: ${currentInterval} minutes. Select new reminder interval:`,
      }
    );

    if (!selection) return;

    let newInterval = selection.value;

    if (newInterval === -1) {
      const input = await vscode.window.showInputBox({
        prompt: 'Enter reminder interval in minutes (1 to 240):',
        value: currentInterval.toString(),
        validateInput: (val) => {
          const num = parseInt(val, 10);
          if (isNaN(num) || num < 1 || num > 240) {
            return 'Please enter a number between 1 and 240 minutes.';
          }
          return null;
        },
      });

      if (!input) return;
      newInterval = parseInt(input, 10);
    }

    await config.update('intervalMinutes', newInterval, vscode.ConfigurationTarget.Global);
    reminderManager.scheduleNextReminder();
    updateStatusBar();
    vscode.window.showInformationMessage(`⏱️ Sip & Ship reminder interval updated to ${newInterval} minutes!`);
  });

  const showStatsCmd = vscode.commands.registerCommand('sipAndShip.showStats', () => {
    const stats = storageManager.getStats();
    const lastTimeStr = stats.lastDrinkTime
      ? new Date(stats.lastDrinkTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : 'None yet today';

    vscode.window.showInformationMessage(
      `💧 Sip & Ship Stats:\nToday: ${stats.todayCount} glasses\n🔥 Streak: ${stats.streakDays} days\n🌟 Total: ${stats.totalGlasses} glasses\n🕒 Last Sip: ${lastTimeStr}`
    );
  });

  const resetDailyCountCmd = vscode.commands.registerCommand('sipAndShip.resetDailyCount', async () => {
    const confirm = await vscode.window.showWarningMessage(
      "Reset today's water counter back to 0 glasses?",
      { modal: true },
      'Reset'
    );
    if (confirm === 'Reset') {
      storageManager.resetTodayCount();
      updateStatusBar();
      vscode.window.showInformationMessage("🔄 Today's water count reset to 0.");
    }
  });

  const showMenuCmd = vscode.commands.registerCommand('sipAndShip.showMenu', async () => {
    const stats = storageManager.getStats();
    const isPaused = reminderManager.isTimerPaused();
    const inEditorEnabled = vscode.workspace.getConfiguration('sipAndShip').get<boolean>('inEditorAnimation', true);

    const items = [
      {
        label: '$(check) Drinking (Log 1 Glass & Reset Timer)',
        description: 'Record a sip right now and restart the countdown',
        action: 'logDrink',
      },
      {
        label: '$(beaker) Take a Sip Now',
        description: 'Trigger a hydration reminder immediately',
        action: 'drinkNow',
      },
      {
        label: inEditorEnabled ? '$(eye) Disable In-Editor Line Animation' : '$(eye-closed) Enable In-Editor Line Animation',
        description: inEditorEnabled ? 'Currently enabled: shows animated GIF on active code line' : 'Currently disabled: notifications only',
        action: 'toggleInEditorAnimation',
      },
      {
        label: isPaused ? '$(play) Resume Reminders' : '$(debug-pause) Pause Reminders',
        description: isPaused ? 'Restart the countdown timer' : 'Temporarily pause reminders',
        action: 'toggleTimer',
      },
      {
        label: '$(clock) Change Reminder Interval',
        description: `Current: every ${vscode.workspace.getConfiguration('sipAndShip').get('intervalMinutes', 30)} minutes`,
        action: 'changeInterval',
      },
      {
        label: '$(graph) View Hydration Stats',
        description: `Today: ${stats.todayCount} glasses | Streak: ${stats.streakDays} days`,
        action: 'showStats',
      },
      {
        label: '$(refresh) Reset Today\'s Count',
        description: 'Reset counter back to 0 glasses',
        action: 'resetDailyCount',
      },
    ];

    const chosen = await vscode.window.showQuickPick(items, {
      placeHolder: `💧 Sip & Ship — Next reminder in ${reminderManager.getMinutesRemaining()}m`,
    });

    if (chosen) {
      switch (chosen.action) {
        case 'logDrink':
          reminderManager.recordDrinkSuccess();
          break;
        case 'drinkNow':
          reminderManager.triggerReminder();
          break;
        case 'toggleInEditorAnimation':
          vscode.commands.executeCommand('sipAndShip.toggleInEditorAnimation');
          break;
        case 'toggleTimer':
          vscode.commands.executeCommand('sipAndShip.toggleTimer');
          break;
        case 'changeInterval':
          vscode.commands.executeCommand('sipAndShip.changeInterval');
          break;
        case 'showStats':
          vscode.commands.executeCommand('sipAndShip.showStats');
          break;
        case 'resetDailyCount':
          vscode.commands.executeCommand('sipAndShip.resetDailyCount');
          break;
      }
    }
  });

  const configListener = vscode.workspace.onDidChangeConfiguration((e) => {
    if (e.affectsConfiguration('sipAndShip')) {
      reminderManager.scheduleNextReminder();
      updateStatusBar();
    }
  });

  context.subscriptions.push(
    logDirectDrinkCmd,
    drinkNowCmd,
    toggleTimerCmd,
    toggleInEditorAnimationCmd,
    changeIntervalCmd,
    showStatsCmd,
    resetDailyCountCmd,
    showMenuCmd,
    configListener,
    {
      dispose: () => reminderManager.dispose(),
    }
  );
}

export function deactivate() {
  if (reminderManager) {
    reminderManager.dispose();
  }
}
