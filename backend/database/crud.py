from sqlalchemy.orm import Session
from database import models, schemas
import datetime

# Medicines
def get_medicine(db: Session, medicine_id: int, user_id: int):
    return db.query(models.Medicine).filter(models.Medicine.id == medicine_id, models.Medicine.user_id == user_id).first()

def get_medicines(db: Session, user_id: int, skip: int = 0, limit: int = 100):
    return db.query(models.Medicine).filter(models.Medicine.user_id == user_id).offset(skip).limit(limit).all()

def create_medicine(db: Session, medicine: schemas.MedicineCreate, user_id: int):
    db_medicine = models.Medicine(**medicine.model_dump(), user_id=user_id)
    db.add(db_medicine)
    db.commit()
    db.refresh(db_medicine)
    return db_medicine

def update_medicine(db: Session, medicine_id: int, medicine: schemas.MedicineCreate, user_id: int):
    db_medicine = get_medicine(db, medicine_id, user_id)
    if db_medicine:
        for key, value in medicine.model_dump().items():
            setattr(db_medicine, key, value)
        db.commit()
        db.refresh(db_medicine)
    return db_medicine

def delete_medicine(db: Session, medicine_id: int, user_id: int):
    db_medicine = get_medicine(db, medicine_id, user_id)
    if db_medicine:
        db.delete(db_medicine)
        db.commit()
    return db_medicine

# History
def create_history(db: Session, history: schemas.HistoryCreate, user_id: int):
    db_history = models.History(**history.model_dump(), user_id=user_id)
    db.add(db_history)
    db.commit()
    db.refresh(db_history)
    return db_history

def get_history(db: Session, user_id: int, skip: int = 0, limit: int = 100):
    return db.query(models.History).filter(models.History.user_id == user_id).offset(skip).limit(limit).all()

def get_history_by_medicine(db: Session, medicine_id: int, user_id: int):
    return db.query(models.History).filter(models.History.medicine_id == medicine_id, models.History.user_id == user_id).all()

# Caregiver
def get_caregiver(db: Session, caregiver_id: int, user_id: int):
    return db.query(models.Caregiver).filter(models.Caregiver.id == caregiver_id, models.Caregiver.user_id == user_id).first()

def get_caregivers(db: Session, user_id: int):
    return db.query(models.Caregiver).filter(models.Caregiver.user_id == user_id).all()

def create_caregiver(db: Session, caregiver: schemas.CaregiverCreate, user_id: int):
    db_caregiver = models.Caregiver(**caregiver.model_dump(), user_id=user_id)
    db.add(db_caregiver)
    db.commit()
    db.refresh(db_caregiver)
    return db_caregiver

def update_caregiver(db: Session, caregiver_id: int, caregiver: schemas.CaregiverCreate, user_id: int):
    db_caregiver = get_caregiver(db, caregiver_id, user_id)
    if db_caregiver:
        for key, value in caregiver.model_dump().items():
            setattr(db_caregiver, key, value)
        db.commit()
        db.refresh(db_caregiver)
    return db_caregiver

# Reports
def get_adherence_report(db: Session, user_id: int):
    today = datetime.date.today().isoformat()
    medicines_count = db.query(models.Medicine).filter(models.Medicine.user_id == user_id).count()
    if medicines_count == 0:
        return {"total": 0, "taken": 0, "missed": 0, "adherence": 0.0}
    
    # Calculate stats roughly around today's history or overall total basis.
    histories_today = db.query(models.History).filter(models.History.date == today, models.History.user_id == user_id).all()
    
    taken = sum(1 for h in histories_today if h.status == 'taken')
    missed = sum(1 for h in histories_today if h.status == 'missed')
    total = len(histories_today)
    
    if total == 0:
        total = medicines_count
        
    adherence = (taken / total) * 100 if total > 0 else 0.0
    
    return {
        "total": total,
        "taken": taken,
        "missed": missed,
        "adherence": adherence
    }
