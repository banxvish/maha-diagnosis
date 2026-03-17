from pydantic import BaseModel
from typing import List, Optional

# Users
class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str

class UserLogin(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    
    class Config:
        from_attributes = True

# Medicine
class MedicineBase(BaseModel):
    name: str
    dosage: str
    time: str
    frequency: str
    stock: int
    notes: Optional[str] = None

class MedicineCreate(MedicineBase):
    pass

class Medicine(MedicineBase):
    id: int
    created_at: str

    class Config:
        from_attributes = True

# History
class HistoryBase(BaseModel):
    medicine_id: int
    date: str
    status: str

class HistoryCreate(HistoryBase):
    pass

class History(HistoryBase):
    id: int

    class Config:
        from_attributes = True

# Caregiver
class CaregiverBase(BaseModel):
    name: str
    phone: str

class CaregiverCreate(CaregiverBase):
    pass

class Caregiver(CaregiverBase):
    id: int

    class Config:
        from_attributes = True

# Reports
class AdherenceReport(BaseModel):
    total: int
    taken: int
    missed: int
    adherence: float
