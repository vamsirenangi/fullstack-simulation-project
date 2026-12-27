def employee_payload(email="new.employee@example.com"):
    return {
        "full_name": "New Employee",
        "email": email,
        "job_title": "Analyst",
        "department_id": 1,
        "hire_date": "2025-07-01",
    }


def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}


def test_list_employees(client):
    response = client.get("/api/employees")
    assert response.status_code == 200
    assert len(response.json()) == 12
    assert response.json()[0]["department"]["name"] == "Engineering"


def test_search_partial_name(client):
    response = client.get("/api/employees", params={"search": "Rahul"})
    assert response.status_code == 200
    assert [row["full_name"] for row in response.json()] == ["Rahul Sharma"]


def test_search_empty_results(client):
    assert client.get("/api/employees", params={"search": "Nobody Here"}).json() == []


def test_filter_by_department(client):
    response = client.get("/api/employees", params={"department_id": 1})
    assert response.status_code == 200
    assert len(response.json()) == 4
    assert all(row["department_id"] == 1 for row in response.json())


def test_create_employee(client):
    response = client.post("/api/employees", json=employee_payload())
    assert response.status_code == 201
    employee = response.json()
    assert employee["status"] == "active"
    assert client.get(f"/api/employees/{employee['id']}").json() == employee


def test_update_employee(client):
    created = client.post("/api/employees", json=employee_payload()).json()
    updated = {**employee_payload(), "job_title": "Senior Analyst"}
    response = client.put(f"/api/employees/{created['id']}", json=updated)
    assert response.status_code == 200
    assert response.json()["job_title"] == "Senior Analyst"


def test_missing_employee(client):
    assert client.get("/api/employees/999").status_code == 404


def test_invalid_email(client):
    assert client.post("/api/employees", json=employee_payload("not-an-email")).status_code == 422


def test_unknown_department(client):
    assert client.post("/api/employees", json={**employee_payload(), "department_id": 999}).status_code == 400


def test_departments(client):
    response = client.get("/api/departments")
    assert response.status_code == 200
    assert len(response.json()) == 4


def test_dashboard(client):
    response = client.get("/api/dashboard")
    assert response.status_code == 200
    result = response.json()
    assert result["total_employees"] == 12
    assert result["active_employees"] == 10
    assert result["total_departments"] == 4
    assert sum(item["count"] for item in result["by_department"]) == 12
