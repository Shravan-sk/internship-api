const express = require('express');
const router = express.Router();
const User = require('../models/User');

// In-memory example user list
const users = [
  new User(1, 'Alice', 'alice@example.com'),
  new User(2, 'Bob', 'bob@example.com'),
];

router.get('/', (req, res) => {
  res.json(users);
});app.post("/users", (req, res) => {

    const { name, email, age } = req.body;

    if (!name || !email || !age) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (!email.includes("@")) {
        return res.status(400).json({
            message: "Invalid email"
        });
    }

    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        age
    };

    users.push(newUser);

    res.status(201).json(newUser);
});

router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id, 10));
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(user);
});

module.exports = router;
