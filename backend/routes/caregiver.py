from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from typing import List

from database import crud, schemas
from database.database import get_db

router = APIRouter(
    prefix="/caregiver",
    tags=["caregiver"]
)

@router.post("/", response_model=schemas.Caregiver)
def create_caregiver(caregiver: schemas.CaregiverCreate, db: Session = Depends(get_db), x_user_id: int = Header(1)):
    return crud.create_caregiver(db=db, caregiver=caregiver, user_id=x_user_id)

@router.get("/", response_model=List[schemas.Caregiver])
def read_caregivers(db: Session = Depends(get_db), x_user_id: int = Header(1)):
    return crud.get_caregivers(db, user_id=x_user_id)

@router.put("/{caregiver_id}", response_model=schemas.Caregiver)
def update_caregiver(caregiver_id: int, caregiver: schemas.CaregiverCreate, db: Session = Depends(get_db), x_user_id: int = Header(1)):
    db_caregiver = crud.update_caregiver(db, caregiver_id, caregiver, user_id=x_user_id)
    if not db_caregiver:
        raise HTTPException(status_code=404, detail="Caregiver not found")
    return db_caregiver
