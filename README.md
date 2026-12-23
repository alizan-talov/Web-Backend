# Web-Backend #Assignment 2: Personal Portfolio Management System (Express.js)

## Student Information
- **Name:** Alizan Talov
- **Group:** SE-2508

## Objective
The goal of this assignment is to build a backend REST API using Node.js and Express.js for managing personal portfolio profiles and skills. The project focuses on the MVC architecture, modular routing, custom middleware, and centralized error handling. No frontend is required; all endpoints are tested with Postman.

## Project Structure
```text
portfolio-api/
├── controllers/
│   └── profileController.js
├── middleware/
│   ├── logger.js
│   └── validateProfile.js
├── models/
│   └── profileModel.js
├── postman/
│   └── Portfolio API.postman_collection.json
├── routes/
│   └── profileRoutes.js
├── screenshots/
├── app.js
├── .gitignore
├── package.json
└── README.md
```

## Setup and Run Steps
1. Clone the repository:
   ```bash
   git clone [https://github.com/alizan-talov/Web-Backend.git](https://github.com/alizan-talov/Web-Backend.git)
   cd portfolio-api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node app.js
   ```
   The server runs on `http://localhost:3000`.

## Implementation Steps

### Step 1: Project Initialization and Dependencies
Initialized the Node.js project with `npm init -y`, installed Express with `npm install express`, and created the MVC folder structure (`models`, `controllers`, `routes`, `middleware`).

![Step 1 - Project Initialization](screenshots/01-init-and-structure.png)

### Step 2: MVC Architecture and Modular Routing
Separated the code into distinct layers:
- **Model (`models/profileModel.js`):** stores portfolio profiles in memory and provides CRUD helper functions.
- **Controller (`controllers/profileController.js`):** handles incoming requests, validates IDs, calls model methods, and returns JSON responses.
- **Routes (`routes/profileRoutes.js`):** defines all `/api/profiles` endpoints using `express.Router()`.
- **Entry Point (`app.js`):** configures `express.json()`, middleware, routes, and error handling without putting business logic inside it.

![Step 2 - MVC and Routing](screenshots/02-mvc-code.png)

### Step 3: Middleware and Error Handling
Added a custom request logger middleware (`middleware/logger.js`) and a validation middleware (`middleware/validateProfile.js`) that checks required fields before creating or updating a profile. Invalid requests return `400 Bad Request`, missing profiles and unknown routes return `404 Not Found`, and unexpected errors are caught by centralized error-handling middleware in `app.js` and return `500 Internal Server Error` in JSON format.

![Step 3 - Middleware and Error Handling](screenshots/03-middleware.png)

## API Endpoints Documentation
Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Middleware | Success Status | Error Statuses |
| :--- | :--- | :--- | :--- | :--- | :--- |
| GET | `/api/profiles` | Retrieve all profiles | `requestLogger` | `200` | `500` |
| GET | `/api/profiles/:id` | Retrieve a specific profile by ID | `requestLogger` | `200` | `400`, `404`, `500` |
| POST | `/api/profiles` | Create a new profile | `requestLogger`, `validateProfile` | `201` | `400`, `500` |
| PUT | `/api/profiles/:id` | Update an existing profile | `requestLogger`, `validateProfile` | `200` | `400`, `404`, `500` |
| DELETE | `/api/profiles/:id` | Delete a profile | `requestLogger` | `200` | `400`, `404`, `500` |

### Profile JSON Format
```json
{
  "name": "Dias K.",
  "email": "dias@example.com",
  "professionalTitle": "Full-Stack Developer",
  "biography": "Building web applications with Node.js and Express.",
  "skills": ["JavaScript", "Express.js"]
}
```

## Postman Testing Results

### Test 1: GET /api/profiles (200 OK)
Sent a `GET` request to retrieve all profiles and received status `200 OK` with a JSON array of profiles.

![Test 1 - GET all profiles](screenshots/04-get-all.png)

### Test 2: POST /api/profiles - Valid Payload (201 Created)
Sent a `POST` request with valid JSON data and received status `201 Created` with the newly created profile and generated `id`.

![Test 2 - POST valid](screenshots/05-post-valid.png)

### Test 3: POST /api/profiles - Invalid Payload (400 Bad Request)
Sent a `POST` request with missing/empty required fields and received status `400 Bad Request` with clear validation error details in JSON.

![Test 3 - POST invalid](screenshots/06-post-invalid.png)

### Test 4: GET /api/profiles/:id - Existing & Missing (200 / 404)
Tested a valid ID (`200 OK`) and a non-existent ID (`404 Not Found` with `Profile not found`).

![Test 4.1 - GET by ID (valid)](screenshots/07-get-by-id-valid.png)
![Test 4.2 - GET by ID (invalid)](screenshots/07-get-by-id-invalid.png)


### Test 5: PUT /api/profiles/:id (200 OK)
Updated an existing profile with valid JSON data and received status `200 OK` with the updated fields.

![Test 5 - PUT update](screenshots/08-put-update.png)

### Test 6: DELETE /api/profiles/:id (200 OK)
Deleted an existing profile and received status `200 OK` with a confirmation message.

![Test 6 - DELETE profile](screenshots/09-delete-profile.png)

### Test 7: Unknown Route (404 Not Found)
Sent a `GET` request to an unknown endpoint (`/api/unknown`) and received status `404 Not Found` with a structured JSON error response.

![Test 7 - Unknown route](screenshots/10-unknown-route.png)

## Summary and Reflection
During this assignment, I learned how to structure an Express.js backend using the MVC pattern and modular routing with `express.Router()`. Separating data management, controllers, middleware, and routing made the code cleaner and easier to maintain. Testing both valid and invalid requests in Postman helped verify that validation rules, HTTP status codes (`200`, `201`, `400`, `404`, `500`), and centralized JSON error handling work correctly.