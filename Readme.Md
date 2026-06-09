# Todo App — Full Stack Project

A full-stack todo application built to demonstrate proficiency across the modern web development stack. This project implements a complete CRUD application using **Next.js** on the frontend and **Laravel (PHP)** on the backend, connected to a **MySQL** relational database.

---

## Project Overview

This project was built as a hands-on demonstration of full-stack web development concepts, covering everything from database design and REST API development to frontend state management and UI rendering. The goal was not just to build a todo app, but to understand how every layer of a web application communicates and why each technology exists.

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | Next.js 15 (React) | UI rendering, state management, API calls |
| Backend | Laravel 11 (PHP) | REST API, business logic, database ORM |
| Database | MySQL (via XAMPP) | Persistent data storage |
| Styling | Tailwind CSS v4 | Utility-first responsive UI |
| Version Control | Git + GitHub | Source control and collaboration |

---

## Architecture

```
Browser (localhost:3000)
        ↕  HTTP requests (GET, POST, PUT, DELETE)
Next.js Frontend
        ↕  REST API calls (fetch)
Laravel Backend (localhost:8000)
        ↕  Eloquent ORM (SQL queries)
MySQL Database
```

The frontend and backend are completely decoupled — they communicate exclusively through a REST API over HTTP. This means the backend can serve any frontend (web, mobile, desktop) without any changes.

---

## What Was Implemented

### Backend — Laravel REST API

- **MVC Architecture** — code is cleanly separated into Models, Controllers, and Routes following industry-standard conventions
- **RESTful API endpoints** — four endpoints covering all CRUD operations:
  - `GET /api/todos` — retrieve all todos
  - `POST /api/todos` — create a new todo
  - `PUT /api/todos/{id}` — update an existing todo (toggle done/undone)
  - `DELETE /api/todos/{id}` — delete a todo
- **Eloquent ORM** — database operations written as clean PHP rather than raw SQL (`Todo::all()`, `Todo::create()`, `findOrFail()`)
- **Database Migrations** — database schema defined and versioned in code, reproducible with a single command (`php artisan migrate`)
- **Request Validation** — all incoming data is validated before touching the database
- **CORS Configuration** — cross-origin requests from the frontend are properly handled and secured
- **JSON Responses** — all API responses return structured JSON with appropriate HTTP status codes (200, 201, 404, 500)

### Frontend — Next.js

- **React Hooks** — `useState` manages all UI state (todos list, input value, loading, errors), `useEffect` triggers data fetching on page load
- **Async/Await with fetch** — all four CRUD operations communicate with the Laravel API asynchronously without page reloads
- **App Router** — Next.js 15 file-based routing system
- **Client Components** — `"use client"` directive used correctly for interactive components that require browser APIs
- **Environment Variables** — API base URL stored in `.env.local` using `NEXT_PUBLIC_` prefix, never hardcoded
- **Error Handling** — all API calls wrapped in try/catch with user-facing error messages
- **Loading States** — UI reflects loading, empty, and error states clearly
- **Optimistic UI** — todo list updates instantly on the client before waiting for a full re-fetch

### Database — MySQL

- **Todos table** with columns: `id` (auto-increment primary key), `title` (VARCHAR), `done` (BOOLEAN), `created_at`, `updated_at`
- **Schema managed via migrations** — no manual SQL or phpMyAdmin clicks needed to set up the database
- **Data persists** across server restarts and page refreshes

---

## Key Concepts Demonstrated

| Concept | Where it appears |
|---------|-----------------|
| REST API design | Laravel routes/api.php |
| MVC pattern | Laravel Controllers + Models |
| ORM | Eloquent (Todo::all, create, update, delete) |
| React state management | useState in page.js |
| Side effects in React | useEffect for data fetching |
| Async programming | async/await in all fetch calls |
| CORS | config/cors.php + bootstrap/app.php |
| Environment variables | .env (Laravel) + .env.local (Next.js) |
| Database migrations | database/migrations/ |
| HTTP status codes | 200 OK, 201 Created, 404 Not Found |
| Error boundaries | try/catch in all API functions |

---

## Project Structure

```
todo-laravel-nextjs/
│
├── todo-laravel/                  # Laravel Backend
│   ├── app/
│   │   ├── Http/Controllers/
│   │   │   └── TodoController.php # Handles all API requests
│   │   └── Models/
│   │       └── Todo.php           # Eloquent model for todos table
│   ├── routes/
│   │   └── api.php                # All API route definitions
│   ├── database/
│   │   └── migrations/            # Database schema in code
│   ├── config/
│   │   └── cors.php               # CORS configuration
│   └── .env.example               # Environment variable template
│
└── todo-nextjs/                   # Next.js Frontend
    ├── src/
    │   └── app/
    │       ├── page.js            # Main todo UI component
    │       ├── layout.js          # Root layout
    │       └── globals.css        # Global styles (Tailwind)
    └── .env.local.example         # Environment variable template
```

---

## How to Run Locally

### Prerequisites
- PHP 8.x and Composer
- Node.js and npm
- XAMPP (for MySQL)

### Backend (Laravel)
```bash
cd todo-laravel
composer install
cp .env.example .env
php artisan key:generate
# Configure DB_DATABASE, DB_USERNAME, DB_PASSWORD in .env
php artisan migrate
php artisan serve
# Runs on http://localhost:8000
```

### Frontend (Next.js)
```bash
cd todo-nextjs
npm install
cp .env.local.example .env.local
# Set NEXT_PUBLIC_API_URL=http://localhost:8000 in .env.local
npm run dev
# Runs on http://localhost:3000
```

---

## API Reference

| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| GET | `/api/todos` | — | Array of all todos |
| POST | `/api/todos` | `{ "title": "string" }` | Created todo object |
| PUT | `/api/todos/{id}` | `{ "done": boolean }` | Updated todo object |
| DELETE | `/api/todos/{id}` | — | `{ "message": "Deleted" }` |

---

## What I Learned

This project gave me hands-on experience with:

- How a browser, frontend framework, backend API, and database communicate with each other in a real application
- The difference between server-side and client-side rendering, and when to use each
- How ORMs abstract raw SQL into clean, readable code
- Why environment variables matter for security and deployment flexibility
- How CORS works and why it exists
- The complete request/response lifecycle from a button click to a database write and back

---

