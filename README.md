# My Discord Bot

A high-quality, modular Discord bot built with discord.js v14, ready to deploy on Railway
so it runs 24/7 without your PC.

## Commands

| Command       | Description                                  |
|---------------|----------------------------------------------|
| /ping         | Check the bot's latency                      |
| /serverinfo   | Show information about the server            |
| /userinfo     | Show information about a user                |
| /clear        | Bulk-delete messages (needs Manage Messages) |

## Run locally (optional)

1. Install Node.js 18+ from https://nodejs.org
2. Copy `.env.example` to `.env` and fill in your token, client ID, and guild ID.
3. Run:
   ```bash
   npm install
   npm run deploy
   npm start
   ```

## Deploy to Railway (24/7 hosting)

See RAILWAY-DEPLOY.md for the full step-by-step guide.
