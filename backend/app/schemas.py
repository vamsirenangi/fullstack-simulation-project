from datetime import date
from typing import Literal
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class DepartmentRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str


class EmployeeWrite(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    job_title: str = Field(min_length=2, max_length=100)
    department_id: int = Field(gt=0)
    hire_date: date


class EmployeeRead(EmployeeWrite):
    model_config = ConfigDict(from_attributes=True)
    id: int
    status: Literal["active", "inactive"]
    department: DepartmentRead


class DepartmentCount(BaseModel):
    department: str
    count: int


class DashboardRead(BaseModel):
    total_employees: int
    active_employees: int
    total_departments: int
    by_department: list[DepartmentCount]
