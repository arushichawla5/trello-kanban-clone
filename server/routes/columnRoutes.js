const express = require("express");
const router = express.Router();
const controller = require("../controllers/columnController");

router.post("/", controller.createColumn);
router.put("/:id", controller.updateColumn);
router.delete("/:id", controller.deleteColumn);

module.exports = router;