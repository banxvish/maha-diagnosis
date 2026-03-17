from sqlalchemy import Column, Integer, String, ForeignKey, Date, Boolean
from sqlalchemy.orm import relationship
from database.database import Base
import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)

class Medicine(Base):
    __tablename__ = "medicines"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True, default=1)
    name = Column(String, index=True)
    dosage = Column(String)
    time = Column(String)
    frequency = Column(String)
    stock = Column(Integer)
    notes = Column(String, nullable=True)
    created_at = Column(String, default=lambda: datetime.datetime.now().isoformat())

    histories = relationship("History", back_populates="medicine", cascade="all, delete-orphan")


class History(Base):
    __tablename__ = "history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True, default=1)
    medicine_id = Column(Integer, ForeignKey("medicines.id"))
    date = Column(String, default=lambda: datetime.date.today().isoformat())
    status = Column(String) # taken, skipped, missed

    medicine = relationship("Medicine", back_populates="histories")


class Caregiver(Base):
    __tablename__ = "caregivers"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True, default=1)
    name = Column(String)
    phone = Column(String)
