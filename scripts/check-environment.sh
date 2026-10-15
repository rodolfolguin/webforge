#!/usr/bin/env bash
set -eu
for c in python3 node npm git; do if command -v "$c" >/dev/null 2>&1; then echo "OK $c"; else echo "FALTA $c"; fi; done
