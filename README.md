# Lighting OS — V1 Browser Preview

Lighting OS V1 is a small, dependency-free, browser-based workspace prototype. It is **not** a bootable operating system and does not replace or control the device's operating system.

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

## Publish with GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then save.
5. Wait for the Pages deployment to complete. GitHub will show the published URL in the Pages section.
6. Open that exact URL on your phone. If it fails, check the Pages deployment status and repository visibility before changing code.

## Privacy and safety notes

- Notes and theme preferences are stored in the browser's local storage on the current device.
- Do not use the Notes demo to store passwords or sensitive information.
- The Security Center is informational only. It does not scan devices, detect malware, activate a firewall or provide protection.
- This prototype has no account system, cloud sync, telemetry or authentication.

## Next development goals

1. Test on common mobile and desktop browsers.
2. Add accessibility and keyboard-navigation checks.
3. Record feedback and fix the most important bugs.
4. Decide on the product's real user problem before adding more features.
5. Design and independently test any security-sensitive capability before making claims about it.
