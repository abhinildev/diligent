import  request  from "supertest";
import app from "../src/app.js";
import fs from "fs/promises";
import path from "path";
const FILE_PATH = path.resolve("expenses.json");

beforeEach(async () => {
    await fs.writeFile(FILE_PATH, "[]");
});
describe("Expense API",()=>{
    test("GET /expenses should return 200",async()=>{
        const res=await request(app)
                    .get("/expenses");
        expect(res.statusCode).toBe(200);
    })
    test("POST /expenses creates an expense", async () => {
    const res = await request(app)
        .post("/expenses")
        .send({
            title: "Pizza",
            amount: 450,
            category: "Food",
            date: "2026-07-31"
        });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Pizza");
    expect(res.body).toHaveProperty("id");
});
test("POST /expenses rejects invalid data", async () => {
    const res = await request(app)
        .post("/expenses")
        .send({
            amount: -100
        });

    expect(res.statusCode).toBe(400);
});
test("DELETE /expenses/:id deletes an expense", async () => {
    const created = await request(app)
        .post("/expenses")
        .send({
            title: "Book",
            amount: 500,
            category: "Education",
            date: "2026-07-31"
        });

    const res = await request(app)
        .delete(`/expenses/${created.body.id}`);

    expect(res.statusCode).toBe(204);
});
test("GET /expenses/search searches by title", async () => {

    await request(app)
        .post("/expenses")
        .send({
            title: "Pizza",
            amount: 500,
            category: "Food",
            date: "2026-07-31"
        });

    await request(app)
        .post("/expenses")
        .send({
            title: "Movie Ticket",
            amount: 300,
            category: "Entertainment",
            date: "2026-07-31"
        });

    const res = await request(app)
        .get("/expenses/search?q=piz");

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].title).toBe("Pizza");

});
test("GET /expenses/summary returns total expenses", async () => {
    await request(app).post("/expenses").send({
        title: "Pizza",
        amount: 500,
        category: "Food",
        date: "2026-07-31"
    });

    await request(app).post("/expenses").send({
        title: "Book",
        amount: 300,
        category: "Education",
        date: "2026-07-31"
    });

    const res = await request(app)
        .get("/expenses/summary");

    expect(res.statusCode).toBe(200);
    expect(res.body.total).toBe(800);
});
test("GET /expenses filters by category", async () => {
    await request(app).post("/expenses").send({
        title: "Pizza",
        amount: 500,
        category: "Food",
        date: "2026-07-31"
    });

    await request(app).post("/expenses").send({
        title: "Bus",
        amount: 100,
        category: "Travel",
        date: "2026-07-31"
    });

    const res = await request(app)
        .get("/expenses?category=Food");

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].category).toBe("Food");
});
})