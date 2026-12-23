# Blablahaj

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?logo=typescript&logoColor=white)
![Slack Bolt](https://img.shields.io/badge/@slack/bolt-Socket%20Mode-4A154B?logo=slack&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-yes-2496ED?logo=docker&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

A silly little Slack bot I made for my channel using TypeScript.

## What it does

- **Welcome messages** — Says hi with a random message when someone joins the channel and pings the admin in a thread.
- **Daily recap reminder** — Posts a reminder every day at **22:00 (`Europe/Bucharest`)**.
- **Recap reply** — When the admin mentions the daily recap user group in the main channel, the bot tells people how to join it.
- **Slash commands** — Uses your `PREFIX`:
  - `/<PREFIX>-ping` — Replies with `Pong, I win!`
  - *(Note: `/<PREFIX>-help` is shown on the Home tab, not added yet.)*

## What you need

- [Node.js 22+](https://nodejs.org/) (or Docker)
- A Slack workspace where you can make an app

## Slack setup

1. Go to [api.slack.com/apps](https://api.slack.com/apps) and create a new app.
2. **Socket Mode:** Turn it on and make an **App-Level Token** (`xapp-...`) with the `connections:write` scope.
3. **OAuth & Permissions (Bot Token Scopes):**
- `channels:history` — Read messages in public channels the bot is in (needed for `message.channels`)
- `channels:read` — See basic info about public channels (needed for `member_joined_channel`)
- `chat:write` — Send messages
- `commands` — Add slash commands

4. **Event Subscriptions:**
- `app_home_opened` — When someone opens the App Home tab *(no scope needed)*
- `member_joined_channel` — When someone joins a channel *(needs `channels:read`, `groups:read`, or `mpim:read`)*
- `message.channels` — When a message is sent in a public channel *(needs `channels:history`)*

5. **App Home:** Turn on the **Home Tab** under Features → App Home.
6. **Slash Commands:** Add `/<PREFIX>-ping` (like `/cb-ping`). With Socket Mode, you don't need a Request URL.
7. Install the app to your workspace and copy the **Bot User OAuth Token** (`xoxb-...`).

## Env variables

Make a `.env` file in the root folder(or use `.env.example`):

```env
SLACK_APP_TOKEN=xapp-...
SLACK_BOT_TOKEN=xoxb-...
CHANNEL_ID=C0123456789
BOT_ID=U0123456789
ADMIN_ID=U9876543210
ADMIN_NAME=Admin
DAILY_USERGROUP_ID=S0123456789
PREFIX=cb
```

## Run it locally

```bash
npm install
npx tsx src/index.ts
```

## Run it with Docker

```bash
docker build -t blablahaj .
docker run --rm --env-file .env blablahaj
```

## License

[MIT License](LICENSE)
