const express = require("express");
const router = express.Router();

const {
  createSubtask,
  toggleSubtask,
  deleteSubtask
} = require("../controllers/subtaskController");

// ➕ create subtask
router.post("/", createSubtask);

// 🔁 toggle done/undone
router.patch("/:id/toggle", toggleSubtask);

// ❌ delete subtask
router.delete("/:id", deleteSubtask);

module.exports = router;