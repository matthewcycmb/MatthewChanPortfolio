# Token activity

The homepage renders a verified chart below Selected projects. It revalidates the HTML every 15 minutes on demand and checks the public Vercel Blob every 30 seconds while the page is visible. It keeps the current view and ignores invalid or older data. The initial capture in `content/token-activity.json` covers builds without a connection.

On Matthew’s Mac, a per-user LaunchAgent checks [the profile](https://chatgpt.com/u/jchanh) every minute while awake. It uses the local Kimi WebBridge extension and a dedicated **Token activity** tab in signed-in Chrome. Keep that tab open in the background. Closing the tab pauses updates until Chrome restarts. The profile needs its English labels and dark palette. If ChatGPT changes the chart markup or palette, check the reader before updating the allowlist.

Each capture reads the rendered Daily colors and the Weekly and Cumulative bar heights independently. Only the levels, month labels, last chart date and sync time are public. The helper never requests raw token counts, messages, login cookies or access to other tabs. It uploads changes immediately and refreshes the timestamp hourly when unchanged. Changes can take a few minutes to appear because ChatGPT, macOS and the CDN control their own refresh timing.

## Local installation

The helper runs outside the checkout in `~/Library/Application Support/MatthewChanPortfolio`. Edits to the repository take effect on the Mac only after reinstallation. The installer needs Node 24, the signed-in Vercel CLI, and Kimi WebBridge connected to Chrome. It saves the dedicated Blob credential in that folder’s private `.env` file. The portfolio deployment only reads the public JSON.

Run these commands from the repository to install or update the helper and inspect its last exit code.

```sh
sh scripts/install-token-activity.sh
launchctl print "gui/$(id -u)/com.matthewcychan.token-activity" | grep -E 'runs =|last exit code|run interval'
```

An exit code of 0 means the capture succeeded, even if nothing changed. If the profile is signed out, sign in again in Chrome. The helper retries automatically. To stop automatic sync across restarts, unload the job and remove its registration. Then close the dedicated tab.

```sh
job="$HOME/Library/LaunchAgents/com.matthewcychan.token-activity.plist"
launchctl bootout "gui/$(id -u)" "$job"
rm "$job"
```
