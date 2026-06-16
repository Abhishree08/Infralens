const express = require("express");
const authRoutes=require("./routes/auth.route")
const cookie=require("cookie-parser")
const projectRoutes=require("./routes/project.route")
const AlertRoutes=require("./routes/alert.route")
const notificationRoutes =require("./routes/notification.routes");
const ratingRoutes = require('./routes/rating.routes')
const app=express();
const cors = require("cors");
app.use(express.json());
app.use(cookie());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);



app.use('/api/auth',authRoutes);
app.use('/project',projectRoutes)
app.use('/alert',AlertRoutes)
app.use("/notifications", notificationRoutes);
app.use('/rating',ratingRoutes);

module.exports=app