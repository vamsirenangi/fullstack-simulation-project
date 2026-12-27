# Development workflow

## Initial Git setup (once)

From the extracted repository's root:

```powershell
git init -b main
git add .
git commit -m "chore: import PeopleDesk baseline"
```

If Git requests an identity, configure your own name and email. To practise actual PRs, create an empty private GitHub repository (no generated README or .gitignore), then:

```powershell
git remote add origin https://github.com/YOUR_ACCOUNT/YOUR_REPO.git
git push -u origin main
```

You can also open the extracted folder directly in your IDE; cloning it again is optional. Never commit a database file, virtual environment, node_modules, secrets or generated frontend dist files.

## Per-ticket workflow

1. Read the assigned ticket and acceptance criteria. Confirm unclear requirements with the person assigning the ticket.
2. Start from the updated base branch. If a remote exists, pull latest changes.
3. Create a feature or fix branch. Example: `git switch -c fix/EMS-101`.
4. Ask your AI coding assistant to inspect the relevant code and propose a plan before modifying it.
5. Review the plan; make focused changes following existing conventions.
6. Test the ticket manually, exercise edge cases and run the existing API tests plus frontend build. Add tests for changed backend behavior.
7. Review `git status`, `git diff`, and staged diff. Do not commit unrelated changes.
8. Commit and push the branch if you have a remote. Open a PR against main.
9. Address review comments and rerun validation before merging. Do not merge until review is complete.

## Project conventions

- Keep HTTP endpoints in routers, business rules in services, SQLAlchemy queries in repositories.
- Use Pydantic schemas for API request and response shapes.
- Use the shared Axios client; avoid hard-coded server URLs in components.
- Keep components focused, use existing styles and show usable loading/error/empty states.
- Write tests for new behavior. Never modify existing assertions just to force a green test.
- Do not add a dependency unless the ticket actually requires it and the team agrees.

## Suggested AI onboarding prompt

> Review this repository as an existing project. Explain its architecture, local setup, core data flow from React to FastAPI to SQLite, and testing conventions. Identify the key modules and explain one existing create-employee request end to end. Do not change files, implement future features, or proactively fix issues.

## Suggested ticket prompt

> Read this Jira ticket and compare it against the current codebase. Explain the expected behavior, identify relevant code and likely impact, list edge cases, propose a minimal plan and tests. Ask me about ambiguous business requirements. Do not modify code until I approve the plan.

## Pull request template

- **Ticket:**
- **Summary:**
- **Changes:**
- **Manual testing:** (actual steps and observed results)
- **Automated tests:** (commands and actual results)
- **Risks / limitations:**
- **Screenshots:** (when UI changes)

For simulated review, share the ticket, Git diff, and test output with your reviewer. A working screen alone is not sufficient evidence.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Python or npm is not recognized | Install prerequisites and restart VS Code; run python --version and node --version. |
| PowerShell blocks npm.ps1 | Use npm.cmd as shown in README. |
| Backend reports missing packages | Re-run pip install using the exact virtual environment interpreter. |
| Frontend cannot load data | Confirm backend is running on 127.0.0.1:8000 and open /api/health directly. |
| Port in use | Stop the other process occupying port 8000 or 5173; the dev proxy expects port 8000. |
| Changes don't appear | Check browser Network and Console tabs, server terminal, and verify correct branch. |
| Want clean seed records | Stop FastAPI, delete backend/employees.db, then restart. This deliberately deletes all local edits. |
| Tests aren't found | Run the test command from backend/. |

Swagger at http://127.0.0.1:8000/docs lets you send API requests without the frontend. The browser's Network tab lets you see requests, HTTP status codes and responses.
