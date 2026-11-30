const express = require("express");
const mysql = require("mysql2/promise");

const app = express();

app.use(express.json());

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "root",
    database: "ecommerce"
});

app.post("/users", async (req, res) => {

    const { name, email } = req.body;

    const [result] = await db.execute(
        "INSERT INTO users (name, email) VALUES (?, ?)",
        [name, email]
    );

    res.json({
        message: "User created",
        id: result.insertId
    });
});

app.listen(5000, () => {
    console.log("Server running on 5000");
});