require("dotenv").config();

const { Telegraf } = require("telegraf");
const { loadUsers, saveUsers } = require("./database/db");

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  const id = String(ctx.from.id);

  let users = loadUsers();

  if (!users[id]) {
    users[id] = {
      id: ctx.from.id,
      name: ctx.from.first_name || "",
      username: ctx.from.username || "",
      balance: 0,
      joined: new Date().toISOString()
    };

    saveUsers(users);

    ctx.reply(
      "🎉 Welcome to ViralNest!\n\n✅ Your account has been created.\n💰 Balance: 0 Coins"
    );
  } else {
    ctx.reply(
      `👋 Welcome back ${users[id].name}!\n\n💰 Balance: ${users[id].balance} Coins`
    );
  }
});

bot.command("balance", (ctx) => {
  const id = String(ctx.from.id);

  const users = loadUsers();

  if (!users[id]) {
    return ctx.reply("❌ Account not found. Use /start first.");
  }

  ctx.reply(
    `👤 Name: ${users[id].name}
🆔 ID: ${users[id].id}
💰 Balance: ${users[id].balance} Coins`
  );
});

bot.launch();

console.log("✅ ViralNest Bot Started");

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
