const express =require("express")
const { CreateTask, GetAllTask, GetSingleTask, UpdateSingleTask, DeleteSingleTask } = require("../controllers/TaskControllers")
const { Login } = require("../controllers/UserController")

const router = express.Router()
router.post("/",CreateTask)
router.post("/",Login)

router.get("/",GetAllTask)
router.get("/id",GetSingleTask)
router.put("/id",UpdateSingleTask)
router.delete("/id",DeleteSingleTask)

module.exports=router