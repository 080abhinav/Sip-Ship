# Sip & Ship 💧

> **Sip your water, Ship your code!**  
> A lightweight, adorable VS Code / Antigravity hydration reminder extension for developers that plays smooth animations, subtle bubble sounds, and tracks your daily drinking streak.

---

## ✨ Features

- ⏱️ **Configurable Hydration Intervals**: Set reminders every 15, 20, 30, 45, or 60 minutes (or enter any custom minute value).
- 🎬 **Cute GIF Animation Sequence (4s Total)**:
  - **Phase 1 (1s)**: Cheerful character appears (`drinkbro.gif`) alongside a gentle bubble chime sound (`mixkit-liquid-bubble-3000.wav`).
  - **Phase 2 (2s)**: Transitions into a refreshing splash animation (`splash.gif`) with an interactive **"I Drank Water! (OK)"** button & progress indicator.
  - **Phase 3 (1s)**: Clicking **"OK"** triggers celebratory drinking animation (`drinking.gif`), logs +1 glass to your daily intake, and updates your streak!
  - **Auto-Dismiss**: If you're in deep flow and don't click, it automatically fades away in 3 seconds without lingering.
- 🧘 **Zero Flow Interruption (`preserveFocus`)**: The reminder never steals keyboard focus from your editor tab—your typing rhythm stays 100% uninterrupted.
- 📊 **Status Bar Companion**: Displays remaining time and daily intake directly in your status bar (`💧 25m | 3/8`).
- 🔥 **Daily Streaks & Goals**: Tracks consecutive days of hydration and celebrates when you hit your daily 8-glass goal.

---

## 🚀 Quick Start & Commands

Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and type:

- `Sip & Ship: Drink Water Now (Test Reminder)` — Instantly triggers the reminder overlay.
- `Sip & Ship: Pause / Resume Reminders` — Temporarily pauses or resumes countdown.
- `Sip & Ship: Change Reminder Interval` — Quickly switch between 15m, 30m, 45m, 60m, or custom duration.
- `Sip & Ship: View Hydration Stats & Streaks` — Displays today's glasses, percentage of goal, and streak.
- `Sip & Ship: Reset Today's Water Count` — Resets today's counter.

---

## ⚙️ Settings

Customize behavior in VS Code `Settings` (`Ctrl+,`) under **Sip & Ship**:

| Setting | Default | Description |
|---|---|---|
| `sipAndShip.intervalMinutes` | `30` | Interval between reminders in minutes. |
| `sipAndShip.soundEnabled` | `true` | Play bubble chime sound when reminder pops up. |
| `sipAndShip.soundVolume` | `0.5` | Volume for reminder chime (0.0 to 1.0). |
| `sipAndShip.dailyGoal` | `8` | Target number of water glasses per day. |

---

## 🛠️ Development & Building

```bash
# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Run in watch mode during development
npm run watch
```
