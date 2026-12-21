const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/sessioncontroller");

const authMiddleware = require("../middleware/authmiddleware");


// Registration
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

module.exports = router;