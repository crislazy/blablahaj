import { App } from '@slack/bolt';
import cron from "node-cron";
import "dotenv/config";

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
});

//-------------------
// Variables
//-------------------
const channelId = process.env.CHANNEL_ID ?? "";
const botUserId = process.env.BOT_ID ?? "";
const adminId = process.env.ADMIN_ID ?? "";
const adminName = process.env.ADMIN_NAME ?? "Admin";
const dailyRecapId = process.env.DAILY_USERGROUP_ID ?? "";
const prefix = process.env.PREFIX ?? "myblahaj";

// Validate
const requiredEnv = [
  "SLACK_BOT_TOKEN",
  "SLACK_APP_TOKEN",
  "CHANNEL_ID",
  "BOT_ID",
  "ADMIN_ID",
];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

//-------------------
// Home tab
//-------------------
app.event("app_home_opened", async ({ event, client, logger }) => {
  if (event.tab !== "home") return;

  try {
    await client.views.publish({
      user_id: event.user,
      view: {
        type: "home",
        blocks: [
          {
            type: "header",
            text: {
              type: "plain_text",
              text: `${adminName}'s Blahaj :blahaj:`,
              emoji: true,
            },
          },
          {
            type: "divider",
          },
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: `*I'm ${adminName}'s Blahaj, a bot made for <#${channelId}>*`,
            },
          },
          {
            type: "header",
            text: {
              type: "plain_text",
              text: "Commands",
              emoji: true,
            },
          },
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: [
                `\`/${prefix}-help\` — Help`,
                `\`/${prefix}-ping\` — Check if I'm alive`,
              ].join("\n"),
            },
          },
          {
            type: "context",
            elements: [
              {
                type: "mrkdwn",
                text: `Made with :heart: by <@${adminId}> · <https://github.com/crislazy/blablahaj|Source Code>`
              },
            ],
          },
        ],
      },
    });
  } catch (error) {
    logger.error("Failed to publish Home tab:", error);
  }
});

//-------------------
// Messages
//-------------------

// Welcome Message
app.event("member_joined_channel", async ({ event, client }) => {
  const welcomeMessages = [
    `Hello, <@${event.user}>, and welcome to the amazing channel of <@${adminId}>!`,
    `Well, hello there, <@${event.user}>! :hii:`,
    `Welcome <@${event.user}>!`,
    `<@${event.user}> just joined!`
  ];

  if (event.channel !== channelId) return;
  if (event.user === botUserId) return;

  const msg = await client.chat.postMessage({
    channel: event.channel,
    text: welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)]
  });

  await client.chat.postMessage({
    channel: event.channel,
    thread_ts: msg.ts,
    text: `cc <@${adminId}> :ping:`
  })
});

//-------------------
// Daily Recap
//-------------------

// Recap Message
cron.schedule(
  "00 22 * * *",

  async () => {
    await app.client.chat.postMessage({
      channel: channelId,
      text: "Daily recap time!",
      blocks: [
        {
          type: "section",

          text: {
            type: "mrkdwn",
            text: "Daily recap time!",
          },
        },

        {
          type: "context",

          elements: [
            {
              type: "mrkdwn",
              text: `<@${adminId}> pls don't ignore this :please-big-eyes:`,
            },
          ],
        },
      ],
    });
  },

  {
    timezone: "Europe/Bucharest",
  },
);

// Recap Reply
app.message(async ({ message }) => {
  if (!("text" in message) || !("user" in message)) return;
  if (message.user !== adminId) return;
  if (message.channel !== channelId) return;
  if (!message.text?.includes(`<!subteam^${dailyRecapId}>`)) return;


  try {
    await app.client.chat.postMessage({
      channel: message.channel,
      text:
        `If you want to receive pings for daily recaps, run /se group join ${dailyRecapId}`
    });

  } catch (error) {
    console.error("Failed to send daily recap reply:", error);
  }
});

//-------------------
// Slash Commands
//-------------------
// Ping
app.command(`/${prefix}-ping`, async ({ command, ack, respond }) => {
  await ack();

  await respond({
    text: `Pong, I win!`,
  });
});

// Start Bot
async function main() {
  await app.start();

  console.log(String.raw`

  \.          |\
     \`.___---~~  ~~~--_
     //~~----___  (_o_-~
    '           |/'

   BlaBlahaj Slack Bot
`);
  console.log(`\n\nYour Blahaj is running :3\nPrefix: ${prefix}\nAdmin: ${adminName}(${adminId})\nChannel: ${channelId}`);
}

main().catch(console.error);
