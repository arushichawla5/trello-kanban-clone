const express = require("express");
const router = express.Router();
const controller = require("../controllers/boardController");

router.post("/", controller.createBoard);
router.get("/", controller.getAllBoard);
router.get("/:id", controller.getBoard);
router.delete("/:id", controller.deleteBoard);

module.exports = router;    