import { useEffect, useState } from 'react';
import { getDepartments } from '../api/employees';
import { errorMessage } from '../api/client';
import { Loading, ErrorMessage } from '../components/Status';

export default function Departments() {
  const [departments, setDepartments] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let current = true;
    getDepartments().then(data => { if (current) setDepartments(data); })
      .catch(err => { if (current) setError(errorMessage(err)); });
    return () => { current = false; };
  }, []);
  return <>
    <div className="page-heading"><div><h1>Departments</h1><p>Organization teams and business functions.</p></div></div>
    <section className="panel">{error ? <ErrorMessage message={error} /> : !departments ? <Loading /> : <table><thead><tr><th>ID</th><th>Department name</th></tr></thead><tbody>{departments.map(d => <tr key={d.id}><td>{d.id}</td><td>{d.name}</td></tr>)}</tbody></table>}</section>
  </>;
}
