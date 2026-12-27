from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..repositories import employees as repo
from ..schemas import DashboardRead, DepartmentRead

router = APIRouter(tags=["organization"])


@router.get("/departments", response_model=list[DepartmentRead])
def list_departments(db: Session = Depends(get_db)):
    return repo.list_departments(db)


@router.get("/dashboard", response_model=DashboardRead)
def get_dashboard(db: Session = Depends(get_db)):
    return repo.dashboard_counts(db)
