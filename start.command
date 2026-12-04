#!/bin/bash
# Hawkma (حوكمتك) insurance demo: double-click to start.
# Serves the FRONT-END-ONLY demo as static files on http://127.0.0.1:8124 and opens the browser.
# No backend, no model, no internet needed. (The live engine, server.py + Ollama, is separate and optional.)
# Also works without any server: open index.html directly (file://).
cd "$(dirname "$0")" || exit 1
PORT="${HAWKMA_PORT:-8124}"
URL="http://127.0.0.1:${PORT}/"
mkdir -p data/cache

PY=""
for c in /opt/homebrew/bin/python3 /usr/local/bin/python3 /usr/bin/python3 python3; do
  if command -v "$c" >/dev/null 2>&1; then PY="$c"; break; fi
done
[ -z "$PY" ] && { echo "Python 3 not found; opening index.html directly instead."; open index.html; exit 0; }

if curl -s -m 2 -o /dev/null "${URL}app/data.js"; then
  echo "Static demo already served on ${URL}"
else
  echo "Serving the demo on ${URL}"
  nohup "$PY" -m http.server "$PORT" --bind 127.0.0.1 >data/cache/static.log 2>&1 &
  echo $! > data/cache/static.pid
  for i in $(seq 1 20); do curl -s -m 1 -o /dev/null "${URL}app/data.js" && break; sleep 0.3; done
fi
open "$URL" 2>/dev/null || xdg-open "$URL" 2>/dev/null
echo "Ready: ${URL}   (stop: kill \$(cat data/cache/static.pid))   Reset demo state: ${URL}?reset"
