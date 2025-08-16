const express = require("express")
const connectDB = require("./config/db")
// import express from "express"
const dotenv = require("dotenv").config()
const colors = require("colors")
var cors = require('cors')
const bodyParser = require('body-parser')
const taskRoutes = require("./routes/TaskRoutes")
const userRoutes = require("./routes/UserRouter")
// / import dotenv from "dotenv.config"\
connectDB();

const app =express()
app.use(bodyParser.json());
app.use(cors());

// app.use("/api/Task",taskRoutes) 
app.use("/api/Task", taskRoutes);
app.use("/api/User", userRoutes);

const Port = process.env.Port;
// const PORT= process.env.PORT;

app.listen(Port,
    ()=>console.log(`Server running on port ${Port}`)

);