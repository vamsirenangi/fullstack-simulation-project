import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDepartments, getEmployees } from '../api/employees';
import { errorMessage } from '../api/client';
import EmployeeTable from '../components/EmployeeTable';
import { Loading, ErrorMessage } from '../components/Status';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState('');
  const [departmentError, setDepartmentError] = useState('');
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let current = true;
    getDepartments()
      .then(data => { if (current) setDepartments(data); })
      .catch(err => { if (current) setDepartmentError(errorMessage(err)); });
    return () => { current = false; };
  }, []);

  useEffect(() => {
    let current = true;
    setLoading(true);
    setError('');
    getEmployees(search, departmentId)
      .then(data => { if (current) setEmployees(data); })
      .catch(err => { if (current) setError(errorMessage(err)); })
      .finally(() => { if (current) setLoading(false); });
    return () => { current = false; };
  }, [search, departmentId]);
  return (
    <>
      <div className="page-heading"><div><h1>Employees</h1><p>Manage your employee directory.</p></div><Link className="button" to="/employees/new">+ Add employee</Link></div>
      <section className="panel">
        <div className="toolbar">
          <form className="search" onSubmit={e => { e.preventDefault(); setSearch(input); }}>
            <input aria-label="Search by employee name" placeholder="Search by name" value={input} onChange={e => setInput(e.target.value)} maxLength={120} />
            <button type="submit" className="secondary">Search</button>
            {(search || input) && <button type="button" className="plain" onClick={() => { setInput(''); setSearch(''); }}>Clear</button>}
          </form>
          <select aria-label="Filter by department" value={departmentId}
            onChange={e => setDepartmentId(e.target.value)} disabled={!departments.length}>
            <option value="">All Departments</option>
            {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
          {!loading && !error && <span className="muted" aria-live="polite">
            {employees.length} {employees.length === 1 ? 'employee' : 'employees'}
          </span>}
        </div>
        {departmentError && <ErrorMessage message={`Unable to load departments. ${departmentError}`} />}
        {loading ? <Loading /> : error ? <ErrorMessage message={error} /> : <EmployeeTable employees={employees} />}
      </section>
    </>
  );
}
