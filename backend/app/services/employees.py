from fastapi import HTTPException
from sqlalchemy.orm import Session
from ..models import Employee
from ..repositories import employees as repo
from ..schemas import EmployeeWrite


def require_employee(db: Session, employee_id: int):
    employee = repo.get_employee(db, employee_id)
    if employee is None:
        raise HTTPException(status_code=404, detail="Employee not found")
    return employee


def validate_department(db: Session, department_id: int):
    if repo.get_department(db, department_id) is None:
        raise HTTPException(status_code=400, detail="Department does not exist")


def create_employee(db: Session, payload: EmployeeWrite):
    validate_department(db, payload.department_id)
    employee = Employee(**payload.model_dump())
    return repo.save_employee(db, employee)


def update_employee(db: Session, employee_id: int, payload: EmployeeWrite):
    employee = require_employee(db, employee_id)
    validate_department(db, payload.department_id)
    for key, value in payload.model_dump().items():
        setattr(employee, key, value)
    return repo.save_employee(db, employee)
