# AI-assisted development policy

AI is a development assistant for Lighting OS, not an unrestricted administrator of user machines or production infrastructure.

## Allowed workflow

1. Work begins from a documented issue with a narrow goal and acceptance tests.
2. An agent uses a dedicated feature branch.
3. The agent may draft code, configuration, tests, documentation and pull requests.
4. CI runs formatting, static checks, package checks, ISO builds and virtual-machine smoke tests where available.
5. A human reviews the diff, tests the change and decides whether to merge.
6. A release maintainer approves signing and publication separately.

## High-risk changes requiring extra review

Human review and explicit test evidence are mandatory for:
- Bootloader, kernel, init system and system service changes.
- Disk partitioning, formatting, encryption, mounting and installer behavior.
- Authentication, permissions, privilege escalation and firewall policy.
- Package sources, signing keys, update clients and rollback logic.
- Telemetry, cloud AI, personal data and network access.
- Security claims, vulnerability fixes and release publication.

## Credentials and privacy

- Never commit passwords, tokens, private keys, signing keys or user data.
- CI should receive only the minimum repository permissions needed for each job.
- Signing keys must not be available to ordinary pull-request builds or AI agents.
- Cloud AI must be optional and explain what information is sent.
- Do not silently upload files, command history, screenshots or diagnostics.
- The AI assistant must explain proposed system changes and wait for user confirmation before applying privileged or destructive operations.

## Quality rules

- Generated changes require tests; generated security code requires independent review.
- Do not claim that code works just because it compiles.
- Do not mark a VM test as proof of hardware compatibility.
- Do not advertise a security feature until its implementation and tests exist.
- Keep third-party license notices and attribution.
