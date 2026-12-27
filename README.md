# PeopleDesk — Employee Management System

PeopleDesk is an internal HR directory used to manage employees and view organization headcount. This is a fictional, local training application with an existing codebase, not a production HR system. All initial employee records are invented.

## Quick start (Windows / VS Code)

Allow about 15–30 minutes on your first setup. Install Python 3.11 or 3.12, Node.js 22 LTS (with npm), and Git if you do not already have them. Open a new terminal after installing.

Extract the ZIP, open the `employee-management-system` folder in VS Code, and open two PowerShell terminals. Run the following from the repository root.

### Terminal 1 — backend

```powershell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

If you have Python 3.11 instead, use `py -3.11 -m venv .venv`. If the Python launcher is absent but `python --version` shows 3.11 or 3.12, use `python -m venv .venv`. You do not need to activate the virtual environment, so PowerShell execution-policy restrictions should not affect these commands.

### Terminal 2 — frontend

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

Open **http://localhost:5173**. API documentation is at **http://127.0.0.1:8000/docs**.

On first backend startup, SQLite creates `backend/employees.db` and automatically seeds 12 employees, 4 departments, and 10 active employees. No database server, credentials or .env file is required.

Keep both terminals running. Press Ctrl+C in each to stop the application.

### macOS/Linux

Use `python3 -m venv .venv`, `.venv/bin/python` instead of `.\.venv\Scripts\python.exe`, and `npm` instead of `npm.cmd`. The rest of the commands are the same.

## Existing functionality

- Overview dashboard with employee and department counts.
- Employee directory, name search and employee editing.
- Create an employee with validated name, email, title, hire date and department.
- Department directory.
- API request validation, error messages, loading and empty states.
- FastAPI Swagger docs and automated backend tests.

## Repository map

```
employee-management-system/
  backend/
    app/
      main.py                # Application startup and router registration
      database.py            # Engine and session dependency
      models.py              # SQLAlchemy database entities
      schemas.py             # Pydantic API contracts
      seed.py                # Initial fictional data
      routers/               # HTTP endpoints
      services/              # Business logic
      repositories/          # Database queries and persistence
    tests/                   # Isolated baseline API tests
    requirements.txt
  frontend/
    src/
      api/                   # Axios HTTP client and API functions
      components/            # Shared layout, form, table and state components
      pages/                 # Feature screens
      main.jsx               # React Router configuration
      styles.css
    package.json
    package-lock.json
  docs/
    development.md           # Team workflow, testing and troubleshooting
```

The React app sends relative requests to `/api`. During development Vite proxies them to FastAPI on port 8000. FastAPI routes invoke services (business rules) and/or repositories (queries), then serialize responses via Pydantic. SQLAlchemy reads/writes a local SQLite file.

## Baseline sanity check

1. The overview shows 12 total employees, 10 active employees and four departments.
2. The employee directory lists 12 seeded rows; searching for `Rahul` returns Rahul Sharma.
3. The departments page lists four departments.
4. Add a new employee with a unique example.com email, then edit their job title.
5. Confirm the saved changes survive a browser refresh.

## Tests

In a separate terminal from the repository root:

```powershell
cd backend
.\.venv\Scripts\python.exe -m pytest -q
```

The test suite uses a separate in-memory SQLite database for each test. It does not modify your local records. Expect 12 passing tests in the initial baseline.

Frontend build check:

```powershell
cd frontend
npm.cmd run build
```

## Git and onboarding

See [docs/development.md](docs/development.md) for Git setup, the team's pull-request process and local troubleshooting. This archive contains clean source files, not a hosted Git repository. Initialize it locally or publish it as a new private repository if you want to practise real PRs.

The codebase is an initial release designed for an onboarding exercise. Tests cover current core behavior but are not exhaustive. Ticket requirements will be assigned separately. Do not perform unrelated fixes or redesign the application.

## Local training limitations

There is no login, authorization, migration tooling or production deployment configuration. Run only on your machine, use fictional data and do not expose the app publicly.
