const express = require("express");

const router = express.Router();

const { analyzePage } = require("../controllers/analyzeController");

router.post("/", analyzePage);

module.exports = router;