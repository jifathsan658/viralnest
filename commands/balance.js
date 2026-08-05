const { loadUsers } = require("../database/db");

module.exports = (bot) => {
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
};
