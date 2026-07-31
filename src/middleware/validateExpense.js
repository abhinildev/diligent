export default function validateExpense(req, res, next) {
    const { title, amount, category, date } = req.body;

    if (!title || typeof title !== "string") {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    if (typeof amount !== "number" || amount <= 0) {
        return res.status(400).json({
            message: "Amount must be a positive number"
        });
    }

    if (!category || typeof category !== "string") {
        return res.status(400).json({
            message: "Category is required"
        });
    }

    
    if (!date || isNaN(Date.parse(date))) {
        return res.status(400).json({
            message: "Invalid date"
        });
    }

    next();
}