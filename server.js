
const express = require("express");
const app = express();

app.use(express.json());

const users = [];

app.post("/users", (req, res) => {

    const { name, email, age } = req.body;

    if (!name || !email || !age) {
        return res.status(400).json({
            message: "All fields are required"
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

app.get("/users", (req, res) => {
    res.json(users);
});
app.put("/users/:id", (req, res) => {

    const user = users.find(u => u.id === req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.age = req.body.age || user.age;

    res.json(user);
});

app.get("/", (req, res) => {
    res.send("API is running...");
});
app.get("/users/:id", (req, res) => {

    const user = users.find(u => u.id === req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
});




const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});