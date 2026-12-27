from contextlib import asynccontextmanager
from fastapi import FastAPI
from .database import Base, SessionLocal, engine
from .routers import employees, organization
from .seed import seed_database


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        seed_database(db)
    yield


app = FastAPI(title="PeopleDesk API", version="1.0.0", lifespan=lifespan)
app.include_router(employees.router, prefix="/api")
app.include_router(organization.router, prefix="/api")


@app.get("/api/health", tags=["system"])
def health():
    return {"status": "ok"}
