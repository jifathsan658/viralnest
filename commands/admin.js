const { loadUsers } = require("../database/db");

module.exports = (bot) => {
  const ADMIN_ID = 6939766414; // তোমার Telegram ID

  bot.command("admin", (ctx) => {
    const id = ctx.from.id;

    if (id !== ADMIN_ID) {
      return ctx.reply("❌ You are not authorized.");
    }

    const users = loadUsers();
    const totalUsers = Object.keys(users).length;

    let totalCoins = 0;

    Object.values(users).forEach(user => {
      totalCoins += user.balance || 0;
    });

    ctx.reply(
`👑 ViralNest Admin Panel

👥 Total Users: ${totalUsers}
💰 Total Coins: ${totalCoins}

✅ Bot Status: Online`
    );
  });
};
