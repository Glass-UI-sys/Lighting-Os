# Lighting OS — Web and Windows Desktop

Lighting OS is a responsive workspace available as a browser preview and as a Windows desktop app. The Windows build runs on top of Windows; it is **not** a bootable operating system and does not replace or control Windows or its system components.

## Included features

- Desktop shell with a centered taskbar, Start menu, Quick Settings, and system tray
- Movable, resizable windows with focus stacking, minimize, maximize, and close
- Edge snapping with a translucent preview, Snap Layouts on the maximize button, and restore-on-drag
- Keyboard window switching with Alt+Tab and snapping with Ctrl+Alt+Arrow keys
- Responsive layout for desktop and mobile screens
- Notes saved locally in the current browser
- Basic four-operation calculator
- Clock using the device's local time
- ChatGPT assistant using the OpenAI Chat Completions API, with a local API key, optional custom Base URL, and model selector
- GitHub browser for public repositories, pull requests, issues, commits, and files, with an optional local personal access token
- Dark and light appearance settings
- Informational Security Center with clear demo-only limitations
- No external JavaScript libraries or analytics

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Test the layout at both phone and desktop widths.

No build step or package installation is required.

## Publish with GitHub Pages (GitHub Actions)

This repository includes `.github/workflows/jekyll-gh-pages.yml`, which builds the site and deploys it to GitHub Pages after a push to `main`. It can also be started manually from the Actions tab.

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push a change to `main`, or manually run **Deploy Jekyll with GitHub Pages dependencies preinstalled** from the Actions tab.
5. Open the deployment workflow and confirm that both the build and deploy jobs succeed.
6. The deployed site URL is shown in the Pages settings and in the deployment job.

The separate `jekyll-docker.yml` workflow performs a build check on pushes and pull requests; it does not deploy the website.

## Privacy and safety notes

- Notes, theme preferences, ChatGPT conversations, and optional API keys or GitHub tokens are stored in the browser's local storage on the current device.
- Do not use the Notes demo to store passwords or sensitive information.
- ChatGPT sends prompts only to the Base URL you configure. The default is `https://api.openai.com/v1`. Keys are never committed to this repository.
- GitHub loads public data from `https://api.github.com`. A personal access token is optional and stays in this browser.
- The Security Center is informational only. It does not scan devices, detect malware, activate a firewall or provide protection.
- This prototype has no Lighting OS account system, cloud sync, telemetry or authentication.

## Windows desktop app

The repository includes an Electron wrapper that opens the same Lighting OS interface in a Windows desktop window.

Requirements: Windows 10 or later and Node.js 24.

Run locally:

```powershell
npm install
npm start
```

Build an x64 Windows installer:

```powershell
npm run dist:win
```

The installer is generated in `release/`. For details, see [WINDOWS-DESKTOP.md](WINDOWS-DESKTOP.md).

The GitHub Actions workflow **Build Lighting OS for Windows** also creates a downloadable installer artifact for the Windows desktop branch and its pull request. The CI installer is currently unsigned, so a public release still needs code signing and testing on Windows devices.

## Manual V1 QA checklist

- Open the desktop on a wide browser window and a narrow phone viewport.
- Open Notes, save a harmless test note, close and reopen Notes, and confirm it remains in the same browser.
- Clear the test note and confirm it is removed.
- Test Calculator buttons and keyboard input (for example, 25 × 4 = 100).
- Confirm the Clock follows the device's local time.
- Open ChatGPT, confirm Settings can save and clear a key locally, and confirm a missing OpenAI key shows a clear error.
- Open GitHub, load `Glass-UI-sys/Lighting-Os`, and switch among Overview, Pull requests, Issues, Commits, and Files.
- Switch between dark and light themes and check that the desktop, taskbar, and app windows remain readable.
- Drag a window by its title bar, resize it from an edge or corner, and confirm the focused window comes to the front.
- Drag a window to the left, right, top, and a corner, and confirm the snap preview appears before drop.
- Hover the maximize button, choose a Snap Layout zone, then drag the snapped window to restore it.
- Use Alt+Tab to switch windows and Ctrl+Alt+Arrow keys to snap or restore the focused window.
- Open Start and Quick Settings, then press Escape to close them.
- Use Tab and Shift+Tab inside an app window; press Escape to close it and confirm focus returns to the control that opened it.
- Confirm the Security Center clearly says that no device scan or protection is performed.
- On a phone-width viewport, confirm apps open maximized and the taskbar, Start menu, and desktop icons remain usable.

## Next development goals

1. Test on common mobile and desktop browsers.
2. Add accessibility and keyboard-navigation checks.
3. Record feedback and fix the most important bugs.
4. Decide on the product's real user problem before adding more features.
5. Design and independently test any security-sensitive capability before making claims about it.
