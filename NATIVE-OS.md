# Lighting OS — standalone PC edition

Lighting OS is being developed as its own bootable and eventually installable PC operating system. It is separate from the browser demo and Electron app that runs inside Windows.

## Architecture and roadmap

- [System architecture](ARCHITECTURE.md) — layers, technology choices, security, updates and application platform.
- [Product roadmap](ROADMAP.md) — staged development and release acceptance gates.
- [AI-assisted development policy](AI-DEVELOPMENT.md) — branch-based automation, review and credential safety.

## Desktop experience

The native prototype uses Debian 13 and KDE Plasma 6 to provide an original, Windows 11-inspired workflow:

- Bottom panel with a centered Lighting OS launcher and pinned/running application icons.
- System tray, network/audio controls and clock on the right.
- Original Lighting Aurora wallpaper, launcher icon, dark navy surfaces and blue accent.
- Inter typography.
- Dolphin file manager, Firefox ESR browser, Discover software center, System Settings and KDE utilities.
- SDDM graphical login manager.
- First-boot **Welcome to Lighting OS** app with shortcuts to network, display, appearance, Discover, and the live installer.

This uses the Linux kernel and KDE desktop, not the Windows kernel, Microsoft Start menu, proprietary Windows components, or Microsoft's artwork. Debian's official release notes list the Plasma 6 desktop for Trixie: https://www.debian.org/releases/trixie/release-notes/whats-new.html

## Boot splash

The live ISO uses a branded GRUB / ISOLINUX menu titled **Lighting OS**, with a clear **Lighting OS Live** entry and a **safe graphics / recovery** fail-safe entry. After the menu, Plymouth shows an original Lighting OS splash in the dark navy and aurora-blue palette, with the Lighting OS emblem and an indeterminate progress animation. Live boot parameters include `quiet splash`. The recovery entry keeps `nosplash` so troubleshooting text remains visible.

## Build and test

The GitHub Actions workflow builds a 64-bit amd64 hybrid ISO from `os/`, checks its boot catalogue, and uploads the ISO plus a SHA-256 checksum under the artifact name `lighting-os-native-iso`.

Start by booting the ISO in a virtual machine. Verify that the boot menu and Plymouth splash appear, the desktop starts, the Welcome app opens, the panel layout is visible, the app launcher and pinned apps work, network/audio controls load, and the display resolution can be changed. A virtual-machine boot test is a first validation, not proof of full hardware compatibility.

## Installer status

Calamares and Debian's settings package remain the installer foundation. The live session now includes Lighting OS Calamares branding (`branding.desc`, sidebar logo, product icon, welcome banner, and a four-slide QML slideshow) plus an **Install Lighting OS** launcher. Cautious partitioning defaults, full installation testing, bootloader checks, update strategy, encryption and recovery still need engineering and testing. Do not treat the prototype as a production installer.

## Safety and support status

This is an experimental development image, not a stable release. Do not install it over an existing operating system or onto a drive containing personal files. Physical installation should wait until a dedicated test device, a tested backup, and an adult who can supervise the process are available. Secure Boot, Wi-Fi, graphics, sound, suspend/resume, touchpads, printers, accessibility, updates and recovery need broader testing before public release.
