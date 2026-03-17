import os
import hashlib
import datetime
import random
from sqlalchemy.orm import Session
from database.database import engine, SessionLocal
from database import models

# Function to hash password matches backend's implementation
def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def seed_database():
    print("Dropping existing tables...")
    models.Base.metadata.drop_all(bind=engine)
    
    print("Recreating clean tables...")
    models.Base.metadata.create_all(bind=engine)

    # Start a session
    db = SessionLocal()
    
    try:
        # Create user 'maha'
        print("Creating user 'maha'...")
        hashed_pw = hash_password("1324")
        maha = models.User(username="maha", hashed_password=hashed_pw)
        db.add(maha)
        db.commit()
        db.refresh(maha)
        
        user_id = maha.id

        # Add mock medications
        print("Adding mock medications...")
        current_time_str = datetime.datetime.now().isoformat()
        
        medicines = [
            models.Medicine(user_id=user_id, name="Amlodipine", dosage="1 Tablet (5mg)", time="08:00", frequency="Daily", stock=24, notes="Take with water after breakfast", created_at=current_time_str),
            models.Medicine(user_id=user_id, name="Metformin", dosage="1 Tablet (500mg)", time="13:00", frequency="Daily", stock=60, notes="Take with lunch", created_at=current_time_str),
            models.Medicine(user_id=user_id, name="Atorvastatin", dosage="1 Tablet (20mg)", time="20:00", frequency="Daily", stock=45, notes="Take before bed", created_at=current_time_str),
            models.Medicine(user_id=user_id, name="Vitamin D3", dosage="1 Capsule (1000 IU)", time="09:00", frequency="Weekly", stock=30, notes="Take in the morning", created_at=current_time_str),
        ]
        
        for med in medicines:
            db.add(med)
        
        db.commit()
        
        # Add a Caregiver
        print("Adding caregiver...")
        caregiver = models.Caregiver(user_id=user_id, name="Sarah (Daughter)", phone="+1-555-019-8472")
        db.add(caregiver)
        db.commit()

        # Add Mock History (Last 7 Days)
        print("Generating 7-day adherence history...")
        today = datetime.date.today()
        
        # Retrieve meds to give them history
        db_meds = db.query(models.Medicine).filter(models.Medicine.user_id == user_id).all()
        
        for i in range(1, 8):
            past_date = today - datetime.timedelta(days=i)
            date_str = past_date.isoformat()
            
            for med in db_meds:
                # Simulated probability: 85% taken, 10% missed, 5% skipped
                chance = random.random()
                if chance < 0.85:
                    status = "taken"
                elif chance < 0.95:
                    status = "missed"
                else:
                    status = "skipped"
                    
                hist = models.History(user_id=user_id, medicine_id=med.id, date=date_str, status=status)
                db.add(hist)
                
        db.commit()
        
        print("Database seeded successfully with realistic patient data for user 'maha'.")
        
    except Exception as e:
        print("Error while seeding database:", e)
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
