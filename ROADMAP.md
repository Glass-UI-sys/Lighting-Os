# Lighting OS roadmap

This roadmap is for the **standalone native PC operating system**. The web workspace and Electron app remain separate editions and are not the native OS.

## Release gates

A phase is complete only when its acceptance tests pass and the result is documented. A successful GitHub Actions run alone does not make a phase complete.

| Phase | Deliverable | Exit criteria |
|---|---|---|
| 0. Foundation | Debian live ISO and repository structure | ISO builds repeatably, checksum is published, boot catalogue validates |
| 1. Bootable prototype | Live desktop in a virtual machine | UEFI VM boots; login/session works; launcher, panel, terminal, file manager and browser open |
| 2. Desktop Alpha | Lighting Desktop identity | Stable centered launcher/taskbar, theme, wallpaper, icons, notifications, system tray, window controls and first-run welcome |
| 3. System Alpha | Core PC experience | Settings for display, network, sound, Bluetooth, users, storage, keyboard, accessibility and power; logs and diagnostics are understandable |
| 4. Installer Alpha | Safe installation flow | Installer handles UEFI, disk selection, partition review, bootloader, user creation and encryption choices; tested only on disposable virtual disks first |
| 5. Update and recovery | Maintained operating system | Signed update metadata, security update policy, tested upgrades, restore/recovery procedure and rollback strategy |
| 6. Hardware Beta | Real-device compatibility | Published test matrix for selected PCs; graphics, Wi-Fi, audio, suspend/resume, touchpad, USB, display scaling and firmware tested |
| 7. App Platform | Software catalog and developer kit | App install/update/uninstall works safely; publisher and permission policy; developer guide and sample app |
| 8. AI Edition | Opt-in Lighting AI assistant | Clear cloud/local choice, privacy controls, no hidden data upload, confirmations before system-changing actions |
| 9. Release Candidate | Stable release candidate | Security review, accessibility review, upgrade/recovery testing, installer QA, release notes and known-issues list |
| 10. Lighting OS 1.0 | Public stable release | All release gates passed, signed artifacts, supported hardware list, support policy and update infrastructure ready |

## Current state

The repository currently contains:
- A Debian 13 live-build configuration targeting amd64.
- A KDE Plasma package selection and initial desktop configuration.
- Original Lighting OS wallpaper, icon and dark-blue theme assets.
- A GitHub Actions ISO build workflow.
- A draft native-OS pull request. Its ISO must be built and booted in a VM before this prototype is accepted.

The visual settings are a first pass. They must be checked in a real Plasma session and corrected where Plasma's configuration format or installed applet identifiers differ from expectations.

## Definition of done for the first bootable prototype

- [ ] The newest native ISO workflow completes successfully.
- [ ] ISO checksum is generated and verified.
- [ ] The ISO boots under UEFI in a disposable virtual machine.
- [ ] The live session reaches a working KDE desktop.
- [ ] Display size can be changed.
- [ ] Launcher, terminal, file manager and browser open.
- [ ] Network and audio controls appear and behave correctly in the VM.
- [ ] A restart returns to a clean live session.
- [ ] Known limitations are documented; no installation over a real computer's system disk is attempted.

## Release discipline

- Keep work on feature branches and review pull requests before merging.
- Keep the main branch buildable.
- Do not turn a prototype ISO into a public stable release by simply renaming it.
- Every release needs a version, source commit, checksums, software bill of materials, release notes, known issues and rollback/recovery guidance.
- Security-sensitive changes require human review and tests, not just AI-generated code.
