const express = require("express");
const cors = require("cors");

require("dotenv").config();
//importing the connectDB function from db.js
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

//calling the connectDB function to connect to the database
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
    res.send("server is running!!!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})