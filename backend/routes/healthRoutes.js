
const express = require("express");
const router = express.Router();

const { getHealth } = require("../controllers/healthController");

// Health API route
router.get("/health", getHealth);

module.exports = router;
