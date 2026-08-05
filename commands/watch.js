const { loadUsers, saveUsers } = require("../database/db");

module.exports = (bot) => {
  bot.command("watch", (ctx) => {
    const id = String(ctx.from.id);
    const users = loadUsers();

    if (!users[id]) {
      return ctx.reply("❌ Account not found. Use /start first.");
    }

    users[id].balance += 10;
    saveUsers(users);

    ctx.reply(
`🎉 Ad reward received!

💰 +10 Coins added.

Current Balance: ${users[id].balance} Coins`
    );
  });
};
