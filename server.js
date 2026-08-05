const express = require("express");
const { loadUsers } = require("./database/db");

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

app.listen(3000, () => {
  console.log("🚀 API running on port 3000");
});
