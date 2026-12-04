#!/bin/bash
# Hawkma (حوكمتك) insurance prototype: double-click to start.
# Starts the local server on http://127.0.0.1:8123 and opens the browser. Works offline.
cd "$(dirname "$0")" || exit 1
PORT="${HAWKMA_PORT:-8123}"
URL="http://127.0.0.1:${PORT}/"
LOG="data/cache/server.log"
mkdir -p data/cache

PY=""
for c in /opt/homebrew/bin/python3 /usr/local/bin/python3 /usr/bin/python3 python3; do
  if command -v "$c" >/dev/null 2>&1; then PY="$c"; break; fi
done
[ -z "$PY" ] && { echo "Python 3 not found"; exit 1; }

OLLAMA_BIN="$(command -v ollama || echo /opt/homebrew/bin/ollama)"
if ! curl -s -m 2 http://127.0.0.1:11434/api/version >/dev/null; then
  echo "Ollama is not running; trying to start it..."
  if [ -x "$OLLAMA_BIN" ]; then ("$OLLAMA_BIN" serve >/dev/null 2>&1 &); sleep 3; fi
fi
if curl -s -m 2 http://127.0.0.1:11434/api/version >/dev/null; then
  echo "Ollama OK. Warming up qwen2.5:7b (keeps it loaded for 60 min)..."
  curl -s -m 120 http://127.0.0.1:11434/api/generate -d '{"model":"qwen2.5:7b","prompt":"","keep_alive":"60m"}' >/dev/null &
  curl -s -m 60 http://127.0.0.1:11434/api/embed -d '{"model":"bge-m3","input":"warmup","keep_alive":"60m"}' >/dev/null &
else
  echo "Ollama not available: the app will run in cache / precomputed mode."
fi

if curl -s -m 2 "${URL}api/health" >/dev/null; then
  echo "Hawkma server already running on ${URL}"
else
  echo "Starting Hawkma server on ${URL} (log: ${LOG})"
  nohup "$PY" server.py >"$LOG" 2>&1 &
  echo $! > data/cache/server.pid
  for i in $(seq 1 30); do curl -s -m 1 "${URL}api/health" >/dev/null && break; sleep 0.5; done
fi
open "$URL" 2>/dev/null || xdg-open "$URL" 2>/dev/null
echo "Ready: ${URL}   (stop: kill \$(cat data/cache/server.pid))"
