# Sip & Ship 💧

<div align="center">

<img src="media/logo.png" alt="Sip & Ship Logo" width="160" />

> **"Sip your water, Ship your code!"**  
> An adorable, zero-distraction hydration companion for developers that keeps you healthy while staying 100% focused on your code.

[![VS Code](https://img.shields.io/badge/VS%20Code-%5E1.80.0-007ACC.svg?logo=visualstudiocode&logoColor=white)](https://code.visualstudio.com/)
[![Antigravity](https://img.shields.io/badge/Antigravity-Compatible-06B6D4.svg)](https://antigravity.google/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-10B981.svg)](LICENSE)
[![Zero Distraction](https://img.shields.io/badge/Focus-Zero%20Tab%20Switches-f59e0b.svg)](#)

</div>

---

## 📖 Table of Contents

- [💡 Overview & Philosophy](#-overview--philosophy)
- [📸 Visual Showcase & UI Previews](#-visual-showcase--ui-previews)
- [✨ Key Features](#-key-features)
- [🎬 Dynamic 3-GIF Visual Workflow](#-dynamic-3-gif-visual-workflow)
- [📐 Technical Architecture & Flowcharts](#-technical-architecture--flowcharts)
- [🚀 User Guide & How to Use](#-user-guide--how-to-use)
- [⌨️ Command Palette Reference](#️-command-palette-reference)
- [⚙️ Configuration & Settings](#️-configuration--settings)
- [🎨 Media Assets & Credits](#-media-assets--credits)
- [📁 Project Structure](#-project-structure)
- [🛠️ Development & Building](#️-development--building)

---

## 💡 Overview & Philosophy

Developers frequently experience deep coding flow states, often going hours without drinking water. Most reminder tools either open jarring popups that steal keyboard focus or require complex setups.

**Sip & Ship** was engineered around three strict principles:
1. **Zero Flow Interruption**: No editor tabs open or switch. Your cursor stays on your active code line, allowing you to keep typing uninterrupted.
2. **Delightful Visuals**: Dynamic animations with a cute companion that responds to your hydration milestones.
3. **Auditory & Status Awareness**: A subtle, crisp bubble chime paired with an active status bar indicator so you always know your hydration progress at a glance.

---

## 📸 Visual Showcase & UI Previews

### 1. 📝 In-Editor Line Animation *(Zero Distraction)*
When the reminder triggers, an animated buddy (`splash.gif`) appears **directly at the end of the line you are typing on** with a glowing reminder badge, then cleanly disappears after 3.5 seconds without interrupting your typing! *(Can be toggled on/off in settings)*

![In-Editor Line Animation](media/in-editor.png)

---

### 2. 🔔 Active Reminder & Notification Toast
A gentle bubble sound plays and a non-intrusive notification appears in the bottom right with direct **`[ Drinking ]`** and **`[ Snooze 10m ]`** action buttons:

![Active Reminder Notification](media/timeToSip.png)

---

### 3. 📊 Interactive Status Bar Companion Card
Hover over the status bar widget (`⏱️ 30m | 0 🥛`) anytime to check your real-time countdown, daily intake count, current daily streak, and total sips:

![Status Bar Companion Card](media/drinkBro.png)

---

### 4. ✨ Drinking & Celebration Mode
Clicking **`Drinking`** records **+1 glass**, logs your daily streak, and plays the celebration animation with your companion:

![Drinking Celebration Mode](media/drinking.png)

---

## ✨ Key Features

- ⏱️ **Configurable Hydration Intervals**: Set reminders every 15, 20, 30, 45, or 60 minutes (or enter any custom minute duration).
- 🫧 **Instant Zero-Latency Bubble Sound**: Plays a gentle, satisfying bubble chime (`mixkit-liquid-bubble-3000.wav`) the millisecond a reminder triggers.
- 📝 **In-Editor Line Companion**: A cute animated character peeks right beside the code line you are typing on for 3 seconds, then gracefully disappears. *(Toggleable)*
- 💬 **Actionable Notification Popups**: Features direct `[ Drinking ]` and `[ Snooze 10m ]` action buttons.
- 📊 **Status Bar & Rich Hover Card**: Real-time tracker (`⏱️ 30m | 3 🥛`) with an interactive Markdown hover card showcasing animations and stats.
- 🔥 **Daily Streak Tracker**: Automatically calculates consecutive days of logging water intake with midnight auto-resets.
- 🌟 **Open-Ended Sips Tracking**: No artificial glass limits—track your actual daily and lifetime water intake.
- 🎛️ **Full Customizability**: Toggle in-editor line animations, turn notification audio on/off, or customize timer intervals with one click.

---

## 🎬 Dynamic 3-GIF Visual Workflow

The companion dynamically shifts between three dedicated visual states:

1. **Idle State (`drinkbro.gif`)**:
   - Companion rests peacefully while counting down: `⏱️ 28m | 3 🥛`.
2. **Active Reminder State (`splash.gif`)**:
   - The bubble sound plays 🫧.
   - Status bar updates to: `🌊 TIME TO SIP! | 3 🥛`.
   - In-editor line margin shows `splash.gif` with `🌊 Sip your water & keep shipping! 💧`.
   - Notification toast pops up: `[ Drinking ]` and `[ Snooze 10m ]`.
3. **Celebration State (`drinking.gif`)**:
   - Clicking **`Drinking`** records **+1 glass**, logs your streak, and displays celebratory status: `✨ Drinking! (+1) | 4 🥛`.
   - Resets the countdown timer fresh from that moment.

---

## 📐 Technical Architecture & Flowcharts

### 1. Workflow & State Flowchart

```mermaid
flowchart TD
    A["⏱️ Timer Countdown (e.g., 30m)"] --> B{"Reminder Due?"}
    B -- "Yes" --> C["🔔 Trigger Reminder"]
    
    C --> C1["🫧 Play Bubble Sound"]
    C --> C2["📝 Show In-Editor Line Animation (3.5s)"]
    C --> C3["💬 Pop Up Notification: [Drinking] / [Snooze 10m]"]
    C --> C4["🌊 Update Status Bar: TIME TO SIP!"]
    
    C3 --> D{"User Action"}
    
    D -- "Clicks 'Drinking'" --> E["🎉 Celebrate & Log Sip"]
    E --> E1["✨ Show drinking.gif Celebration"]
    E --> E2["📈 Today's Count & Lifetime Total +1"]
    E --> E3["🔥 Update Daily Streak Count"]
    E --> E4["🔄 Restart 30m Countdown Timer"]
    E4 --> A

    D -- "Clicks 'Snooze 10m'" --> F["⏰ Snooze for 10 Minutes"]
    F --> A

    D -- "No Click / Ignored" --> G["👀 Keep Status Bar as 'TIME TO SIP!'"]
    G --> H["Background timer keeps counting for next interval"]
    H --> A
```

### 2. Component Architecture

```mermaid
graph TD
    ExtEntry["extension.ts Entrypoint"] --> RemManager["ReminderManager"]
    ExtEntry --> StorageMgr["StorageManager"]
    ExtEntry --> StatBar["Status Bar Item"]

    RemManager --> SndPlayer["SoundPlayer (Native Audio)"]
    RemManager --> DecManager["EditorDecorationManager (Line Animation)"]
    RemManager --> StorageMgr
    RemManager --> StatBar

    DecManager --> ActiveEditor["Active Code Editor Line"]
    SndPlayer --> OS_Audio["OS Audio Hardware"]
    StorageMgr --> VSCode_GlobalState["VS Code Memento Storage"]
```

### 3. State Overview Table

| State | Status Bar Indicator | Hover Tooltip GIF | In-Editor Line Display | Trigger / Action |
|---|---|---|---|---|
| **Idle** | `⏱️ 30m \| 3 🥛` | `drinkbro.gif` | *Hidden* | Regular countdown ticking every 30s |
| **Reminder** | `🌊 TIME TO SIP! \| 3 🥛` | `splash.gif` | `splash.gif` (3.5s) | Timer hits 0 or `Take a Sip Now` |
| **Celebration** | `✨ Drinking! (+1) \| 4 🥛` | `drinking.gif` | `drinking.gif` (1.5s) | User clicks `[ Drinking ]` button |
| **Paused** | `$(debug-pause) Sip: Paused (3 🥛)` | `drinkbro.gif` | *Hidden* | User selects `Pause Reminders` |

---

## 🚀 User Guide & How to Use

### 1. Daily Workflow

1. **Working & Coding**:
   - As you code, glance at the bottom-right status bar to see your next reminder: `⏱️ 25m | 2 🥛`.
2. **When it's Time to Drink**:
   - A bubble sound chime will play 🫧.
   - The status bar will pulse to `🌊 TIME TO SIP! | 2 🥛`.
   - A 3.5-second animated buddy appears beside the line of code you are typing on.
   - A notification appears in the bottom right with `[ Drinking ]`.
3. **Logging Your Water**:
   - Click **`Drinking`** directly in the notification, or click the status bar item to log your glass.
   - Watch the character celebrate with `drinking.gif` as your count increments (`3 🥛`)!

### 2. Status Bar Features

- **Hovering**: Hover your mouse over `⏱️ 30m | 3 🥛` to open the rich companion card showing:
  - Animated GIF of current state
  - Time remaining until next reminder
  - Today's glasses logged
  - Current daily streak
  - Total lifetime glasses
  - **One-Click Action Buttons**: Click **`[🥛 Drinking (Log Glass)]`** right inside the hover card to log water instantly, or click **`[⚙️ Menu]`** to open settings!
- **Clicking**: Clicking the status bar opens the **Quick Action Menu**:
  - `Drinking (Log 1 Glass & Reset Timer)`
  - `Take a Sip Now` (Immediate reminder trigger)
  - `Toggle In-Editor Line Animation` (Enable/disable line animations)
  - `Pause / Resume Reminders`
  - `Change Reminder Interval`
  - `View Hydration Stats`
  - `Reset Today's Count`

---

## ⌨️ Command Palette Reference

Open the Command Palette (<kbd>Ctrl+Shift+P</kbd> on Windows/Linux or <kbd>Cmd+Shift+P</kbd> on macOS) to access all commands:

| Command | Title | Description |
|---|---|---|
| `sipAndShip.logDirectDrink` | `Sip & Ship: Drinking (Log 1 Glass)` | Instantly logs 1 glass of water, updates streak, and resets countdown. |
| `sipAndShip.drinkNow` | `Sip & Ship: Take a Sip Now` | Triggers the reminder sound, notification, and animation immediately. |
| `sipAndShip.toggleTimer` | `Sip & Ship: Pause / Resume Reminders` | Pauses or resumes the active countdown timer. |
| `sipAndShip.toggleInEditorAnimation` | `Sip & Ship: Toggle In-Editor Line Animation` | Toggles the animated GIF buddy on your active code line on/off. |
| `sipAndShip.changeInterval` | `Sip & Ship: Change Reminder Interval` | Opens an interval picker (15m, 20m, 30m, 45m, 60m, or Custom). |
| `sipAndShip.showStats` | `Sip & Ship: View Hydration Stats & Streaks` | Shows a summary popup of today's intake, streaks, and lifetime sips. |
| `sipAndShip.resetDailyCount` | `Sip & Ship: Reset Today's Water Count` | Resets today's glass counter back to 0 (with confirmation). |

---

## ⚙️ Configuration & Settings

Configure Sip & Ship via VS Code Settings (<kbd>Ctrl+,</kbd> / <kbd>Cmd+,</kbd>) by searching for **Sip & Ship**, or add these keys to your `settings.json`:

```json
{
  // Interval between hydration reminder notifications (in minutes)
  "sipAndShip.intervalMinutes": 30,

  // Play a subtle bubble chime when reminder appears
  "sipAndShip.soundEnabled": true,

  // Show animated GIF badge on active code line when reminder triggers
  "sipAndShip.inEditorAnimation": true
}
```

| Setting Key | Type | Default | Description |
|---|---|---|---|
| `sipAndShip.intervalMinutes` | `integer` | `30` | Number of minutes between reminders (min: `1`, max: `240`). |
| `sipAndShip.soundEnabled` | `boolean` | `true` | Enables or disables the bubble audio chime. |
| `sipAndShip.inEditorAnimation` | `boolean` | `true` | Enables or disables the animated GIF buddy on your active code line. |

---

## 🎨 Media Assets & Credits

All media assets used in this extension are credited to their respective creators:

| Asset | Source / Link | Purpose |
|---|---|---|
| **Drink Bro** (`drinkbro.gif`) | [Tenor - Drink Bro](https://tenor.com/nkXLBdFudpX.gif) | Idle countdown state |
| **Splash** (`splash.gif`) | [Tenor - Splash Water](https://tenor.com/pVRR14UnIa1.gif) | Active reminder trigger |
| **Drinking** (`drinking.gif`) | [Tenor - Drinking Water](https://tenor.com/kKgrsYIfZac.gif) | Celebration on logging sip |
| **Bubble Chime** (`mixkit-liquid-bubble-3000.wav`) | [Mixkit - Liquid Bubble](https://mixkit.co/free-sound-effects/water/) | Non-intrusive audio reminder |

---

## 📁 Project Structure

```text
WaterBuddy/
├── .vscode/
│   ├── launch.json                   # F5 Extension debugging config
│   └── tasks.json                    # TypeScript build tasks
├── media/
│   ├── logo.png                      # Official extension branding avatar
│   ├── in-editor.png                 # Screenshot: In-editor line animation
│   ├── timeToSip.png                 # Screenshot: Active reminder notification
│   ├── drinkBro.png                  # Screenshot: Idle status bar hover card
│   ├── drinking.png                  # Screenshot: Celebration state
│   ├── drinkbro.gif                  # Idle countdown animation
│   ├── splash.gif                    # Active reminder animation
│   ├── drinking.gif                  # Celebration sip animation
│   └── mixkit-liquid-bubble-3000.wav # Gentle bubble sound effect
├── src/
│   ├── editorDecorationManager.ts    # In-editor line margin animation engine
│   ├── extension.ts                  # Extension activation, status bar, and command bindings
│   ├── reminderManager.ts            # Timer scheduler, state manager, and notifications
│   ├── soundPlayer.ts                # Cross-platform non-blocking native audio player
│   └── storageManager.ts             # Persistent Memento storage, streaks, and date tracking
├── package.json                      # Extension manifest and contributions
├── tsconfig.json                     # TypeScript compiler configuration
└── README.md                         # Project documentation
```

---

## 🛠️ Development & Building

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)
- VS Code or Antigravity IDE

### Setup & Compilation

```bash
# 1. Clone or navigate to the project directory
cd WaterBuddy

# 2. Install dependencies
npm install

# 3. Compile TypeScript
npm run compile

# 4. (Optional) Run compilation in watch mode during development
npm run watch
```

### Running & Debugging
1. Open the project in VS Code or Antigravity.
2. Press <kbd>F5</kbd> to launch the **Extension Development Host**.
3. In the new window, open any workspace and enjoy hydrating while you code!

---

<div align="center">

Made with 💧 for developers everywhere. **Stay hydrated and keep shipping!**

</div>
