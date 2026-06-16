const jwt = require("jsonwebtoken")

async function authAdmin(req,res,next){
     const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    
        if(!token){
            return res.status(401).json({
                message:"Please login first"
            })
        }
       
    
    try{
const decoded=jwt.verify(token,process.env.JWT_SECRET)
    
    if(decoded.role!="admin"){
        return res.status(403).json({
            message:"Only admin can create projects "
        })
    }
    req.user=decoded;
    next();
    }catch(err){
         console.log("ERROR =>", err);
             
   return res.status(401).json({message:"Unthorized"})
    }
    
    
}


async function authUser(req, res, next) {

   const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
       return res.status(401).json({ message: "Unauthorized" })
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !== "user") {
            return res.status(403).json({ message: "You don't have access" })
        }

        req.user = decoded;

        next()


    } catch (err) {
        console.log(err);
        return res.status(401).json({ message: "Unauthorized" })
    }

}
module.exports={authAdmin,authUser}