import fs from "fs/promises"
import path from "path"
import { fileURLToPath } from "url"

const __filename=fileURLToPath(import.meta.url)
const __dirname=path.dirname(__filename)

const FILE_PATH=path.join(__dirname,"../../expenses.json")

export async function readExpenses() {
    const data = await fs.readFile(FILE_PATH, "utf8");
    return JSON.parse(data);
}

export async function writeExpenses(expenses) {
    await fs.writeFile(
        FILE_PATH,
        JSON.stringify(expenses, null, 2)
    );
}