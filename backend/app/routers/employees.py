from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from ..database import get_db
from ..repositories import employees as repo
from ..schemas import EmployeeRead, EmployeeWrite
from ..services import employees as service

router = APIRouter(prefix="/employees", tags=["employees"])


@router.get("", response_model=list[EmployeeRead])
def list_employees(search: str = Query(default="", max_length=120),
                   department_id: int | None = Query(default=None, gt=0),
                   db: Session = Depends(get_db)):
    return repo.list_employees(db, search, department_id)


@router.get("/{employee_id}", response_model=EmployeeRead)
def get_employee(employee_id: int, db: Session = Depends(get_db)):
    return service.require_employee(db, employee_id)


@router.post("", response_model=EmployeeRead, status_code=201)
def create_employee(payload: EmployeeWrite, db: Session = Depends(get_db)):
    return service.create_employee(db, payload)


@router.put("/{employee_id}", response_model=EmployeeRead)
def update_employee(employee_id: int, payload: EmployeeWrite, db: Session = Depends(get_db)):
    return service.update_employee(db, employee_id, payload)
