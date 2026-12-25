# Student Management REST API

A RESTful API built using Node.js, Express.js, and MySQL to manage student records.

## Technologies Used
- Node.js
- Express.js
- MySQL
- MySQL2
- Postman
- dotenv

## Features
- Register a new student
- Retrieve all students
- Retrieve a student by ID
- Update student details
- Delete a student record

## Project Structure

```text
Student_Management_REST_API/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── routes/
│   └── studentRoutes.js
├── database/
│   └── schema.sql
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Configure the `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management
```

4. Execute `database/schema.sql` in MySQL Workbench.
5. Start the development server:

```bash
npm run dev
```

Server runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Register student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## API Testing

All API endpoints were tested using Postman.

## Author

Pranay Chakraborty