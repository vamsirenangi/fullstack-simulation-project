import { Link } from 'react-router-dom';
import { StatusBadge } from './Status';

export default function EmployeeTable({ employees }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Name</th><th>Department</th><th>Job title</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td><div className="person"><span className="avatar">{employee.full_name.split(' ').map(s => s[0]).slice(0,2).join('')}</span><div><strong>{employee.full_name}</strong><small>{employee.email}</small></div></div></td>
              <td>{employee.department.name}</td><td>{employee.job_title}</td>
              <td><StatusBadge status={employee.status} /></td>
              <td><Link className="text-link" to={'/employees/' + employee.id + '/edit'}>Edit</Link></td>
            </tr>
          ))}
          {!employees.length && <tr><td colSpan="5" className="message">No employees found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
