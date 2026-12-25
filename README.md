# Lighting OS — Web and Windows Desktop

Lighting OS is a responsive workspace available as a browser preview and as a Windows desktop app. The Windows build runs on top of Windows; it is **not** a bootable operating system and does not replace or control Windows or its system components.

## Included features

- Responsive layout for desktop and mobile screens
- Notes saved locally in the current browser
- Basic four-operation calculator
- Clock using the device's local time
- Dark and light appearance settings
- Informational Security Center with clear demo-only limitations
- No external JavaScript libraries, analytics or remote services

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

- Notes and theme preferences are stored in the browser's local storage on the current device.
- Do not use the Notes demo to store passwords or sensitive information.
- The Security Center is informational only. It does not scan devices, detect malware, activate a firewall or provide protection.
- This prototype has no account system, cloud sync, telemetry or authentication.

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

- Open the home page on a desktop browser and a narrow phone viewport.
- Open Notes, save a harmless test note, close and reopen Notes, and confirm it remains in the same browser.
- Clear the test note and confirm it is removed.
- Test Calculator buttons and keyboard input (for example, 25 × 4 = 100).
- Confirm the Clock follows the device's local time.
- Switch between dark and light themes and check that cards and app windows remain readable.
- Use Tab and Shift+Tab to move through app windows; press Escape to close them and confirm focus returns to the button that opened them.
- Confirm the Security Center clearly says that no device scan or protection is performed.

## Next development goals

1. Test on common mobile and desktop browsers.
2. Add accessibility and keyboard-navigation checks.
3. Record feedback and fix the most important bugs.
4. Decide on the product's real user problem before adding more features.
5. Design and independently test any security-sensitive capability before making claims about it.
