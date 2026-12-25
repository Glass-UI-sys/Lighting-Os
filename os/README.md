# Lighting OS — native PC operating system

This directory defines the **standalone, bootable PC edition** of Lighting OS. It is not the Electron application that runs inside Windows. The native edition boots from a USB/virtual optical drive and is being developed toward its own installable system.

## Desktop direction

The first desktop uses Debian 13 "trixie" and KDE Plasma 6. The default session is styled with an original Lighting OS visual identity and a familiar Windows 11-inspired workflow:

- Bottom panel with a centered Start launcher and pinned/running app icons.
- System tray and clock on the right.
- Original blue "Lighting Aurora" wallpaper.
- Dark navy surfaces, blue accent color and Inter typography.
- Dolphin file manager, Firefox ESR, Discover software center, Settings and core KDE utilities.

This is an original KDE-based desktop—not Microsoft's Windows shell, Windows kernel, branding, or proprietary components. Debian 13 provides Plasma 6.3.6. [Debian release notes](https://www.debian.org/releases/trixie/release-notes/whats-new.html) describe the Plasma 6 transition.

## Base system

- Debian 13 (trixie), stable.
- amd64 (64-bit Intel/AMD PCs).
- KDE Plasma desktop and SDDM login manager.
- Calamares and Debian installer settings as an experimental installer foundation.
- Debian firmware packages for broader hardware support.

## Local build

Run on a Debian 13 build machine with root privileges and the `live-build` package installed:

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

The GitHub Actions workflow performs this build, verifies the ISO's boot catalogue, and uploads the ISO with a SHA-256 checksum as a temporary artifact.

## Prototype limits and safe testing

- This is a development image, not a finished, supported, or production-ready operating system.
- The desktop configuration is a first-pass Plasma layout. It must be boot-tested; some Plasma defaults may vary by display, hardware, and session.
- The Debian Calamares settings are only an installer foundation. Lighting OS-specific installer branding, partitioning safeguards, install testing, and recovery are still required.
- Secure Boot, graphics drivers, Wi-Fi, suspend/resume, audio, touchpads, updates, encryption, accessibility, and hardware compatibility need testing.
- Boot the ISO in a virtual machine first. Do not install this prototype over an existing operating system or onto a drive containing personal files.

## Next engineering milestones

1. Produce the ISO and boot it in a disposable virtual machine.
2. Refine the native desktop layout and first-run experience.
3. Brand and test the installer, with careful disk-selection safeguards.
4. Test UEFI/BIOS boot, hardware support, upgrades, and recovery.
5. Publish a signed, versioned release only after repeatable testing.
