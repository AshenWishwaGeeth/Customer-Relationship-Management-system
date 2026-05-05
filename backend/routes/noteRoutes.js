const express = require("express");
const { addNote, getNotes } = require("../controllers/noteController");
const { authMiddleware } = require("../middleware/auth");

const router = express.Router();

router.post("/", authMiddleware, addNote);
router.get("/:id", authMiddleware, getNotes);

module.exports = router;