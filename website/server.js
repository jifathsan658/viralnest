const express = require("express");
const { loadUsers } = require("./database/db");

const app = express();

app.use(express.json());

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

  res.json({
    success: true,
    user
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 API running on port ${PORT}`);
});
