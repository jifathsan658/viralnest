const { loadUsers } = require("../database/db");

module.exports = (bot) => {
  bot.command("refer", (ctx) => {
    const id = String(ctx.from.id);
    const users = loadUsers();

    if (!users[id]) {
      return ctx.reply("❌ Account not found. Use /start first.");
    }

    const botUsername = "viralnest_hub_bot";

    ctx.reply(
`🎁 Your Referral Link

https://t.me/${botUsername}?start=${id}

👥 Total Referrals: ${users[id].referrals}
🎁 Reward: 50 Coins`
    );
  });
};
