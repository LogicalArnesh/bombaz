# Bombaz — Simulation Dashboard

A browser-only dashboard for harmless local demonstrations. It includes Start, Pause, Resume and **Stop all** controls, a live event feed, progress tracking, a session timer, text-file import and optional completion notifications.

## Important safety boundary

This project is a simulation. It does **not** send SMS or other messages, contact phone numbers, make requests to websites, automate third-party services, or solve/bypass CAPTCHAs. Job names are local labels only. It is not an attack or bombing tool.

## How to use

1. Open the repository and download it (Code → Download ZIP), or clone it:
   `git clone https://github.com/LogicalArnesh/bombaz.git`
2. Open the downloaded folder.
3. Double-click `index.html` to launch it in a modern browser.
4. Enter harmless demo labels, one per line, or import a plain-text `.txt` file.
5. Press **Start** to run the local simulation.
6. Press **Pause** to pause, then **Resume** to continue.
7. Press **Stop all** to cancel the active run and discard all remaining queued jobs.
8. Use **Clear logs** to clear the activity feed.

No installation, API keys, server, or dependencies are required. All processing happens in the browser.

## Files

- `index.html` — dashboard interface
- `styles.css` — responsive dark theme
- `app.js` — local simulation engine and controls

## GitHub Pages

To publish the static dashboard, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then save. GitHub will show the published URL in the Pages section.