# Lighting OS — bootable PC edition

Lighting OS now has two distinct tracks:

- **Windows desktop app:** the existing Electron app that runs inside Windows.
- **Native OS:** a separate Debian-based system that boots directly on compatible PCs from a live ISO and can later be installed as its own operating system.

The native prototype uses Debian 13 (trixie) and KDE Plasma. Debian's KDE task supplies a full desktop environment; Plasma provides the panel, launcher, task manager, system tray, settings, and desktop customization needed to create an original Windows-familiar workflow.

## Build output

GitHub Actions builds an amd64 hybrid ISO from `os/` and publishes it as an Actions artifact named `lighting-os-native-iso`, together with a SHA-256 checksum.

The artifact is intended for virtual-machine testing only. It is not a finished installer or a production release. The Calamares setup, Lighting OS branding, Plasma layout, hardware support, Secure Boot, and recovery process still need validation.

## Safety and data

Do not install this development image over a computer's existing operating system or use it on a drive containing important files. Start with a virtual machine and a disposable test disk. A real installation can erase data and should only happen after the installer and hardware support have been tested thoroughly.
