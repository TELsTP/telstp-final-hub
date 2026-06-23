const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

// Create admin user (for testing purposes)
router.post("/create-admin", adminController.createAdminUser);

module.exports = router;

