require("dotenv").config() ;
const express = require("express") ;
const app = express() ;
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth_routes")

app.use(express.json()) ;
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((error) => console.error('MongoDB connection error:', error));

app.use("/api/auth", authRoutes) ;

app.listen(process.env.PORT,(e)=>{
    console.log("connected on port ",process.env.PORT);
})