const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const songRoutes = require("./routes/songRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/songs", songRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/PianoVerse")
.then(() => {
    console.log("MongoDB Connected");
})
.catch(err => console.log(err));

app.listen(5000, () => {
    console.log("Server Running");
});