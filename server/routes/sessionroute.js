
const express = require("express");
const router = express.Router();

const {
    addSession,
    viewSessions,
    updateSession,
    deleteSession,
    viewSessionByEmail
} = require("../controllers/sessioncontroller");

const authMiddleware = require("../middleware/authmiddleware");

router.use(authMiddleware);

router.post("/", addSession);

router.get("/", viewSessions);

router.get("/:email", viewSessionByEmail);

router.patch("/:id", updateSession);

router.delete("/:id", deleteSession);

module.exports = router;
