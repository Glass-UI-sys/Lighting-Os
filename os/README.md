# Lighting OS — native operating-system track

This directory contains the first bootable-system build definition. It is separate from the existing browser demo and Electron desktop app.

## Base system

- Debian 13 "trixie" (stable) for the Linux base.
- KDE Plasma desktop via Debian's `task-kde-desktop` task.
- Calamares installer packages are included as an initial installer foundation.
- Initial target: 64-bit x86 PCs (`amd64`).

KDE Plasma is being used as a customizable desktop foundation. The goal is an original Lighting OS interface with a familiar desktop layout: bottom taskbar/panel, application launcher, window controls, system tray, settings, and file manager. Lighting OS is not Windows 11, does not contain the Windows kernel, and does not use Microsoft's proprietary Windows components.

## Local build

Run these commands on a Debian 13 build machine with root privileges and the `live-build` package installed:

```sh
cd os
lb config \
  --distribution trixie \
  --architectures amd64 \
  --binary-images iso-hybrid \
  --archive-areas "main contrib non-free-firmware" \
  --firmware-binary true \
  --firmware-chroot true \
  --debian-installer false \
  --image-name lighting-os-dev
lb build
```

The expected image is `lighting-os-dev-amd64.hybrid.iso`. The GitHub Actions workflow performs this build and uploads the ISO plus a SHA-256 checksum as a temporary artifact.

## Current prototype limits

- This is a development live image, not a finished or supported operating-system release.
- The first image uses the Debian-provided Calamares settings as an installer starting point. Lighting OS-specific installer branding and installation testing are still required.
- The desktop currently uses the Debian KDE defaults. The Lighting OS wallpaper, Windows-like panel layout, theme, first-run experience, and system applications still need to be built and tested.
- Hardware support varies by PC. Secure Boot, graphics drivers, Wi-Fi, suspend/resume, audio, touchpads, updates, recovery, and accessibility need testing.
- Do not use this prototype to replace an existing operating system or install over personal data. Test it in a virtual machine first.

## Next engineering milestones

1. Produce and boot the first ISO in a virtual machine.
2. Create original Lighting OS artwork and Plasma panel/theme defaults.
3. Build and validate a branded installer and safe installation flow.
4. Test UEFI/BIOS boot, hardware compatibility, updates, and recovery.
5. Publish a signed, versioned release only after repeatable testing.
