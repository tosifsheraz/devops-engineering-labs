# Lab 01: Linux System Health Check

## Objective

Build a reusable Bash script to collect essential Linux system health
information from a server.

## Skills Demonstrated

- Bash scripting
- Linux system information
- CPU and memory inspection
- Filesystem monitoring
- Service status checks
- Docker administration
- Command-line automation

## Prerequisites

- Ubuntu 22.04 or later
- Bash
- Standard Linux utilities
- Optional: Docker and Nginx

## Project Structure

```text
01-system-health-check/
├── README.md
└── scripts/
    └── health-check.sh
```

## Run the Lab

Navigate to the lab:

```bash
cd 01-linux-and-bash/01-system-health-check
```

Make the script executable:

```bash
chmod +x scripts/health-check.sh
```

Execute it:

```bash
./scripts/health-check.sh
```

## Expected Information

The script reports:

1. System hostname
2. Operating system
3. Kernel version
4. System uptime
5. CPU core count
6. Memory utilization
7. Root filesystem usage
8. Docker availability
9. Docker and Nginx service status, when available

## Verification

Check the script syntax:

```bash
bash -n scripts/health-check.sh
```

Run the script:

```bash
./scripts/health-check.sh
```

If ShellCheck is installed:

```bash
shellcheck scripts/health-check.sh
```

## Troubleshooting

**Permission denied**

```bash
chmod +x scripts/health-check.sh
```

**Docker unavailable**

Check whether Docker is installed and whether your user has permission
to access the Docker daemon.

**systemctl unavailable**

The service checks are optional and will be skipped when systemctl
is not available.

## Security Notes

- This script is read-only.
- It does not change system configuration.
- It does not collect passwords, tokens, or environment variables.
- Docker status may be unavailable to users without daemon permissions.

## Learning Outcomes

Understand how to combine standard Linux utilities with Bash to
automate basic server health inspection.

## Status

Implemented locally. Record execution evidence and update this section
after successful testing.
