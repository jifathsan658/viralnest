const balance = document.getElementById("balance");

fetch("http://localhost:3000/user/6939766414")
  .then(res => res.json())
  .then(data => {
    if (data.balance !== undefined) {
      balance.textContent = data.balance + " Coins";
    }
  })
  .catch(err => {
    console.log(err);
  });

document.querySelector("button").addEventListener("click", () => {
  alert("🚀 Watch Ads feature is coming soon!");
});
