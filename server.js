const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Simple AI Recipe Generator
app.post("/mix", (req, res) => {
  const { ingredients } = req.body;

  if (!ingredients) {
    return res.status(400).json({ error: "Please enter ingredients!" });
  }

  const items = ingredients.split(",").map((item) => item.trim());
  const steps = [];

  steps.push(`Take ${items.join(", ")} and prepare them (wash, chop, slice).`);
  items.forEach((item) => {
    steps.push(`Cook the ${item} until it becomes flavorful.`);
  });
  steps.push("Mix everything together gently in a pan.");
  steps.push("Add spices and seasonings of your choice.");
  steps.push("Serve hot and enjoy your delicious dish!");

  res.json({
    ingredients: items.join(", "),
    steps: steps,
  });
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
