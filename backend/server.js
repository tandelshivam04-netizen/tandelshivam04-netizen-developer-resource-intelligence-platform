
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Import routes
const healthRoutes = require("./routes/healthRoutes");
const weatherRoutes = require("./routes/weatherRoutes");

// Home route
app.get("/", (req, res) => {
    res.send("DRIP Backend is running!");
});

// Use health routes
app.use("/api", healthRoutes);
app.use("/api/weather", weatherRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`DRIP server running on port ${PORT}`);
});
