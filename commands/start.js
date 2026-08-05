const { loadUsers, saveUsers } = require("../database/db");

module.exports = (bot) => {
  bot.start((ctx) => {
    const id = String(ctx.from.id);
    const referrerId = ctx.startPayload;

    let users = loadUsers();

    if (!users[id]) {
      users[id] = {
        id: ctx.from.id,
        name: ctx.from.first_name || "",
        username: ctx.from.username || "",
        balance: 0,
        referrals: 0,
        referredBy: null,
        joined: new Date().toISOString()
      };

      // Referral Reward
      if (
        referrerId &&
        referrerId !== id &&
        users[referrerId] &&
        !users[id].referredBy
      ) {
        users[id].referredBy = referrerId;
        users[referrerId].balance += 50;
        users[referrerId].referrals += 1;
      }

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
};
