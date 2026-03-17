# Medicine Reminder API

This is the backend API for a Medicine Reminder Web Application designed for elderly users and their caregivers. It is built using FastAPI and SQLite, providing a simple, clean, and production-style backend for storing medicines, tracking history, caregiver information, and generating adherence reports.

## Features
- **Medicines**: Manage daily medicine schedules (CRUD operations).
- **History**: Record actions when reminders occur (taken, skipped, missed).
- **Caregiver**: Store and manage caregiver contact details.
- **Reports**: Generate simple adherence statistics for the dashboard.
- **CORS Support**: Pre-configured to communicate with a React + Tailwind frontend running on `http://localhost:3000`.

## Tech Stack
- **FastAPI**: Modern, fast web framework for building APIs with Python 3.10+.
- **SQLite**: Lightweight database.
- **SQLAlchemy ORM**: Database interactions.
- **Pydantic**: Request/response data validation.
- **Uvicorn**: ASGI web server.

## Backend Architecture
- `main.py`: Application entry point, CORS setup, and route inclusion.
- `database.py`: SQLAlchemy database connection setup.
- `models.py`: SQLAlchemy database models (tables).
- `schemas.py`: Pydantic models for data validation.
- `crud.py`: Database operations (Create, Read, Update, Delete).
- `routes/`: Folder containing categorized API routers.

## Database Schema
The SQLite database contains the following tables:
1. **Medicines**: `id`, `name`, `dosage`, `time`, `frequency`, `stock`, `notes`, `created_at`
2. **History**: `id`, `medicine_id` (FK), `date`, `status`
3. **Caregiver**: `id`, `name`, `phone`

## API Endpoints
### Medicines
- `POST /medicines` - Create a new medicine schedule
- `GET /medicines` - Return all medicines
- `GET /medicines/{id}` - Get a single medicine
- `PUT /medicines/{id}` - Update medicine
- `DELETE /medicines/{id}` - Delete medicine

### History
- `POST /history` - Record an action (taken / skipped / missed)
- `GET /history` - Return history records
- `GET /history/{medicine_id}` - Return history for a specific medicine

### Caregiver
- `POST /caregiver` - Add caregiver info
- `GET /caregiver` - Retrieve caregiver details
- `PUT /caregiver/{id}` - Update caregiver

### Reports
- `GET /reports/adherence` - Return adherence statistics (total, taken, missed, adherence percentage)

## How to Run the Server

### 1. Install dependencies
Ensure your virtual environment is activated, then run:
```bash
pip install -r requirements.txt
```

### 2. Start FastAPI server
Start the Uvicorn server with auto-reload:
```bash
uvicorn main:app --reload
```

### 3. Access API Docs
Once the server is running, open your browser and navigate to the interactive API documentation at:
- Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)
- ReDoc: [http://localhost:8000/redoc](http://localhost:8000/redoc)
