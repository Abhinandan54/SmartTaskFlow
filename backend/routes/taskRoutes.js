const express = require("express");
const router = express.Router();
const { createTask, getTasks, aiSuggest } = require("../controllers/taskController");
router.post("/", createTask);
router.get("/:id", getTasks);
router.get("/ai/:id", aiSuggest);
module.exports = router;
