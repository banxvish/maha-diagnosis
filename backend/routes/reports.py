from fastapi import APIRouter, Depends, Header
from sqlalchemy.orm import Session

from database import crud, schemas
from database.database import get_db

router = APIRouter(
    prefix="/reports",
    tags=["reports"]
)

@router.get("/adherence", response_model=schemas.AdherenceReport)
def get_adherence(db: Session = Depends(get_db), x_user_id: int = Header(1)):
    return crud.get_adherence_report(db, user_id=x_user_id)
