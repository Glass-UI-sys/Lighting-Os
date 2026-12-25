# Lighting OS for Windows

Lighting OS can run as a desktop application on Windows using Electron. It reuses the same interface as the web preview.

**This is a Windows desktop app, not a replacement operating system.** It runs on top of Windows and does not boot independently or replace Windows system components.

## Run from source

Requirements:
- Windows 10 or later
- Node.js 24
- npm

From the repository folder:

```powershell
npm install
npm start
```

## Build a Windows installer

On a Windows computer:

```powershell
npm run dist:win
```

The NSIS installer is written to the `release` folder.

## Download a CI-built installer

1. Open the repository's **Actions** tab.
2. Open a successful **Build Lighting OS for Windows** run.
3. Download the `lighting-os-windows-installer` artifact.
4. Extract the downloaded ZIP and run the installer EXE.

The workflow builds an x64 installer and keeps the artifact for 14 days.

## Security and release notes

- The desktop shell loads the bundled local `index.html`; it does not load the website from a remote server.
- Node integration is disabled in the page, context isolation is enabled, and renderer sandboxing is enabled.
- New windows are blocked. HTTPS links are opened in the user's default browser.
- No device scanning, antivirus, firewall control, administrator access, accounts, cloud sync or automatic updates are implemented.
- The installer is currently unsigned. Windows may display a publisher or SmartScreen warning. Do not bypass warnings; a production public release should be signed with a verified publisher certificate and reviewed.
- Test the installer on a Windows test account before recommending it to other people.
