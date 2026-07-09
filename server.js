const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/register", (req, res) => {

    const { name, email, phone, age, gender } = req.body;

    console.log("Event Registration");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Age:", age);
    console.log("Gender:", gender);

    res.json({
        message: "Registration Successful!"
    });
});

app.listen(3000, () => {
    console.log("Server running on Port 3000");
});