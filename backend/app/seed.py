from datetime import date
from sqlalchemy import select
from sqlalchemy.orm import Session
from .models import Department, Employee

DEPARTMENTS = ["Engineering", "Human Resources", "Finance", "Operations"]
PEOPLE = [
    ("Rahul Sharma", "Software Engineer", "Engineering", "2023-07-10", "active"),
    ("Priya Reddy", "HR Specialist", "Human Resources", "2024-02-12", "active"),
    ("Arjun Mehta", "Finance Analyst", "Finance", "2023-11-20", "active"),
    ("Sneha Patel", "Frontend Developer", "Engineering", "2024-05-06", "active"),
    ("Kiran Kumar", "Operations Associate", "Operations", "2022-09-15", "inactive"),
    ("Aditi Rao", "Backend Developer", "Engineering", "2025-01-13", "active"),
    ("Vikram Singh", "Operations Manager", "Operations", "2021-06-01", "active"),
    ("Neha Das", "Accountant", "Finance", "2024-08-19", "active"),
    ("Meera Nair", "HR Manager", "Human Resources", "2022-03-07", "active"),
    ("Rohan Gupta", "QA Engineer", "Engineering", "2025-03-17", "active"),
    ("Divya Iyer", "Finance Associate", "Finance", "2025-06-09", "inactive"),
    ("Sanjay Bose", "Operations Analyst", "Operations", "2024-10-21", "active"),
]


def seed_database(db: Session):
    if db.scalar(select(Department.id).limit(1)) is not None:
        return
    departments = {name: Department(name=name) for name in DEPARTMENTS}
    db.add_all(departments.values())
    db.flush()
    for name, title, department, hired, status in PEOPLE:
        db.add(Employee(
            full_name=name,
            email=name.lower().replace(" ", ".") + "@example.com",
            job_title=title,
            department=departments[department],
            hire_date=date.fromisoformat(hired),
            status=status,
        ))
    db.commit()
