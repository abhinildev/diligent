import express from "express"
import { createExpense, deleteExpense, getAllExpenses, getSummary,searchExpenses } from "../controller/expense.controller.js"
import validateExpense from "../middleware/validateExpense.js"

const router=express.Router()
router.post('/',validateExpense,createExpense)
router.get('/',getAllExpenses)
router.get("/summary", getSummary);
router.delete("/:id",deleteExpense)
router.get("/search",searchExpenses)
export default router