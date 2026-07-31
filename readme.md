# Smart Expense Tracker API

A RESTful API built with **Node.js** and **Express.js** for managing personal expenses. The API supports creating, retrieving, filtering, summarizing, searching, and deleting expenses. Data is persisted in a local JSON file, making it lightweight and easy to run without a database.

## Features

* Add a new expense
* View all expenses
* Filter expenses by category
* Calculate total expenses
* Calculate total expenses by category
* Delete an expense
* Search expenses by title (**Bonus Feature**)
* Input validation middleware
* Automated tests using Jest and Supertest

---

## Tech Stack

* Node.js
* Express.js
* Jest
* Supertest
* File-based JSON storage (`expenses.json`)

---

## Project Structure

```text
smart-expense-tracker/
├── README.md
├── AI_NOTES.md
├── package.json
├── expenses.json
├── src/
│   ├── app.js
│   ├── server.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   └── utils/
└── tests/
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd smart-expense-tracker
```

Install dependencies:

```bash
npm install
```

---

## Running the Server

```bash
npm start
```

The server runs on:

```text
http://localhost:5000
```

For development with automatic reload:

```bash
npm run dev
```

---

## Running Tests

```bash
npm test
```

---

# API Endpoints

## Create Expense

**POST** `/expenses`

Request Body

```json
{
  "title": "Pizza",
  "amount": 500,
  "category": "Food",
  "date": "2026-07-31"
}
```

Response

```json
{
  "id": "generated-id",
  "title": "Pizza",
  "amount": 500,
  "category": "Food",
  "date": "2026-07-31"
}
```

---

## Get All Expenses

**GET**

```http
GET /expenses
```

Returns all stored expenses.

---

## Filter Expenses

**GET**

```http
GET /expenses?category=Food
```

Returns expenses belonging to the specified category.

---

## Expense Summary

**GET**

```http
GET /expenses/summary
```

Returns the total amount spent across all expenses.

Example Response

```json
{
  "category": "All",
  "total": 800
}
```

---

## Category Summary

**GET**

```http
GET /expenses/summary?category=Food
```

Example Response

```json
{
  "category": "Food",
  "total": 500
}
```

---

## Delete Expense

**DELETE**

```http
DELETE /expenses/:id
```

Deletes the expense associated with the provided ID.

Returns:

* `204 No Content` on success
* `404 Not Found` if the expense does not exist

---

## Bonus: Search Expenses

**GET**

```http
GET /expenses/search?q=piz
```

Searches expenses by title using a case-insensitive partial match.

Example Response

```json
[
  {
    "id": "generated-id",
    "title": "Pizza",
    "amount": 500,
    "category": "Food",
    "date": "2026-07-31"
  }
]
```

---

## Validation

The API validates incoming expense data.

Validation rules:

* `title` must be provided.
* `amount` must be a positive number.
* `category` must be provided.
* `date` must be a valid date.

Invalid requests return:

```http
400 Bad Request
```

---

## Testing

The project includes automated tests for:

* Creating an expense
* Retrieving all expenses
* Filtering by category
* Expense summary
* Deleting an expense
* Validation middleware
* Searching expenses

The test suite uses **Jest** and **Supertest**, and resets the JSON storage before each test to ensure test isolation.

---

## Assumptions

* Expenses are uniquely identified using UUIDs.
* Data is stored in `expenses.json`; no external database is required.
* Search is case-insensitive and performs partial title matching.
* The API is intended for local development and demonstration purposes.

---

## Future Improvements

* Database integration (PostgreSQL/MongoDB)
* Authentication and authorization
* Pagination and sorting
* Update (`PUT/PATCH`) endpoint
* Docker deployment
* Rate limiting and request logging
