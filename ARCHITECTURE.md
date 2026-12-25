# Lighting OS architecture

**Status:** architecture proposal for the native PC edition  
**Initial platform:** Debian 13 stable, amd64, KDE Plasma 6

Lighting OS is intended to become an independent Linux distribution with its own desktop experience, first-party applications, installer, update channel, software catalog, release engineering and support process. "Independent" means we own and maintain the product integration and experience; we intentionally reuse and contribute to established upstream projects instead of pretending to own the Linux kernel or rebuilding every subsystem.

## 1. Product principles

1. **Useful before novel:** ship a reliable PC that boots, connects to networks, runs applications, updates safely and recovers from failures before adding advanced AI features.
2. **Upstream first:** use maintained Linux, Debian, KDE and application components; carry small, reviewable patches instead of maintaining huge forks.
3. **Privacy by default:** no hidden telemetry, advertising SDKs or account requirement for basic desktop use. Any diagnostics or cloud AI must be opt-in and clearly explained.
4. **Security is a release gate:** signed packages, least privilege, timely security updates, independent review and documented vulnerability handling.
5. **Accessible and international:** keyboard navigation, screen-reader support, scalable UI, high-contrast modes, localization and good input methods are core requirements.
6. **Honest compatibility:** publish tested hardware and software requirements. Never promise support for devices that have not been tested.

## 2. Platform layers

| Layer | Initial implementation | Long-term Lighting OS ownership |
|---|---|---|
| Firmware and boot | UEFI; Debian GRUB/shim path; live ISO | Tested boot and recovery experience, signed boot chain |
| Kernel and drivers | Debian-supported Linux kernel and firmware packages | Hardware enablement, upstream contributions, selected driver integration |
| Core services | systemd, udev, NetworkManager, PipeWire, D-Bus | Tested defaults, integration, service settings and diagnostics |
| Base distribution | Debian 13 stable, APT/dpkg | Lighting OS package repository, curated package sets, release/upgrade policy |
| Display and windows | Wayland, KWin, KDE Plasma 6 | Lighting Desktop shell, layout, theme, session and settings integration |
| Login | SDDM | Branded, accessible login and session management |
| First-party applications | KDE applications as dependable defaults | Lighting OS Settings, Files experience, Welcome, Updater and AI Assistant |
| Third-party applications | Debian packages; evaluate Flatpak/Discover | Curated software catalog, signing and clear application permissions |
| Installer | live-build image; Calamares as an unvalidated starting point | Branded installer, safe partitioning, encryption choices and recovery |
| Updates | Debian security and APT updates | Signed Lighting OS update channel, staged rollout and tested rollback |

### Desktop strategy

- **Prototype:** configure KDE Plasma rather than create a desktop shell from scratch. It provides panel, launcher, window management, system tray, notifications, settings and Wayland integration.
- **Alpha:** create an original Lighting OS theme, panel presets, launcher identity, wallpaper, icons, first-run experience and curated defaults.
- **Beta:** build Lighting OS-specific desktop components where they add clear value. Prefer Plasma extensions and Qt 6/QML components with documented interfaces.
- **Later:** evaluate a dedicated Lighting Desktop shell only after the Plasma-based product is stable and user testing proves the need. Do not fork all of KDE merely to change its appearance.

The design target is a familiar modern desktop workflow—bottom taskbar, centered launcher and apps, window snapping, notifications, widgets and system tray—while retaining original Lighting OS design and accessibility.

## 3. Application and developer platform

- Use Qt 6/QML for desktop-integrated first-party applications and shell components; use C++ only where native system integration or performance requires it.
- Keep the browser, office and other large applications upstream where possible.
- Start with Debian APT packages. Evaluate Flatpak as an additional application format after permissions, updates, portals, file access and support policy are tested.
- Define a stable app integration contract: desktop entry, icon, MIME types, notifications, settings links, accessibility, file pickers and uninstall behavior.
- Publish developer documentation and sample applications before promising a large app store.

## 4. Security, updates and recovery

- Use Debian-supported kernel and security updates; do not pin the product to an unsupported custom kernel.
- Plan for UEFI Secure Boot, signed boot components, signed repository metadata, package provenance and reproducible build improvements.
- Use least-privilege user accounts, AppArmor profiles where available, nftables defaults, encrypted storage options and sandboxing for supported app formats.
- Make network/cloud AI integrations opt-in. Do not allow an AI assistant to run privileged shell commands or change disks, users, boot settings or security policy without explicit informed human confirmation.
- Begin with the Debian package update mechanism. Before a stable release, design and test rollback and recovery as one complete update system. Btrfs snapshots or an image-based update model may be evaluated, but neither should be declared supported until crash, power-loss and upgrade tests pass.
- Publish security advisories and a clear vulnerability-reporting path. Security Center must report real system state, not simulated scans or fake protection.

## 5. Build, release and AI-assisted engineering

- Build ISO images in isolated GitHub Actions runners from reviewed commits.
- Keep dependency versions controlled; generate checksums and software bills of materials for release artifacts.
- Run package/configuration checks, ISO boot checks and virtual-machine smoke tests before publishing.
- AI agents may draft code, tests, docs and pull requests on dedicated branches. Every change to system services, boot, installer, disk operations, permissions, updates or security needs human review and tests.
- Protect the main branch. No AI agent should receive signing keys, publishing credentials or unrestricted production permissions.
- Keep a human-approved release process; CI success is necessary but does not prove real-hardware compatibility.

## 6. Initial technical decisions

- Base: Debian 13 stable (Trixie), with a scheduled review before each Lighting OS release.
- Current Debian stable package updates are preferred over independently tracking the newest upstream kernel.
- First machine target: amd64 UEFI PCs. Legacy BIOS and ARM64 are separate compatibility projects.
- Display: Wayland-first where hardware and apps work; retain a supported fallback only when necessary.
- Desktop: KDE Plasma 6 for the first product generation.
- System package/update base: Debian APT and dpkg for the prototype and early alpha.
- Installer: Calamares is an evaluation candidate, not yet a validated installer.
- App framework: Qt 6/QML for the Lighting OS-integrated desktop experience.

Debian's release information currently identifies Trixie 13.8 as stable, with regular support through 9 August 2028 and LTS through 30 June 2030. Re-check this before each release: https://www.debian.org/releases/

## 7. Explicit non-goals for the first release

- Writing a new kernel.
- Replacing all Linux core services.
- Claiming compatibility with every Windows program or PC.
- Shipping a proprietary app store before package verification and publisher rules exist.
- Giving AI unrestricted control of the operating system.
- Advertising antivirus, firewall or security protection that has not been implemented and independently tested.
