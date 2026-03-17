from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from typing import List

from database import crud, schemas
from database.database import get_db

router = APIRouter(
    prefix="/history",
    tags=["history"]
)

@router.post("/", response_model=schemas.History)
def create_history(history: schemas.HistoryCreate, db: Session = Depends(get_db), x_user_id: int = Header(1)):
    return crud.create_history(db=db, history=history, user_id=x_user_id)

@router.get("/", response_model=List[schemas.History])
def read_history(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), x_user_id: int = Header(1)):
    return crud.get_history(db, user_id=x_user_id, skip=skip, limit=limit)

@router.get("/{medicine_id}", response_model=List[schemas.History])
def read_history_by_medicine(medicine_id: int, db: Session = Depends(get_db), x_user_id: int = Header(1)):
    return crud.get_history_by_medicine(db, medicine_id, user_id=x_user_id)
