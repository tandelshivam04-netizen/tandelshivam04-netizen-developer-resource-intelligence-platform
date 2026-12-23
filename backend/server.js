
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Home route

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "DRIP API is working!"
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`DRIP server running on port ${PORT}`);
});
