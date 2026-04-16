const express = require("express");
const router = express.Router();
const controller = require("../controllers/taskController");

router.post("/", controller.createTask);
router.put("/:id/move", controller.moveTask);
router.delete("/:id", controller.deleteTask);

module.exports = router;