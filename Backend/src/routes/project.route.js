const express=require("express");
const multer=require("multer")

const upload = multer({
    Storage:multer.memoryStorage()
})

const {createProject,updateProject,deleteProject,getAllProjects,getProjectById,getAllProjectsByCity} = require('../controllers/project.controller')
const {authAdmin,authUser} =require('../middlewares/auth.middleware')

const router = express.Router();

router.post("/upload",authAdmin,upload.single("image"),createProject)

router.patch("/update/:id",authAdmin,upload.single("image"),updateProject)

router.delete("/delete/:id",authAdmin,upload.single("image"), deleteProject);

router.get("/getAll",authUser, getAllProjects);

router.get("/:id",authUser,getProjectById);

router.get("/",authUser, getAllProjectsByCity);
module.exports=router