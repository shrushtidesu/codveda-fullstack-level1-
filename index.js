const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());   
app.use(express.json());

let users = [
  { id: 1, name: "Shrushti" },
  { id: 2, name: "Rahul" },
];

app.get("/", (req, res) => {
  res.send("User API is running 🚀");
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  const newUser = { id: Date.now(), name };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name } = req.body;

  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.name = name || user.name;
  res.json(user);
});

app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const exists = users.some((u) => u.id === id);
  if (!exists) return res.status(404).json({ message: "User not found" });

  users = users.filter((u) => u.id !== id);
  res.json({ message: "User deleted" });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
