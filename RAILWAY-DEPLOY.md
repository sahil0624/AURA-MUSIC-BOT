# Deploy to Railway (24/7 hosting)

This guide gets your bot running on Railway so it stays online with your PC off.
You'll do it through GitHub — the cleanest way to deploy and update.

## Step 1 — Put the code on GitHub

1. Create a free account at https://github.com
2. Click the **+** (top right) -> **New repository**.
   - Name it `my-discord-bot`
   - Set it to **Private** (your code stays yours)
   - Do NOT add a README (you already have one)
   - Click **Create repository**
3. Upload your files: on the new repo page click **uploading an existing file**,
   then drag in EVERYTHING inside the `my-discord-bot` folder
   (package.json, index.js, the commands/ and events/ folders, etc.)
   - IMPORTANT: do NOT upload `.env` or `node_modules`. The `.gitignore`
     already excludes them, but if you drag the whole folder, leave those out.
4. Click **Commit changes**.

## Step 2 — Deploy on Railway

1. Go to https://railway.app and sign in with your GitHub account.
2. Click **New Project** -> **Deploy from GitHub repo**.
3. Authorize Railway to see your repos, then pick `my-discord-bot`.
4. Railway starts building automatically. It will fail the first time
   because the tokens aren't set yet — that's expected. Continue to Step 3.

## Step 3 — Add your secrets (environment variables)

1. In your Railway project, click the service, then the **Variables** tab.
2. Add these three variables (the same values from your local .env):

   | Variable        | Value                       |
   |-----------------|-----------------------------|
   | DISCORD_TOKEN   | your bot token              |
   | CLIENT_ID       | your application ID         |
   | GUILD_ID        | your server ID              |

3. Railway redeploys automatically after you save.

## Step 4 — Confirm it's alive

1. Open the **Deployments** tab -> click the latest deployment -> **View Logs**.
2. You want to see:
   ```
   🔄 Registering 4 slash commands...
   ✅ Slash commands registered successfully.
   ✅ Logged in as YourBot#1234
   ```
3. Now close your terminal and shut down your PC if you like —
   the bot stays online. Test `/ping` in your server.

## Updating the bot later

Whenever you change the code:
1. Upload the changed files to GitHub (same repo, **Add file -> Upload files**).
2. Railway automatically rebuilds and redeploys. No terminal needed.

## Notes

- **Free credit:** Railway gives a small monthly free allowance, then it's
  about $5/month for an always-on bot. Watch your usage in the dashboard.
- **FFmpeg is already included** (via nixpacks.toml) so music features can be
  added later without extra setup.
- **Never put your token in the code or in GitHub.** It only ever lives in
  Railway's Variables tab and your local .env (which is gitignored).
