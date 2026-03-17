# Medicine Reminder Web Application

This is a comprehensive, production-ready SaaS application designed specifically for elderly users to manage their medication schedules, with care features connecting histories and caregivers.

## Architecture

This application consists of two main decoupled components seamlessly integrated:

1. **Frontend (`/frontend`)**
   - Built with **React** (TypeScript) & **Vite**.
   - Styled using **Tailwind CSS**.
   - Integrates `framer-motion` for smooth micro-animations ensuring an engaging, accessible UI for elderly users.
   - Designed to run beautifully on varied devices seamlessly hooking into data pools.
   - Connected via `axios` automatically to fetch CRUD inputs from the Backend.

2. **Backend (`/backend`)**
   - Powered by **FastAPI** (Python 3.10+).
   - Serves high-performance REST APIs natively communicating over Uvicorn.
   - Complete modular separation containing routers for Medicines, History, Caregivers, and Reports.
   - Uses **SQLite** via SQLAlchemy Models ensuring robust local tracking.
   - Configured easily with Pydantic for accurate typing matching frontend models directly.

## Running the Application Locally

Follow these steps to spin up both sides of the full-stack system:

### 1. Start the FastAPI Backend
Open a terminal in the root and navigate to the `backend` folder:
```bash
cd backend
python -m venv venv
# Activate virtual environment (Windows): .\venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```
*The backend API and SQLite database will securely start running actively on `http://127.0.0.1:8000`.*
*(Interactive testing available on [http://localhost:8000/docs](http://localhost:8000/docs))*

### 2. Start the React Frontend
Open a separate terminal in the root and navigate to the `frontend` folder:
```bash
cd frontend
npm install
npm run dev
```
*The React SaaS Application will locally construct and display on your browser actively on `http://localhost:8080/` (or port mapped locally).*

## Design Context

- **Elderly Focus**: Elements are significantly larger with clean typography ensuring usability dynamically switches size scopes when triggering an "Elder Mode" directly inside the application.
- **REST Integrations**: Secure CORS bridges connect the domains successfully bridging SQLite database records straight to modern React components without server refresh.
