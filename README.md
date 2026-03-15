# Todo API

A production-ready RESTful API for managing todos, built with Express.js and MongoDB.

## Features

- Full CRUD operations for todos
- Input validation with express-validator
- Global error handling middleware
- Pagination, filtering, and sorting
- Security headers with Helmet
- CORS support
- Request logging with Morgan
- Graceful shutdown handling
- Environment-based configuration

## Tech Stack

- **Runtime:** Node.js (>=18)
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Validation:** express-validator
- **Security:** Helmet, CORS

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18.0.0
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/sabarim6369/Devin_Testing.git
cd Devin_Testing
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and set your MongoDB connection string:

```
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/todo-app
CORS_ORIGIN=*
```

### 4. Start the server

**Development (with auto-reload):**

```bash
npm run dev
```

**Production:**

```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## API Endpoints

### Health Check

| Method | Endpoint       | Description          |
|--------|---------------|----------------------|
| GET    | `/api/health` | Server health status |

### Todos

| Method | Endpoint          | Description       |
|--------|------------------|-------------------|
| GET    | `/api/todos`     | List all todos    |
| GET    | `/api/todos/:id` | Get a single todo |
| POST   | `/api/todos`     | Create a new todo |
| PUT    | `/api/todos/:id` | Update a todo     |
| DELETE | `/api/todos/:id` | Delete a todo     |

### Query Parameters (GET /api/todos)

| Parameter   | Type    | Default       | Description                              |
|------------|---------|---------------|------------------------------------------|
| `page`     | integer | 1             | Page number                              |
| `limit`    | integer | 10            | Items per page (max 100)                 |
| `completed`| string  | -             | Filter by completion (`true` or `false`) |
| `priority` | string  | -             | Filter by priority (`low`, `medium`, `high`) |
| `sort`     | string  | `-createdAt`  | Sort field (prefix `-` for descending)   |

### Request Body (POST /api/todos)

```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "priority": "high",
  "dueDate": "2025-12-31T23:59:59.000Z"
}
```

| Field         | Type    | Required | Description                         |
|--------------|---------|----------|-------------------------------------|
| `title`      | string  | Yes      | Todo title (max 200 chars)          |
| `description`| string  | No       | Todo description (max 1000 chars)   |
| `priority`   | string  | No       | `low`, `medium`, or `high` (default: `medium`) |
| `dueDate`    | string  | No       | ISO 8601 date string                |

### Request Body (PUT /api/todos/:id)

All fields are optional. Only provided fields will be updated.

```json
{
  "title": "Buy groceries (updated)",
  "completed": true,
  "priority": "low"
}
```

### Response Format

**Success:**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Success",
  "data": {
    "todo": { ... }
  }
}
```

**Error:**

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "title",
      "message": "Title is required"
    }
  ]
}
```

## Project Structure

```
src/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   └── todo.controller.js # Route handlers
├── middleware/
│   ├── errorHandler.js    # Global error handler
│   ├── notFound.js        # 404 handler
│   └── validate.js        # Validation middleware
├── models/
│   └── todo.model.js      # Mongoose schema
├── routes/
│   └── todo.routes.js     # Route definitions with validation
├── utils/
│   ├── ApiError.js        # Custom error class
│   └── ApiResponse.js     # Standardized response class
├── app.js                 # Express app setup
└── server.js              # Server entry point
```

## License

ISC
