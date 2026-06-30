# DocFlow Architecture

## Overview

DocFlow is a MERN Stack application for creating, editing, managing, and sharing documents.

---

## Frontend

- React
- Vite
- React Router
- Axios
- Tailwind CSS
- Tiptap Editor

Responsibilities:

- User Interface
- Routing
- Rich Text Editing
- API Communication
- File Upload
- Auto Save

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Multer

Responsibilities:

- Authentication
- CRUD Operations
- File Upload
- Document Management
- Database Operations

---

## Database

Collections:

### Users

- Name
- Email
- Password
- Created At

### Documents

- Title
- Content
- Owner
- Shared Users
- Created At
- Updated At

---

## API Endpoints

### Auth

POST /api/auth/register

POST /api/auth/login

---

### Documents

GET /api/documents

GET /api/documents/:id

POST /api/documents

PUT /api/documents/:id

DELETE /api/documents/:id

---

### Upload

POST /api/upload

---

## Workflow

User

↓

Frontend (React)

↓

Axios

↓

Express API

↓

MongoDB

↓

Response

↓

Frontend Update