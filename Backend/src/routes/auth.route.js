const express = require("express");
const router= express.Router();
const {registerUser, loginUser, getAllUsers,logoutUser,googleAuthSuccess} = require('../controllers/auth.controller')
const passport = require("passport");

require("../config/passport"); 



router.post('/register',registerUser)

router.post('/login',loginUser)

router.get('/getalluser',getAllUsers)

router.post('/logout', logoutUser)

// 🌐 GOOGLE OAUTH ROUTES - FINAL FIX

// 1. Frontend ispar hit karega (Login ya Register button se)
router.get('/google', (req, res, next) => {
    const state = JSON.stringify({
        flow: req.query.flow || 'register',
        city: req.query.city || ''
    });
    
    passport.authenticate('google', { 
        scope: ['profile', 'email'],
        state: state 
    })(req, res, next);
});

// 2. 🔥 Google ispar return karega - CUSTOM CALLBACK FORCED REDIRECT
router.get('/google/infralens', (req, res, next) => {
    passport.authenticate('google', { session: false }, (err, user, info) => {
        if (err) {
            return res.redirect("http://localhost:5173/login?error=server_error");
        }
        
        // 🚨 AGAR USER DATABASE ME NAHI MILA (Yaani login nahi ho paya)
        if (!user) {
            // Frontend login page par dhasu error ke sath wapas fenko!
            return res.redirect("http://localhost:5173/login?error=not_registered");
        }

        // Agar user sahi salaamat mil gaya, toh use req.user me dalkar next controller par bhej do
        req.user = user;
        next();
    })(req, res, next);
}, googleAuthSuccess); // 👈 Tumhara controller ab tabhi chalega jab user valid hoga

module.exports = router;