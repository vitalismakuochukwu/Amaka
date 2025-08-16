const express =require("express")
const { RegisterNewUser } = require("../controllers/UserController")

const router = express.Router()
router.post("/",RegisterNewUser)

// router.get("/",GetAllTask)
// router.get("/id",GetSingleTask)
// router.put("/id",UpdateSingleTask)
// router.delete("/id",DeleteSingleTask)

module.exports=router