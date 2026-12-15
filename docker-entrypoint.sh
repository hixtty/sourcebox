#!/bin/sh
set -e

# A bind-mounted /data keeps the host directory's owner, so the unprivileged
# sourcebox user may not be able to write to it. Fix ownership here, then drop
# root before starting the server.
if [ "$(id -u)" = "0" ]; then
    mkdir -p "${DATA_DIR:-/data}"
    chown -R sourcebox:sourcebox "${DATA_DIR:-/data}"
    exec su-exec sourcebox "$@"
fi

exec "$@"
