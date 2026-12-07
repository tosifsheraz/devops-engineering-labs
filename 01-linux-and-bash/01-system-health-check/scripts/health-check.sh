#!/usr/bin/env bash

set -u

print_section() {
    printf '\n========================================\n'
    printf ' %s\n' "$1"
    printf '========================================\n'
}

print_section "LINUX SYSTEM HEALTH CHECK"

printf 'Date: %s\n' "$(date)"
printf 'Hostname: %s\n' "$(hostname)"

print_section "OPERATING SYSTEM"

if [[ -r /etc/os-release ]]; then
    . /etc/os-release
    printf 'OS: %s\n' "${PRETTY_NAME:-Unknown}"
else
    printf 'OS: Information unavailable\n'
fi

printf 'Kernel: %s\n' "$(uname -r)"
printf 'Architecture: %s\n' "$(uname -m)"

print_section "SYSTEM UPTIME"

if uptime -p >/dev/null 2>&1; then
    uptime -p
else
    uptime
fi

print_section "CPU INFORMATION"

printf 'CPU cores: %s\n' "$(nproc 2>/dev/null || echo Unknown)"

if [[ -r /proc/cpuinfo ]]; then
    CPU_MODEL=$(awk -F ': ' '/model name/ {print $2; exit}' /proc/cpuinfo)
    printf 'CPU model: %s\n' "${CPU_MODEL:-Unknown}"
fi

print_section "MEMORY USAGE"

if command -v free >/dev/null 2>&1; then
    free -h
else
    printf 'Memory utility not available\n'
fi

print_section "ROOT FILESYSTEM USAGE"

if command -v df >/dev/null 2>&1; then
    df -hP /
else
    printf 'Disk utility not available\n'
fi

print_section "DOCKER STATUS"

if command -v docker >/dev/null 2>&1; then
    if docker info >/dev/null 2>&1; then
        printf 'Docker daemon: Accessible\n'
        docker version --format 'Docker server version: {{.Server.Version}}' \
            2>/dev/null || true
        printf '\nRunning containers:\n'
        docker ps --format 'table {{.Names}}\t{{.Status}}' 2>/dev/null || true
    else
        printf 'Docker is installed, but daemon access is unavailable.\n'
        printf 'Check Docker service status and user permissions.\n'
    fi
else
    printf 'Docker is not installed.\n'
fi

print_section "SERVICE STATUS"

if command -v systemctl >/dev/null 2>&1; then
    for service in docker nginx; do
        if systemctl list-unit-files "${service}.service" \
            --no-legend 2>/dev/null | grep -q "${service}.service"; then
            STATUS=$(systemctl is-active "$service" 2>/dev/null || true)
            printf '%-12s : %s\n' "$service" "${STATUS:-unknown}"
        else
            printf '%-12s : not installed or not registered\n' "$service"
        fi
    done
else
    printf 'systemctl is unavailable. Skipping service checks.\n'
fi

print_section "CHECK COMPLETE"
printf 'System health information collected successfully.\n'
