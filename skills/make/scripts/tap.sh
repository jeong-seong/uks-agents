#!/bin/sh
# tap.mjs for a Mac or Linux without Node. Same arguments, same steps, same answer:
#   sh tap.sh index.html - --user-agreed --size 390x844 --now 2026-03-01T08:00:00+09:00 --zone Asia/Seoul <<'JS'      (or --script steps.js)
#   await p.tap('Save');
#   JS
# Without steps it lists what can be pressed. On Windows use tap.ps1.
# --user-agreed: the user has said yes to a separate, empty test browser with the walls between pages switched off.
# --no-sandbox: only after a yes, and only where the browser refuses to start without it (root user).
page= size= now= zone= script= stdin= agreed= root=
while [ $# -gt 0 ]; do
  case $1 in --size) size=$2; shift 2;; --now) now=$2; shift 2;; --zone) zone=$2; shift 2;; --script) script=$2; shift 2;; --user-agreed) agreed=1; shift;; --no-sandbox) root=--no-sandbox; shift;; -) stdin=1; shift;; *) page=$1; shift;; esac
done
stop() { echo "$1" >&2; exit 2; }
native() { if command -v cygpath >/dev/null 2>&1; then cygpath -m "$1"; else printf '%s' "$1"; fi; }
[ -n "$page" ] || stop 'Which page? For example: sh tap.sh index.html --script steps.js'
[ -n "$agreed" ] || stop 'This way starts a separate, empty browser in which the walls between pages are switched off, and opens only the page under test in it. Ask the user whether it may, then add --user-agreed. Without a yes, write that the screen was not checked.'
[ "$(id -u)" != 0 ] || [ -n "$root" ] || stop 'The browser refuses to start for the root user unless its own sandbox is switched off. Ask the user whether this one command may do that, then add --no-sandbox. Without a yes, write that the screen was not checked.'
case $page in http://*|https://*) ;; *) [ -f "$page" ] || stop "No such file: $page"; page=$(native "$(cd "$(dirname "$page")" && pwd)/$(basename "$page")");; esac
browser=$CHROME_PATH
for b in '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge' /Applications/Chromium.app/Contents/MacOS/Chromium google-chrome google-chrome-stable chromium chromium-browser microsoft-edge; do
  [ -n "$browser" ] || browser=$(command -v "$b" 2>/dev/null)
done
[ -n "$browser" ] || stop 'No Chrome or Edge found. Set CHROME_PATH to its program file.'
tmp=${TMPDIR:-/tmp}; tmp=${tmp%/}; dir=$(mktemp -d "$tmp/tap-XXXXXX") || exit 2; mkdir "$dir/out"; pid=
clean() { ( [ -z "$pid" ] || kill -9 "$pid"; i=0; while [ -d "$dir" ] && [ $i -lt 60 ]; do rm -rf "$dir"; i=$((i+1)); [ ! -d "$dir" ] || sleep 1; done ) >/dev/null 2>&1 </dev/null & }
trap clean EXIT; trap 'exit 2' INT TERM
js() { printf "'%s'" "$(printf '%s' "$1" | sed "s/\\\\/\\\\\\\\/g; s/'/\\\\'/g")"; }
port=$(( ($(od -An -N2 -tu2 /dev/urandom) % 20000) + 30000 )); D=$(native "$dir")
{ printf 'window.CONFIG = { port: %s, page: %s, size: %s, now: %s, zone: %s, folder: %s, out: %s, stopped: "tap-stopped.png" };\n' "$port" "$(js "$page")" "$(js "$size")" "$(js "$now")" "$(js "$zone")" "$(js "$(if [ "$D" = "$dir" ]; then printf %s "$D/out"; else cygpath -w "$dir/out"; fi)")" "$(js "file://$([ "$D" = "$dir" ] || printf /)$D/out")"
  echo 'window.onerror = (m) => { window.STEP_ERROR = m; };'; [ -z "$script$stdin" ] || echo 'window.HAS_STEPS = true;'; } > "$dir/config.js"
: > "$dir/steps.js"
if [ -n "$script$stdin" ]; then { echo 'window.STEPS = async (p) => {'; if [ -n "$script" ]; then cat "$script"; else cat; fi; printf '\n};\n'; } > "$dir/steps.js"; fi
cp "$(dirname "$0")/tap-browser.js" "$dir/"
echo '<!doctype html><meta charset="utf-8"><script src="config.js"></script><script src="steps.js"></script><script src="tap-browser.js"></script>' > "$dir/tap.html"
"$browser" --headless=new --mute-audio --remote-debugging-port=$port '--remote-allow-origins=*' --disable-web-security --allow-file-access-from-files --no-first-run --no-default-browser-check --disable-extensions --disable-background-timer-throttling --disable-renderer-backgrounding --disable-backgrounding-occluded-windows $root "--user-data-dir=$D/profile" "$D/tap.html" >/dev/null 2>&1 </dev/null &
pid=$!; i=0
until grep -q '^@code ' "$dir/out/uks-result.txt" 2>/dev/null; do
  i=$((i+1)); [ $i -lt 1100 ] || stop 'The browser gave no answer within 110 seconds.'
  kill -0 $pid 2>/dev/null || { sleep 1; grep -q '^@code ' "$dir/out/uks-result.txt" 2>/dev/null || stop 'The browser ended without an answer.'; }
  [ $i -ne 300 ] || [ -f "$dir/out/uks-alive.txt" ] || stop 'The browser started, but no page opens in it. This is what happens inside a sandbox such as the one Codex uses. Ask the user whether this one command may run outside the sandbox, then run it again. Without a yes, write that the screen was not checked.'
  sleep 0.1
done
code=2
while IFS= read -r line; do
  case $line in
    '@code '*) code=${line#@code };;
    '@move '*) rest=${line#@move }; name=${rest%% *}; to=${rest#* }; [ "$to" != tap-stopped.png ] || to=$tmp/tap-stopped.png; mkdir -p "$(dirname "$to")"; mv -f "$dir/out/$name" "$to"; echo "picture: $to";;
    *) printf '%s\n' "$line";;
  esac
done < "$dir/out/uks-result.txt"
exit "$code"
