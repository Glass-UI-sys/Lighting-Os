# Lighting OS — standalone PC edition

Lighting OS is being developed as its own bootable and eventually installable PC operating system. It is separate from the browser demo and the Electron app that runs inside Windows.

## Desktop experience

The native prototype is built on Debian 13 and KDE Plasma 6. It is configured to provide an original, Windows 11-inspired desktop workflow:

- Bottom panel with a centered Lighting OS launcher and pinned/running application icons.
- System tray, network/audio controls and clock on the right.
- Original Lighting Aurora wallpaper and Lighting OS Start icon.
- Dark navy surfaces, blue accent colors and Inter typography.
- Dolphin file manager, Firefox ESR browser, Discover software center, System Settings and KDE utilities.
- SDDM graphical login theme.

This uses the Linux kernel and KDE desktop, not the Windows kernel, Microsoft Start menu, proprietary Windows components, or Microsoft's artwork. Debian 13 provides KDE Plasma 6.3.6; see the [Debian 13 release notes](https://www.debian.org/releases/trixie/release-notes/whats-new.html).

## Build and test

The GitHub Actions workflow builds a 64-bit amd64 hybrid ISO from `os/`, checks its boot catalogue, and uploads the ISO plus a SHA-256 checksum under the artifact name `lighting-os-native-iso`.

Start by booting the ISO in a virtual machine. Verify that the desktop starts, the panel layout is visible, the app launcher and pinned apps work, network/audio controls load, and the display resolution can be changed. A virtual-machine boot test is a first validation, not proof of full hardware compatibility.

## Installer status

Calamares and Debian's settings package are included as an installer foundation. Lighting OS-specific branding, cautious partitioning defaults, installation testing, bootloader checks, update strategy, encryption and recovery still need engineering and testing.

## Safety and support status

This is an experimental development image, not a stable release. Do not install it over an existing operating system or onto a drive containing personal files. Physical installation should wait until a dedicated test device, a tested backup, and an adult who can supervise the process are available. Secure Boot, Wi-Fi, graphics, sound, suspend/resume, touchpads, printers, accessibility, updates and recovery need broader testing before public release.
