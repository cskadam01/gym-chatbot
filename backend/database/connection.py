from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from database.models import Base
from dotenv import load_dotenv
import os

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

# engine (kapcsolat a DB-hez)
engine = create_engine(DATABASE_URL, echo=True)

# session (ezzel dolgozol majd)
SessionLocal = sessionmaker(bind=engine)


# dependency / helper a session kezeléshez
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# táblák létrehozása
def create_tables():
    Base.metadata.create_all(bind=engine)

create_tables()
print("done")