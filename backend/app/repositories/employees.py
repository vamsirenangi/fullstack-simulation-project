from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload
from ..models import Employee, Department


def list_employees(db: Session, search: str = "", department_id: int | None = None):
    query = select(Employee).options(joinedload(Employee.department))
    term = search.strip()
    if term:
        if db.get_bind().dialect.name == "sqlite":
            query = query.where(func.instr(func.casefold(Employee.full_name), term.casefold()) > 0)
        else:
            query = query.where(Employee.full_name.icontains(term, autoescape=True))
    if department_id is not None:
        query = query.where(Employee.department_id == department_id)
    return db.scalars(query.order_by(Employee.full_name, Employee.id)).all()


def get_employee(db: Session, employee_id: int):
    return db.get(Employee, employee_id)


def get_department(db: Session, department_id: int):
    return db.get(Department, department_id)


def list_departments(db: Session):
    return db.scalars(select(Department).order_by(Department.name)).all()


def save_employee(db: Session, employee: Employee):
    db.add(employee)
    db.commit()
    db.refresh(employee)
    return employee


def dashboard_counts(db: Session):
    total = db.scalar(select(func.count()).select_from(Employee))
    active = db.scalar(select(func.count()).select_from(Employee).where(Employee.status == "active"))
    departments = db.scalar(select(func.count()).select_from(Department))
    rows = db.execute(
        select(Department.name, func.count(Employee.id))
        .outerjoin(Employee)
        .group_by(Department.id, Department.name)
        .order_by(Department.name)
    )
    return {
        "total_employees": total,
        "active_employees": active,
        "total_departments": departments,
        "by_department": [{"department": name, "count": count} for name, count in rows],
    }
