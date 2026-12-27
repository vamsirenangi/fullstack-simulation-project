import os
from pathlib import Path
from sqlalchemy import create_engine, event
from sqlalchemy.orm import DeclarativeBase, sessionmaker

DEFAULT_DB = Path(__file__).resolve().parent.parent / "employees.db"
DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{DEFAULT_DB.as_posix()}")
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {},
)
SessionLocal = sessionmaker(bind=engine, expire_on_commit=False)


def register_search_functions(engine):
    # SQLite's built-in lower() only handles ASCII by default.
    @event.listens_for(engine, "connect")
    def register_casefold(connection, _):
        connection.create_function("casefold", 1, str.casefold, deterministic=True)


if engine.dialect.name == "sqlite":
    register_search_functions(engine)


class Base(DeclarativeBase):
    pass


def get_db():
    with SessionLocal() as db:
        yield db
