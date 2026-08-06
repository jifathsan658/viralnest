const express = require("express");
const { loadUsers, saveUsers } = require("./database/db");

const app = express();

app.get("/", (req, res) => {
  res.send("✅ ViralNest API Running");
});

app.get("/user/:id", (req, res) => {
  const users = loadUsers();
  const user = users[req.params.id];

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  res.json(user);
});
app.get("/watch/:id", (req, res) => {
  const users = loadUsers();
  const id = req.params.id;

  if (!users[id]) {
    return res.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  users[id].balance += 10;
  saveUsers(users);

  res.json({
    success: true,
    reward: 10,
    balance: users[id].balance
  });
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 API running on port ${PORT}`);
});
