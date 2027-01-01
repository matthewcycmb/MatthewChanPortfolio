#!/bin/sh
# Run from the repository on the Mac that owns the signed-in Chrome profile.
set -eu
umask 077
label=com.matthewcychan.token-activity
home="$HOME/Library/Application Support/MatthewChanPortfolio"
plist="$HOME/Library/LaunchAgents/$label.plist"
domain="gui/$(id -u)"
node="$(command -v node)"
vercel="$(command -v vercel)"

mkdir -p "$home/scripts" "$home/lib" "$HOME/Library/LaunchAgents"
chmod 700 "$home"
install -m 600 scripts/sync-token-activity.mjs "$home/scripts"
install -m 600 lib/token-activity.ts "$home/lib"
cd "$home/scripts"

# Keep only the dedicated store's credential, outside the repository and launchd plist.
vercel env run --project matthew --scope matthewcycmbs-projects --environment development -- "$node" -e '
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token?.startsWith("vercel_blob_rw_hL5sKeFudg7bLvZ4_")) process.exit(1);
  require("node:fs").writeFileSync("../.env", "BLOB_READ_WRITE_TOKEN=" + token + "\n", {mode: 0o600});
'

cd "$home"
if launchctl print "$domain/$label" >/dev/null 2>&1; then
  launchctl bootout "$domain/$label"
fi
"$node" --input-type=module - "$label" "$plist" "$vercel" <<'NODE'
import { execFileSync } from 'node:child_process';
import { dirname } from 'node:path';
const [label, plist, vercel] = process.argv.slice(2);
const job = {
  Label: label, WorkingDirectory: process.cwd(), RunAtLoad: true, StartInterval: 60,
  ProcessType: 'Background',
  ProgramArguments: [process.execPath, '--experimental-strip-types', '--env-file=.env',
    'scripts/sync-token-activity.mjs', '--publish'],
  EnvironmentVariables: { PATH: [dirname(process.execPath), dirname(vercel), '/usr/bin', '/bin'].join(':') },
};
execFileSync('/usr/bin/plutil', ['-convert', 'xml1', '-o', plist, '-'], { input: JSON.stringify(job) });
NODE
launchctl bootstrap "$domain" "$plist"
