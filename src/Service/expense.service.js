import { readExpenses, writeExpenses } from "../utils/fileStorage.js";

export async function addExpense(data){
    const expenses=await readExpenses()
    const expense={
        id:crypto.randomUUID(),
        title:data.title,
        amount:data.amount,
        category:data.category,
        date:data.date
    }
    expenses.push(expense)
    await writeExpenses(expenses)
    return expense
}
export async function fetchExpenses(category) {

    const expenses = await readExpenses();

    if (!category) {
        return expenses;
    }

    return expenses.filter(
        expense => expense.category === category
    );
}
export async function calculateSummary(category) {

    const expenses = await readExpenses();

    let filteredExpenses = expenses;

    if (category) {
        filteredExpenses = expenses.filter(
            expense => expense.category === category
        );
    }

    const total = filteredExpenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    return {
        category: category || "All",
        total
    };
}
export async function removeExpense(id) {

    const expenses = await readExpenses();

    const index = expenses.findIndex(
        expense => expense.id === id
    );

    if (index === -1) {
        return false;
    }

    expenses.splice(index, 1);

    await writeExpenses(expenses);

    return true;

}
export async function searchExpense(query) {

    const expenses = await readExpenses();

    if (!query) {
        return expenses;
    }

    return expenses.filter(expense =>
        expense.title.toLowerCase()
            .includes(query.toLowerCase())
    );

}