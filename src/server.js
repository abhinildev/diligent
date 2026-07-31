import express from "express"
import expenseRouter from "../src/routes/expenseRoutes.js"
import app from "./app.js"
const Port=5000

app.listen(Port,()=>{
    console.log("server running on port",Port)
})