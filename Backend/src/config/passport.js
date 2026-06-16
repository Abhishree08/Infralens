const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const userModel = require("../models/user.model");

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,         // .env me daalna hai
    clientSecret: process.env.GOOGLE_CLIENT_SECRET, // .env me daalna hai
    callbackURL: "http://localhost:3000/api/auth/google/infralens",
    passReqToCallback: true
  },
  async (req, accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails[0].value;
      let user = await userModel.findOne({ email });

      // 🔥 EXTRA BONUS FIX: Kuch cases me passport state ko req.query me bhejta hai
      let flow = "register";
      let city = "Jaipur";

      if (req.query.state) {
        try {
          const parsedState = JSON.parse(req.query.state);
          flow = parsedState.flow || "register";
          city = parsedState.city || "Jaipur";
        } catch (e) {
          console.error("State parse karne me dikkat aayi", e);
        }
      }

      // 🚨 REAL BATTLE GROUND FIX HERE
      if (!user) {
        // Agar database me user nahi hai aur wo direct LOGIN karne aaya hai -> REJECT KARO!
        if (flow === "login") {
          // done(null, false) bhejte hi passport authentication block kar dega
          return done(null, false, { message: "not-registered" });
        }

        // Agar user REGISTER karne aaya hai aur naya hai, tabhi account banao
        user = await userModel.create({
          username: profile.displayName.replace(/\s+/g, '').toLowerCase() + Math.floor(Math.random() * 1000),
          email: email,
          password: "google-auth-managed-password-secure",
          city: city || "Jaipur", 
          role: "user"
        });
      }

      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }
));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));