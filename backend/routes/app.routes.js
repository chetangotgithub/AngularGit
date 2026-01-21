const express = require("express")
const {getTask, createTasks} = require("../controller/test.controller")
const authMiddleware = require("../middleware/auth.middleware")

const router = express.Router()

router.get("/tasks",authMiddleware,getTask)
router.post("/tasks",authMiddleware,createTasks)

module.exports = router;