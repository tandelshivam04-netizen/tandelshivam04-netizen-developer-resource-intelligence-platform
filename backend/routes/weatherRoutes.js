
const express = require("express");
const router = express.Router();

const { getWeatherResources } = require("../controllers/weatherController");

// Get all weather resources
router.get("/", getWeatherResources);

module.exports = router;
