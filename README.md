# Mini Library Management System

A full-stack Mini Library Management System designed to simplify the management of library records. The application provides essential CRUD (Create, Read, Update, and Delete) functionalities, allowing users to manage book records through an organized interface.

## Features

- **Create:** Add new books and library records.
- **Read:** View and retrieve existing book records.
- **Update:** Edit and modify existing book information.
- **Delete:** Remove book records when they are no longer needed.
- **Frontend and Backend Separation:** Independent frontend and backend applications.
- **API Integration:** Communication between the frontend and backend for data management.

## Project Structure

```text
library/
├── frontend/       # React frontend application
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/        # Backend application and API
│   ├── src/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Technologies Used

- React
- Node.js
- Express.js
- JavaScript
- REST API

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ephykal/Mini-Library-Management.git
```

### 2. Set Up the Backend

```bash
cd library/backend
npm install
```

Configure your backend environment variables using the appropriate `.env` settings.

Start the backend:

```bash
npm run dev
```

### 3. Set Up the Frontend

Open another terminal:

```bash
cd library/frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

## Usage

Once both applications are running, open the local frontend URL provided by your development server.

You can then use the application to create, view, update and delete library book records.

## Future Improvements

- User authentication and authorization.
- Book borrowing and return management.
- Search and filtering functionality.
- Book availability tracking.
- Improved dashboard and reporting.

## Author

**Ephykal**

---

_This project was developed as a mini full-stack library management system to demonstrate CRUD operations and frontend-backend integration._
