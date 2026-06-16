const express=require("express");
const {createAlert,getAlerts,getAlertById,deleteAlert}=require('../controllers/alert.controller')

const router = express.Router();
const {authAdmin,authUser} =require('../middlewares/auth.middleware')


router.post('/createAlert',authAdmin,createAlert);
router.get("/",authUser ,getAlerts);
router.get("/:id",authUser, getAlertById);
router.delete("/delete/:id",authAdmin,deleteAlert)

module.exports=router