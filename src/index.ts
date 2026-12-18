import { App } from "@slack/bolt";
import { config } from "dotenv";

// load .env
config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  appToken: process.env.SLACK_APP_TOKEN!,
  socketMode: true,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
  app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(`Hello, ~Clancy~ <@${event.user}>.`);
    }
  });

  app.message(/^(clancy).*/i, async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(`You are in violation. Clancy is dead.`);
    }
  });

  app.message(/^(east|keons|trench).*/i, async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(
        `You are in violation. You cannot escape the city with no walls.`,
      );
    }
  });

  app.command("/wotk-top", async ({ ack, say }) => {
    ack();
    say("East is up.");
  });

  await app.start(process.env.port || 3000);

  app.logger.info("Bot is running. Good work. -DMAORG");
})();
