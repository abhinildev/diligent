import express from "express"
import expenseRouter from "../src/routes/expenseRoutes.js"
const app=express()

app.use(express.json())
app.use("/expenses",expenseRouter)
export default app