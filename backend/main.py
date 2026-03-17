from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import models
from database.database import engine

from routes import medicines, history, caregiver, reports, auth

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Medicine Reminder API")

origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://localhost:8080",
    "http://127.0.0.1:8080",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(medicines.router)
app.include_router(history.router)
app.include_router(caregiver.router)
app.include_router(reports.router)
app.include_router(auth.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Medicine Reminder API"}
