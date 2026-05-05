const express = require("express");
const { 
  getLeads, 
  getLeadById,
  createLead, 
  updateLead, 
  deleteLead 
} = require("../controllers/leadController");
const { authMiddleware } = require("../middleware/auth");

const router = express.Router();

router.get("/", authMiddleware, getLeads);
router.get("/:id", authMiddleware, getLeadById);
router.post("/", authMiddleware, createLead);
router.put("/:id", authMiddleware, updateLead);
router.delete("/:id", authMiddleware, deleteLead);

module.exports = router;