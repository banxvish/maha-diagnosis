from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from typing import List

from database import crud, schemas
from database.database import get_db

router = APIRouter(
    prefix="/medicines",
    tags=["medicines"]
)

@router.post("/", response_model=schemas.Medicine)
def create_medicine(medicine: schemas.MedicineCreate, db: Session = Depends(get_db), x_user_id: int = Header(1)):
    return crud.create_medicine(db=db, medicine=medicine, user_id=x_user_id)

@router.get("/", response_model=List[schemas.Medicine])
def read_medicines(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), x_user_id: int = Header(1)):
    medicines = crud.get_medicines(db, user_id=x_user_id, skip=skip, limit=limit)
    return medicines

@router.get("/{medicine_id}", response_model=schemas.Medicine)
def read_medicine(medicine_id: int, db: Session = Depends(get_db), x_user_id: int = Header(1)):
    db_medicine = crud.get_medicine(db, medicine_id=medicine_id, user_id=x_user_id)
    if db_medicine is None:
        raise HTTPException(status_code=404, detail="Medicine not found")
    return db_medicine

@router.put("/{medicine_id}", response_model=schemas.Medicine)
def update_medicine(medicine_id: int, medicine: schemas.MedicineCreate, db: Session = Depends(get_db), x_user_id: int = Header(1)):
    db_medicine = crud.update_medicine(db, medicine_id, medicine, user_id=x_user_id)
    if not db_medicine:
        raise HTTPException(status_code=404, detail="Medicine not found")
    return db_medicine

@router.delete("/{medicine_id}")
def delete_medicine(medicine_id: int, db: Session = Depends(get_db), x_user_id: int = Header(1)):
    db_medicine = crud.delete_medicine(db, medicine_id, user_id=x_user_id)
    if not db_medicine:
        raise HTTPException(status_code=404, detail="Medicine not found")
    return {"message": "Medicine deleted successfully"}
