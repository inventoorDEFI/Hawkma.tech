#!/bin/bash
# Double-click to run the Hawkmatech prototype offline.
cd "$(dirname "$0")"
PORT=8123
echo "Serving Hawkmatech prototype at http://localhost:$PORT"
echo "Leave this window open during the demo. Close it to stop."
( sleep 1; open "http://localhost:$PORT/index.html" ) &
python3 -m http.server $PORT
