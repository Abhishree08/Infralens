const userModel=require("../models/user.model")
const jwt = require("jsonwebtoken")
const bcrypt=require("bcryptjs");
const { getAllProjects } = require("./project.controller");

async function registerUser(req,res){

    const {username,email,password, city}=req.body;

    const isUserAlreadyExits = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(isUserAlreadyExits){
        return res.status(409).json({
            message:"user is already exits"
        })
    }

    const hash=await bcrypt.hash(password,10);

    const user=await userModel.create({
        username,
        email,
        password:hash,
         city,
        role:'user'

    })

    const token = jwt.sign({
        id:user._id,
        role:user.role,
         city: user.city,
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message:"user register sucessfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            city:user.city,
            role:user.role,
           token
        }
    })
}

async function loginUser(req,res){
const {username,email,password}=req.body;

const user=await userModel.findOne({
    $or:[
        {username},
        {email}
    ]
})
if(!user){
    return res.status(401).json({
        message:"invalid credentials"
    })
}

const ispasswordValid = await bcrypt.compare(password,user.password)

if(!ispasswordValid){
    return res.status(401).json({
    message:"invalid password"
    })

}

const token = jwt.sign({
    id:user._id,
    
    role:user.role,
     city: user.city,
},process.env.JWT_SECRET)
res.cookie("token", token);
return res.status(200).json({
    message: "Login successful",
    token: token, // 👈 Yeh sabse important hai testing ke liye!
    user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        city: user.city // Frontend ke liye city bhi bhej dete hain
    }
});
}

async function getAllUsers(req, res) {
    try {
        const users = await userModel.find().select("-password");

        return res.status(200).json({
            success: true,
            count: users.length,
            users
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
            
        });
    }
}

// auth.controller.js ke andar isko ekdum crisp kar do:
async function googleAuthSuccess(req, res) {
    try {
        // Safe check: Agar galti se bina user ke yahan tak aaya toh wapas bhejo
        if (!req.user) {
            return res.redirect("http://localhost:5173/login?error=not_registered");
        }

        // Registered user ke liye JWT Token banao
        const token = jwt.sign({
            id: req.user._id,
            role: req.user.role,
            city: req.user.city,
        }, process.env.JWT_SECRET, { expiresIn: '30d' });

        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // Prod me true kar dena
            sameSite: 'lax',
            maxAge: 30 * 24 * 60 * 60 * 1000 // 30 Days Lock
        });

        // Seedhe project page / dashboard par entry!
        return res.redirect("http://localhost:5173/dashboard"); 
    } catch (err) {
        return res.redirect("http://localhost:5173/login?error=server_error");
    }
}



async function logoutUser(req, res) {
    res.clearCookie("token")
    res.status(200).json({ message: "User logged out successfully" })
}

// Module exports me isko bhi jod dena:
module.exports = { registerUser, loginUser, getAllUsers, logoutUser, googleAuthSuccess };

