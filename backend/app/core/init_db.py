from sqlalchemy import create_engine
from app.core.config import settings
from app.models.politician import Base

def init_db():
    print(f"Connecting to database at: {settings.DATABASE_URL.split('@')[-1]}")
    # Create the database engine
    engine = create_engine(settings.DATABASE_URL)
    
    # Create all tables defined in models that inherit from Base
    print("Creating tables in PostgreSQL...")
    Base.metadata.create_all(bind=engine)
    print("Tables created successfully!")

if __name__ == "__main__":
    init_db()
