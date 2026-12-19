#!/bin/sh
set -e

# Named volumes created by older images can be owned by root, while the app
# runs as the unprivileged nextjs user. Repair ownership of the media mount
# before dropping privileges so uploads keep working after upgrades.
if [ "$(id -u)" = "0" ]; then
  mkdir -p /app/media
  chown -R nextjs:nodejs /app/media
  exec su-exec nextjs:nodejs "$@"
fi

exec "$@"
