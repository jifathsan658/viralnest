require("dotenv").config();

const { Telegraf } = require("telegraf");

const bot = new Telegraf(process.env.BOT_TOKEN);

// Load Commands
require("./commands/start")(bot);
require("./commands/balance")(bot);
require("./commands/refer")(bot);
require("./commands/admin")(bot);
require("./commands/watch")(bot);
bot.launch();

console.log("✅ ViralNest Bot Started");

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
