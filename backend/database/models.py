from sqlalchemy import Column, Integer, String, Date, Time, ForeignKey
from sqlalchemy.orm import declarative_base, relationship

Base = declarative_base()


class Class(Base):
    __tablename__ = "classes"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50))      # pl: spinning
    date = Column(Date)
    time = Column(Time)
    capacity = Column(Integer)
    bookings = relationship("Booking", backref="class_obj")


class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    class_id = Column(Integer, ForeignKey("classes.id"))
    user_name = Column(String(100))

class Intent(Base):
    __tablename__ = "intents"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50))
    examples = relationship("LearnData", backref="intent")

class LearnData(Base):
    __tablename__ = "data"
    id = Column(Integer, primary_key=True, index=True)
    text = Column(String(255))
    intent_id = Column(Integer, ForeignKey("intents.id"))