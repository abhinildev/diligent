import {
    addExpense,
    fetchExpenses,
    removeExpense
} from "../Service/expense.service.js";
import { readExpenses } from "../utils/fileStorage.js";

export async function createExpense(req, res) {
    try {
        const expense = await addExpense(req.body);

        res.status(201).json(expense);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}

export async function getAllExpenses(req, res) {
    try {
        const { category } = req.query;

        const expenses = await fetchExpenses(category);

        res.json(expenses);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}
import { calculateSummary } from "../Service/expense.service.js";

export async function getSummary(req, res) {

    try {

        const { category } = req.query;

        const summary = await calculateSummary(category);

        res.json(summary);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

}
export async function deleteExpense(req, res) {

    try {

        const deleted = await removeExpense(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(204).send();

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

}
import { searchExpense } from "../Service/expense.service.js";

export async function searchExpenses(req, res) {

    try {

        const { q } = req.query;

        const expenses = await searchExpense(q);

        res.status(200).json(expenses);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

}