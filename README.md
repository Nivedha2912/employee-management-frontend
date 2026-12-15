# Employee Management Analytics API

## Project Overview

The Employee Management Analytics API is a Python-based REST API built using FastAPI and PostgreSQL.

It provides analytical information for an Employee Management System. It connects to the existing PostgreSQL database and generates employee statistics, salary reports, and department analytics.

## Technologies Used

- Python
- FastAPI
- PostgreSQL
- Psycopg
- Uvicorn
- python-dotenv

## Features

- PostgreSQL database connectivity
- Employee count
- Department count
- Employee active/inactive status
- Salary statistics
- Average salary by department
- Monthly employee joining trends
- Salary distribution
- Employee percentage by department
- Overall analytics summary

## Project Structure

```text
employee-management-analytics/
│
├── main.py
├── database.py
├── requirements.txt
├── .env
├── .gitignore
└── .venv/
```

## Installation

1. Clone the repository.
2. Navigate to the project directory.
3. Create a virtual environment:

```bash
python -m venv .venv
```

4. Activate the virtual environment on Windows CMD:

```cmd
.venv\Scripts\activate.bat
```

5. Install dependencies:

```bash
python -m pip install -r requirements.txt
```

## Environment Configuration

Create a `.env` file in the project root directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=employee_management_db
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password
```

Replace the example username and password with your own local PostgreSQL credentials.

Never upload the `.env` file to GitHub.

## Run the API

```bash
python -m uvicorn main:app --reload --port 8000
```

## API Documentation

Once the server is running, open:

- API documentation: http://127.0.0.1:8000/docs
- API root: http://127.0.0.1:8000/

## Integration

This analytics API works alongside:

- ASP.NET Core Web API for employee and department management.
- React frontend for the user interface.
- PostgreSQL for database storage.

## Project Purpose

This project demonstrates REST API development, database integration, SQL-based analytics, and integration between Python, ASP.NET Core, React, and PostgreSQL.
