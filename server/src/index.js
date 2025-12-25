const express = require("express");
const dotenv = require("dotenv").config();
const dbconnect = require("./config/dbConnect")
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
dbconnect();
const app = express();

//middleware

app.use(express.json());
//Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
//Start the server

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
    console.log(`server in running at port ${PORT}`);
})