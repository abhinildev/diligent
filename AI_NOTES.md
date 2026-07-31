# AI_NOTES.md

## AI Tools Used

* ChatGPT (OpenAI)

---

## 1. Which parts were AI-generated vs. written by me?

### AI-assisted

AI was used as a development assistant to:


* Explain how to implement file-based JSON storage using Node.js `fs/promises`.
* Provide example implementations for REST endpoints.
* Suggest validation middleware structure.
* Generate example Jest and Supertest test cases.
* Help draft the README and this document.

### Written and implemented by me

* Project setup and dependency installation.
* Application structure and file organization.
* All endpoint integration and routing.
* Business logic for expense creation, filtering, summaries, searching, and deletion.
* JSON file persistence implementation.
* Validation middleware integration.
* Test setup and debugging.
* Manual testing of every endpoint.
* Repository organization and final project submission.

---

## 2. What did I validate, test, or change?

I did not copy AI-generated code directly without verification. I reviewed, modified, and tested each part before including it in the project.

Examples include:

* Refactored the generated code to match my preferred project structure.
* Fixed import/export issues while using ES Modules.
* Corrected route ordering and endpoint organization.
* Modified file path handling for JSON storage.
* Added proper HTTP status codes and error responses.
* Wrote and executed automated tests using Jest and Supertest.
* Reset the JSON storage before each test to ensure test isolation.
* Performed manual endpoint testing using an API client to verify all responses.

---

## 3. AI suggestions I chose not to use

I intentionally did not use several AI suggestions because they were outside the scope of the assignment:

* Did not use a database (PostgreSQL, MongoDB, SQLite, etc.) because the assignment specifically allowed file-based storage.
* Did not implement authentication or authorization.
* Did not add Docker support because I chose **Search Expenses** as the single optional bonus feature.
* Did not add Swagger/OpenAPI documentation for the same reason.
* Avoided introducing unnecessary libraries when the required functionality could be implemented using built-in Node.js APIs.

---

## Summary

AI was used as a coding assistant to explain concepts, suggest implementation approaches, and review code. The final application was assembled, integrated, debugged, tested, and verified by me before submission.
